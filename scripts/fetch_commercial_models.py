#!/usr/bin/env python3
"""
Commercial-safe open-data snow forecast pipeline (100% free, no Open-Meteo):
  - ECMWF Open Data IFS 0.25 deg (AWS S3 mirror, CC BY 4.0)
  - NOAA GFS 0.25 deg (AWS S3 open-data mirror, US Public Domain)

Extracts bilinearly interpolated point series (including 925 hPa & 850 hPa
upper-air temperatures/heights and GFS 0C freezing level) for Madarao, Tangram,
and nearby Shinetsu/Myoko resorts, then uploads compact JSON to the Cloudflare
Worker KV ingest endpoint.
"""

from __future__ import annotations

import argparse
import concurrent.futures
import json
import math
import os
import re
import sys
import time
from datetime import datetime, timedelta, timezone
from typing import Any

import eccodes
import requests

USER_AGENT = "MaisonDeKumaSnowPipeline/1.0 (https://github.com/tokyolefty/snow-reporting)"
SESSION = requests.Session()
SESSION.headers.update({"User-Agent": USER_AGENT})

RESORTS = [
    {"id": "madarao", "lat": 36.8526, "lon": 138.2929, "default_elev": 990},
    {"id": "tangram", "lat": 36.8500, "lon": 138.2600, "default_elev": 920},
    {"id": "nozawa", "lat": 36.9200, "lon": 138.4520, "default_elev": 880},
    {"id": "suginohara", "lat": 36.8530, "lon": 138.1630, "default_elev": 1050},
    {"id": "akakura", "lat": 36.8969, "lon": 138.1690, "default_elev": 920},
    {"id": "seki", "lat": 36.9000, "lon": 138.1600, "default_elev": 950},
    {"id": "arai", "lat": 36.9900, "lon": 138.1800, "default_elev": 650},
    {"id": "togakushi", "lat": 36.7667, "lon": 138.0750, "default_elev": 1320},
]

# 7-day forecast steps (3-hourly through day 5 for GFS, 3-hourly through day 3 + 6-hourly days 4-7 for ECMWF)
FORECAST_STEPS = list(range(3, 123, 3)) + list(range(126, 174, 6))
ECMWF_STEPS = list(range(3, 75, 3)) + list(range(78, 174, 6))


def utc_to_jst_iso(dt_utc: datetime) -> str:
    jst = dt_utc + timedelta(hours=9)
    return jst.strftime("%Y-%m-%dT%H:00")


def uv_to_speed_dir(u: float, v: float) -> tuple[float, float]:
    speed_kmh = math.hypot(u, v) * 3.6
    # Meteorological wind direction (where wind comes FROM)
    direction = (math.degrees(math.atan2(-u, -v)) + 360.0) % 360.0
    return speed_kmh, direction


def dewpoint_to_rh(temp_c: float, dew_c: float) -> float:
    a, b = 17.625, 243.04
    rh = 100.0 * math.exp((a * dew_c) / (b + dew_c) - (a * temp_c) / (b + temp_c))
    return max(5.0, min(100.0, rh))


def lerp_angle(a: float, b: float, frac: float) -> float:
    diff = ((b - a) % 360.0 + 540.0) % 360.0 - 180.0
    return (a + diff * frac) % 360.0


def bilinear_sample_grib(msg_bytes: bytes, points: list[dict[str, Any]]) -> dict[str, float]:
    """Decode one regular lat/lon GRIB2 message and bilinearly sample at resort coordinates."""
    gid = eccodes.codes_new_from_message(msg_bytes)
    try:
        ni = int(eccodes.codes_get(gid, "Ni"))
        nj = int(eccodes.codes_get(gid, "Nj"))
        lat_first = float(eccodes.codes_get(gid, "latitudeOfFirstGridPointInDegrees"))
        lat_last = float(eccodes.codes_get(gid, "latitudeOfLastGridPointInDegrees"))
        lon_first = float(eccodes.codes_get(gid, "longitudeOfFirstGridPointInDegrees"))
        lon_last = float(eccodes.codes_get(gid, "longitudeOfLastGridPointInDegrees"))
        vals = eccodes.codes_get_values(gid)

        # Normalize longitudes to [0, 360) if grid is [0, 360) or [-180, 180]
        grid_uses_neg_lon = lon_first < 0 or lon_last < 0

        dlat = (lat_last - lat_first) / (nj - 1) if nj > 1 else -0.25
        # Handle wrap-around grids (0..359.75 or -180..179.75)
        lon_span = lon_last - lon_first
        if lon_span <= 0:
            lon_span += 360.0
        dlon = lon_span / (ni - 1) if ni > 1 else 0.25

        out: dict[str, float] = {}
        for pt in points:
            lat = pt["lat"]
            lon = pt["lon"]
            if grid_uses_neg_lon and lon > 180.0:
                lon -= 360.0
            elif not grid_uses_neg_lon and lon < 0.0:
                lon += 360.0

            fj = (lat - lat_first) / dlat
            fi = (lon - lon_first) / dlon

            j0 = max(0, min(nj - 2, int(math.floor(fj))))
            j1 = j0 + 1
            wy = max(0.0, min(1.0, fj - j0))

            i0 = int(math.floor(fi)) % ni
            i1 = (i0 + 1) % ni
            wx = max(0.0, min(1.0, fi - math.floor(fi)))

            v00 = float(vals[j0 * ni + i0])
            v10 = float(vals[j0 * ni + i1])
            v01 = float(vals[j1 * ni + i0])
            v11 = float(vals[j1 * ni + i1])

            v0 = v00 * (1.0 - wx) + v10 * wx
            v1 = v01 * (1.0 - wx) + v11 * wx
            out[pt["id"]] = v0 * (1.0 - wy) + v1 * wy
        return out
    finally:
        eccodes.codes_release(gid)


def request_with_retry(
    method: str,
    url: str,
    headers: dict[str, str] | None = None,
    timeout: int = 25,
    retries: int = 4,
) -> requests.Response:
    last_exc: Exception | None = None
    for attempt in range(retries):
        try:
            resp = SESSION.request(method, url, headers=headers, timeout=timeout)
            if resp.status_code in (429, 500, 502, 503, 504):
                wait_s = 0.6 * (2 ** attempt)
                time.sleep(wait_s)
                last_exc = requests.HTTPError(f"HTTP {resp.status_code} for {url}")
                continue
            return resp
        except requests.RequestException as exc:
            last_exc = exc
            time.sleep(0.6 * (2 ** attempt))
    if last_exc:
        raise last_exc
    raise RuntimeError(f"Request failed after retries: {url}")


def fetch_range(url: str, start: int, end: int | None) -> bytes:
    hdr = {"Range": f"bytes={start}-{end}" if end is not None else f"bytes={start}-"}
    resp = request_with_retry("GET", url, headers=hdr, timeout=25)
    resp.raise_for_status()
    return resp.content


def expand_steps_to_hourly(
    cycle_utc: datetime,
    step_records: list[tuple[int, dict[str, float | None]]],
    model_name: str,
    resort: dict[str, Any],
    elevation_m: float,
) -> dict[str, Any]:
    """Expand 3h/6h forecast steps into continuous hourly JST OpenMeteoModelResponse format."""
    step_records.sort(key=lambda x: x[0])

    times: list[str] = []
    t2m: list[float | None] = []
    rh2m: list[float | None] = []
    precip: list[float | None] = []
    cloud: list[float | None] = []
    wspd: list[float | None] = []
    wdir: list[float | None] = []
    wgust: list[float | None] = []
    fl_h: list[float | None] = []
    t850: list[float | None] = []
    t925: list[float | None] = []
    gh850: list[float | None] = []
    gh925: list[float | None] = []

    seen: set[str] = set()

    for idx, (step_h, rec) in enumerate(step_records):
        prev_step_h = step_records[idx - 1][0] if idx > 0 else 0
        prev_rec = step_records[idx - 1][1] if idx > 0 else rec
        gap = max(1, step_h - prev_step_h)

        # Precipitation for this step covers the interval (prev_step_h, step_h]
        step_precip = max(0.0, float(rec.get("precip_mm") or 0.0))
        per_hour_precip = round(step_precip / gap, 3)

        for offset in range(1, gap + 1):
            h_from_cycle = prev_step_h + offset
            frac = offset / gap
            dt = cycle_utc + timedelta(hours=h_from_cycle)
            iso = utc_to_jst_iso(dt)
            if iso in seen:
                continue
            seen.add(iso)

            def interp(key: str) -> float | None:
                a = prev_rec.get(key)
                b = rec.get(key)
                if a is None and b is None:
                    return None
                if a is None:
                    return round(float(b), 2)
                if b is None:
                    return round(float(a), 2)
                return round(float(a) + (float(b) - float(a)) * frac, 2)

            wd_a = prev_rec.get("wind_dir")
            wd_b = rec.get("wind_dir")
            if wd_a is not None and wd_b is not None:
                wd_val = round(lerp_angle(float(wd_a), float(wd_b), frac), 1)
            else:
                wd_val = wd_b if wd_b is not None else wd_a

            ws = interp("wind_kmh")
            times.append(iso)
            t2m.append(interp("temp_c"))
            rh2m.append(interp("rh_pct"))
            precip.append(per_hour_precip)
            cloud.append(interp("cloud_pct"))
            wspd.append(ws)
            wdir.append(wd_val)
            wgust.append(round(ws * 1.35, 1) if ws is not None else None)
            fl_h.append(interp("fl_m"))
            t850.append(interp("t850_c"))
            t925.append(interp("t925_c"))
            gh850.append(interp("gh850_m"))
            gh925.append(interp("gh925_m"))

    hourly: dict[str, Any] = {
        "time": times,
        "temperature_2m": t2m,
        "relative_humidity_2m": rh2m,
        "precipitation": precip,
        "cloud_cover": cloud,
        "wind_speed_10m": wspd,
        "wind_direction_10m": wdir,
        "wind_gusts_10m": wgust,
        "temperature_850hPa": t850,
        "temperature_925hPa": t925,
        "geopotential_height_850hPa": gh850,
        "geopotential_height_925hPa": gh925,
    }
    if any(x is not None for x in fl_h):
        hourly["freezing_level_height"] = fl_h

    return {
        "model": model_name,
        "latitude": resort["lat"],
        "longitude": resort["lon"],
        "elevation": round(elevation_m),
        "hourly": hourly,
    }


# ---------------------------------------------------------------------------
# 1. NOAA GFS 0.25 deg (AWS Open Data — US Public Domain)
# ---------------------------------------------------------------------------

GFS_WANTED_EXACT = {
    "TMP:2 m above ground": "tmp2m",
    "RH:2 m above ground": "rh2m",
    "UGRD:10 m above ground": "u10",
    "VGRD:10 m above ground": "v10",
    "HGT:0C isotherm": "fl_m",
    "TMP:850 mb": "t850",
    "TMP:925 mb": "t925",
    "HGT:850 mb": "gh850",
    "HGT:925 mb": "gh925",
    "HGT:surface": "orog",
}


def find_latest_gfs_cycle(now_utc: datetime) -> tuple[datetime, str]:
    base_dt = now_utc.replace(minute=0, second=0, microsecond=0)
    cycle_hour = (base_dt.hour // 6) * 6
    cand = base_dt.replace(hour=cycle_hour)

    for _ in range(6):
        ymd = cand.strftime("%Y%m%d")
        hh = cand.strftime("%H")
        # Check f168.idx so we know the full 7-day cycle has finished uploading
        test_url = (
            f"https://noaa-gfs-bdp-pds.s3.amazonaws.com/gfs.{ymd}/{hh}/atmos/"
            f"gfs.t{hh}z.pgrb2.0p25.f168.idx"
        )
        r = SESSION.head(test_url, timeout=15)
        if r.status_code == 200:
            return cand, f"https://noaa-gfs-bdp-pds.s3.amazonaws.com/gfs.{ymd}/{hh}/atmos/gfs.t{hh}z.pgrb2.0p25"
        cand -= timedelta(hours=6)

    raise RuntimeError("No complete NOAA GFS cycle found on AWS S3.")


def fetch_gfs_step(base_prefix: str, step_h: int) -> tuple[int, dict[str, dict[str, Any]]]:
    fstr = f"f{step_h:03d}"
    idx_url = f"{base_prefix}.{fstr}.idx"
    grib_url = f"{base_prefix}.{fstr}"

    idx_text = SESSION.get(idx_url, timeout=20).text
    entries: list[tuple[int, str, str, str]] = []
    for line in idx_text.splitlines():
        parts = line.split(":")
        if len(parts) < 6:
            continue
        entries.append((int(parts[1]), parts[3], parts[4], parts[5]))

    selected: list[tuple[str, int, int | None, str]] = []
    has_tcdc = False
    apcp_candidates: list[tuple[int, int, int, int | None]] = []

    for i, (offset, var, level, fcst) in enumerate(entries):
        end_byte = entries[i + 1][0] - 1 if i + 1 < len(entries) else None
        key = f"{var}:{level}"

        if key in GFS_WANTED_EXACT:
            selected.append((GFS_WANTED_EXACT[key], offset, end_byte, fcst))
        elif var == "TCDC" and level == "entire atmosphere" and not has_tcdc:
            has_tcdc = True
            selected.append(("tcdc", offset, end_byte, fcst))
        elif var == "APCP" and level == "surface":
            m = re.search(r"(\d+)-(\d+)\s+hour acc", fcst)
            if m:
                a, b = int(m.group(1)), int(m.group(2))
                if b == step_h:
                    apcp_candidates.append((b - a, a, offset, end_byte))

    # Prefer the shortest accumulation window ending at step_h (e.g., 3h over 6h)
    apcp_span = 0
    if apcp_candidates:
        apcp_candidates.sort(key=lambda x: x[0])
        apcp_span, _, off, end_b = apcp_candidates[0]
        selected.append(("apcp", off, end_b, f"span={apcp_span}"))

    per_resort: dict[str, dict[str, Any]] = {r["id"]: {"apcp_span": apcp_span} for r in RESORTS}

    for field_key, off, end_b, _ in selected:
        msg = fetch_range(grib_url, off, end_b)
        sampled = bilinear_sample_grib(msg, RESORTS)
        for rid, val in sampled.items():
            per_resort[rid][field_key] = val

    return step_h, per_resort


def build_gfs_models(now_utc: datetime) -> tuple[str, dict[str, dict[str, Any]]]:
    cycle_dt, prefix = find_latest_gfs_cycle(now_utc)
    cycle_id = cycle_dt.strftime("%Y-%m-%dT%H:00Z")
    print(f"[GFS] Using cycle {cycle_id}", file=sys.stderr)

    raw_by_step: dict[int, dict[str, dict[str, Any]]] = {}
    with concurrent.futures.ThreadPoolExecutor(max_workers=8) as pool:
        futs = [pool.submit(fetch_gfs_step, prefix, s) for s in FORECAST_STEPS]
        for fut in concurrent.futures.as_completed(futs):
            step_h, data = fut.result()
            raw_by_step[step_h] = data

    models_out: dict[str, dict[str, Any]] = {}
    sorted_steps = sorted(raw_by_step.keys())

    for resort in RESORTS:
        rid = resort["id"]
        elev = resort["default_elev"]
        for s in sorted_steps:
            if "orog" in raw_by_step[s][rid]:
                elev = float(raw_by_step[s][rid]["orog"])
                break

        step_records: list[tuple[int, dict[str, float | None]]] = []
        prev_3h_precip = 0.0

        for idx, s in enumerate(sorted_steps):
            d = raw_by_step[s][rid]
            apcp = float(d.get("apcp", 0.0))
            span = int(d.get("apcp_span", 0))
            prev_s = sorted_steps[idx - 1] if idx > 0 else 0
            gap = s - prev_s

            # In GFS, f003 has 0-3h acc, f006 has 0-6h acc (subtract prior 3h!)
            if gap == 3 and span == 6:
                step_precip = max(0.0, apcp - prev_3h_precip)
            else:
                step_precip = max(0.0, apcp)

            prev_3h_precip = step_precip if span == 3 else 0.0

            u = float(d.get("u10", 0.0))
            v = float(d.get("v10", 0.0))
            wspd, wdir = uv_to_speed_dir(u, v)

            rec: dict[str, float | None] = {
                "temp_c": float(d["tmp2m"]) - 273.15 if "tmp2m" in d else None,
                "rh_pct": float(d["rh2m"]) if "rh2m" in d else 80.0,
                "precip_mm": step_precip,
                "cloud_pct": float(d["tcdc"]) if "tcdc" in d else 50.0,
                "wind_kmh": wspd,
                "wind_dir": wdir,
                "fl_m": max(0.0, float(d["fl_m"])) if "fl_m" in d else None,
                "t850_c": float(d["t850"]) - 273.15 if "t850" in d else None,
                "t925_c": float(d["t925"]) - 273.15 if "t925" in d else None,
                "gh850_m": float(d["gh850"]) if "gh850" in d else None,
                "gh925_m": float(d["gh925"]) if "gh925" in d else None,
            }
            step_records.append((s, rec))

        models_out[rid] = expand_steps_to_hourly(
            cycle_dt, step_records, "gfs", resort, elev
        )

    return cycle_id, models_out


# ---------------------------------------------------------------------------
# 2. ECMWF Open Data IFS 0.25 deg (AWS S3 mirror — CC BY 4.0)
# ---------------------------------------------------------------------------


def find_latest_ecmwf_cycle(now_utc: datetime) -> tuple[datetime, str]:
    base_dt = now_utc.replace(minute=0, second=0, microsecond=0)
    # 00z and 12z oper runs have full 7-day (168h+) coverage
    cycle_hour = 12 if base_dt.hour >= 12 else 0
    cand = base_dt.replace(hour=cycle_hour)

    for _ in range(6):
        ymd = cand.strftime("%Y%m%d")
        hh = cand.strftime("%H")
        for host in [
            "https://storage.googleapis.com/ecmwf-open-data",
            "https://ecmwf-forecasts.s3.eu-central-1.amazonaws.com",
            "https://data.ecmwf.int/forecasts",
        ]:
            test_url = f"{host}/{ymd}/{hh}z/ifs/0p25/oper/{ymd}{hh}0000-168h-oper-fc.index"
            r = request_with_retry("HEAD", test_url, timeout=15)
            if r.status_code == 200:
                print(f"[ECMWF] Selected host {host}", file=sys.stderr)
                return cand, f"{host}/{ymd}/{hh}z/ifs/0p25/oper/{ymd}{hh}0000"
        cand -= timedelta(hours=12)

    raise RuntimeError("No complete ECMWF Open Data IFS 0.25 cycle found.")


def fetch_ecmwf_step(base_prefix: str, step_h: int) -> tuple[int, dict[str, dict[str, Any]]]:
    idx_url = f"{base_prefix}-{step_h}h-oper-fc.index"
    grib_url = f"{base_prefix}-{step_h}h-oper-fc.grib2"

    idx_resp = request_with_retry("GET", idx_url, timeout=20)
    idx_resp.raise_for_status()
    idx_text = idx_resp.text
    selected: list[tuple[str, int, int]] = []

    for line in idx_text.splitlines():
        if not line.strip():
            continue
        item = json.loads(line)
        param = item.get("param")
        levtype = item.get("levtype")
        level = str(item.get("levelist", ""))
        off = int(item["_offset"])
        length = int(item["_length"])

        if param == "2t" and levtype == "sfc":
            selected.append(("t2m", off, off + length - 1))
        elif param == "2d" and levtype == "sfc":
            selected.append(("d2m", off, off + length - 1))
        elif param == "tp" and levtype == "sfc":
            selected.append(("tp", off, off + length - 1))
        elif param == "tcc" and levtype == "sfc":
            selected.append(("tcc", off, off + length - 1))
        elif param == "10u" and levtype == "sfc":
            selected.append(("u10", off, off + length - 1))
        elif param == "10v" and levtype == "sfc":
            selected.append(("v10", off, off + length - 1))
        elif param == "t" and levtype == "pl" and level == "850":
            selected.append(("t850", off, off + length - 1))
        elif param == "t" and levtype == "pl" and level == "925":
            selected.append(("t925", off, off + length - 1))
        elif param == "gh" and levtype == "pl" and level == "850":
            selected.append(("gh850", off, off + length - 1))
        elif param == "gh" and levtype == "pl" and level == "925":
            selected.append(("gh925", off, off + length - 1))

    per_resort: dict[str, dict[str, Any]] = {r["id"]: {} for r in RESORTS}
    for field_key, off, end_b in selected:
        msg = fetch_range(grib_url, off, end_b)
        sampled = bilinear_sample_grib(msg, RESORTS)
        for rid, val in sampled.items():
            per_resort[rid][field_key] = val

    return step_h, per_resort


def build_ecmwf_models(now_utc: datetime) -> tuple[str, dict[str, dict[str, Any]]]:
    cycle_dt, prefix = find_latest_ecmwf_cycle(now_utc)
    cycle_id = cycle_dt.strftime("%Y-%m-%dT%H:00Z")
    print(f"[ECMWF] Using cycle {cycle_id}", file=sys.stderr)

    raw_by_step: dict[int, dict[str, dict[str, Any]]] = {}
    with concurrent.futures.ThreadPoolExecutor(max_workers=8) as pool:
        futs = [pool.submit(fetch_ecmwf_step, prefix, s) for s in ECMWF_STEPS]
        for fut in concurrent.futures.as_completed(futs):
            step_h, data = fut.result()
            raw_by_step[step_h] = data

    models_out: dict[str, dict[str, Any]] = {}
    sorted_steps = sorted(raw_by_step.keys())

    for resort in RESORTS:
        rid = resort["id"]
        elev = float(resort["default_elev"])
        step_records: list[tuple[int, dict[str, float | None]]] = []
        prev_tp_m = 0.0

        for s in sorted_steps:
            d = raw_by_step[s][rid]
            # ECMWF tp is cumulative precipitation in meters since step 0
            tp_m = float(d.get("tp", prev_tp_m))
            step_precip_mm = max(0.0, (tp_m - prev_tp_m) * 1000.0)
            prev_tp_m = tp_m

            temp_c = float(d["t2m"]) - 273.15 if "t2m" in d else None
            dew_c = float(d["d2m"]) - 273.15 if "d2m" in d else None
            rh_pct = (
                dewpoint_to_rh(temp_c, dew_c)
                if temp_c is not None and dew_c is not None
                else 80.0
            )

            raw_tcc = float(d["tcc"]) if "tcc" in d else 50.0
            cloud_pct = raw_tcc * 100.0 if raw_tcc <= 1.01 else raw_tcc

            u = float(d.get("u10", 0.0))
            v = float(d.get("v10", 0.0))
            wspd, wdir = uv_to_speed_dir(u, v)

            rec: dict[str, float | None] = {
                "temp_c": temp_c,
                "rh_pct": rh_pct,
                "precip_mm": step_precip_mm,
                "cloud_pct": max(0.0, min(100.0, cloud_pct)),
                "wind_kmh": wspd,
                "wind_dir": wdir,
                "fl_m": None,
                "t850_c": float(d["t850"]) - 273.15 if "t850" in d else None,
                "t925_c": float(d["t925"]) - 273.15 if "t925" in d else None,
                "gh850_m": float(d["gh850"]) if "gh850" in d else None,
                "gh925_m": float(d["gh925"]) if "gh925" in d else None,
            }
            step_records.append((s, rec))

        models_out[rid] = expand_steps_to_hourly(
            cycle_dt, step_records, "ecmwf", resort, elev
        )

    return cycle_id, models_out


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("--out", help="Optional path to write JSON payload")
    parser.add_argument("--ingest-url", help="Cloudflare Worker ingest URL")
    args = parser.parse_args()

    now_utc = datetime.now(timezone.utc)
    models_by_resort: dict[str, list[dict[str, Any]]] = {r["id"]: [] for r in RESORTS}
    cycles: dict[str, str] = {}

    try:
        ec_cycle, ec_models = build_ecmwf_models(now_utc)
        cycles["ecmwf"] = ec_cycle
        for rid, m in ec_models.items():
            models_by_resort[rid].append(m)
    except Exception as exc:
        print(f"[ECMWF] Failed: {exc}", file=sys.stderr)

    try:
        gfs_cycle, gfs_models = build_gfs_models(now_utc)
        cycles["gfs"] = gfs_cycle
        for rid, m in gfs_models.items():
            models_by_resort[rid].append(m)
    except Exception as exc:
        print(f"[GFS] Failed: {exc}", file=sys.stderr)

    if not cycles:
        print("Both ECMWF and GFS failed.", file=sys.stderr)
        return 1

    payload = {
        "generatedAt": now_utc.strftime("%Y-%m-%dT%H:%M:%SZ"),
        "cycles": cycles,
        "modelsByResort": models_by_resort,
    }

    if args.out:
        with open(args.out, "w", encoding="utf-8") as f:
            json.dump(payload, f)
        print(f"Wrote {args.out} ({os.path.getsize(args.out)} bytes)", file=sys.stderr)

    if args.ingest_url:
        secret = os.environ.get("INGEST_SECRET", "").strip()
        if not secret:
            print("INGEST_SECRET env var is required with --ingest-url", file=sys.stderr)
            return 1
        resp = SESSION.post(
            args.ingest_url,
            json=payload,
            headers={"Authorization": f"Bearer {secret}"},
            timeout=30,
        )
        print(f"Ingest HTTP {resp.status_code}: {resp.text[:240]}", file=sys.stderr)
        resp.raise_for_status()

    # Print quick Madarao summary for CI logs
    mad = models_by_resort["madarao"]
    for m in mad:
        total_mm = sum(x or 0.0 for x in m["hourly"]["precipitation"])
        print(
            f"Summary Madarao {m['model']}: hours={len(m['hourly']['time'])} "
            f"elev={m['elevation']}m 7d_precip={total_mm:.1f}mm",
            file=sys.stderr,
        )
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
