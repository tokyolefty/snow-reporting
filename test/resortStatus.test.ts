import { describe, expect, it } from "vitest";
import {
  parseMadaraoConditionsHtml,
  parseTangramLiftHtml,
  parseTangramTopSnowHtml,
  translateShortSkiNote,
} from "../src/resortStatus.ts";

describe("live resort lift & trail HTML parsers", () => {
  it("parses Madarao lifts, tree runs, and snow summary cleanly", () => {
    const sampleHtml = `
      <div class="flex-table-head">積雪</div><div class="flex-table-cell"><strong>145</strong> cm</div>
      <div class="flex-table-head">降雪(24H)</div><div class="flex-table-cell"><strong>35</strong> cm</div>
      <div class="flex-table-head">気温</div><div class="flex-table-cell"><strong>-4.5</strong> &#8451;</div>
      <div class="flex-table-head">雪質</div><div class="flex-table-cell">粉雪</div>
      <table>
        <tr><th class="table-head" colspan="2">リフト運行予定</th></tr>
        <tr><th>第1リフト</th><td class="is-center">運行中</td></tr>
        <tr><th>スーパークワッドリフト</th><td class="is-center">運行中</td></tr>
        <tr><th>第15リフト</th><td class="is-center">運休</td></tr>
        <tr><th class="table-head" colspan="2">ツリーラン・パーク情報</th></tr>
        <tr><th>クリスタルボウル</th><td><img src="condition_open.svg" alt="Open"></td></tr>
        <tr><th>NINJA</th><td><img src="condition_close.svg" alt="Close"></td></tr>
      </table>
    `;

    const res = parseMadaraoConditionsHtml(sampleHtml, "2026-12-24T00:00:00.000Z");
    expect(res.reportedSnowDepthCm).toBe(145);
    expect(res.reportedNewSnow24hCm).toBe(35);
    expect(res.reportedTempC).toBe(-4.5);
    expect(res.snowQuality).toBe("Powder");
    expect(res.lifts.openCount).toBe(2);
    expect(res.lifts.totalCount).toBe(3);
    expect(res.lifts.items[1].name).toBe("Super Quad");
    expect(res.trails.openCount).toBe(1);
    expect(res.trails.treeRunOpenCount).toBe(1);
    expect(res.trails.items[0]).toMatchObject({
      name: "Crystal Bowl",
      status: "open",
      grooming: "tree-run",
    });
  });

  it("parses Tangram lifts, groomed runs, ungroomed runs, and tree runs cleanly", () => {
    const sampleHtml = `
      <div class="lift list">
        <h3>リフト</h3>
        <div class="line OPERATING"><div>第3クワッド</div><div class="cond">運行中</div><div>8:30～16:30</div></div>
        <div class="line SUSPENDED"><div>第1ペア</div><div class="cond">待機調査中</div><div>準備中</div></div>
      </div>
      </div>
      <div>
      <div class="course list">
        <h3>コース</h3>
        <span class="spScroll">
          <div class="line OPEN"><div>ハートランドライン</div><div class="cond">滑走可</div><div>600m</div></div>
          <div class="line OPEN"><div>キングススラローム(無圧雪）</div><div class="cond">滑走可</div><div>700m</div></div>
          <div class="line CLOSED"><div>ももダウンヒル（ツリーラン）</div><div class="cond">閉鎖中</div><div>410m</div></div>
        </span>
      </div>
    `;

    const res = parseTangramLiftHtml(sampleHtml, "2026-12-24T00:00:00.000Z");
    expect(res.lifts.openCount).toBe(1);
    expect(res.lifts.totalCount).toBe(2);
    expect(res.lifts.items[0].name).toBe("Quad Lift 3");
    expect(res.trails.openCount).toBe(2);
    expect(res.trails.groomedOpenCount).toBe(1);
    expect(res.trails.ungroomedOpenCount).toBe(1);
    expect(res.trails.treeRunOpenCount).toBe(0);
    expect(res.trails.items[0]).toMatchObject({
      name: "Heartland Line",
      grooming: "groomed",
      status: "open",
    });
    expect(res.trails.items[1]).toMatchObject({
      name: "King's Slalom",
      grooming: "ungroomed",
      status: "open",
    });
    expect(res.trails.items[2]).toMatchObject({
      name: "Momo Downhill",
      grooming: "tree-run",
      status: "closed",
      statusLabelJa: "閉鎖中",
    });
    expect(translateShortSkiNote("2026-27シーズン準備中")).toBe(
      "Preparing for 2026-27 season"
    );
  });

  it("parses real in-season Madarao operating hours, 滑走可能コース, and Tangram 営業中 courses", () => {
    const madaraoLiveHtml = `
      <div class="flex-table-head">積雪</div><div class="flex-table-cell">77 cm</div>
      <div class="flex-table-head">滑走可能コース</div>
      <div class="flex-table-cell">パラダイス・初心者A・ジャイアント（上部除く）・クリスタル（上部除く）・Madarao Snow Base</div>
      <table>
        <tr><th class="table-head" colspan="2">リフト運行予定</th></tr>
        <tr><th>第1リフト</th><td class="is-center"><span style="color:#00A5E3;">8:30〜16:30</span></td></tr>
        <tr><th>第3リフト</th><td class="is-center">運休</td></tr>
        <tr><th>第15リフト</th><td class="is-center"><span style="color:#00A5E3;">9:00〜16:00</span></td></tr>
        <tr><th class="table-head" colspan="2">ツリーラン・パーク情報</th></tr>
        <tr><th>SNOW BASE</th><td><img src="condition_open.svg" alt="Open"></td></tr>
        <tr><th>NINJA</th><td><img src="condition_close.svg" alt="Close"></td></tr>
      </table>
    `;
    const mRes = parseMadaraoConditionsHtml(madaraoLiveHtml, "2026-12-30T00:00:00.000Z");
    expect(mRes.lifts.openCount).toBe(2);
    expect(mRes.lifts.items[0]).toMatchObject({ status: "open", noteEn: "8:30–16:30" });
    expect(mRes.lifts.items[1]).toMatchObject({ status: "closed" });
    expect(mRes.lifts.items[2]).toMatchObject({ status: "open", noteEn: "9:00–16:00" });
    expect(mRes.trails.openCount).toBe(5); // 4 regular + SNOW BASE
    expect(mRes.trails.totalCount).toBe(21); // 19 regular + 2 table items
    const giant = mRes.trails.items.find((t) => t.name === "Giant");
    expect(giant).toMatchObject({ status: "partial", noteEn: "Excl. upper" });

    const tangramLiveHtml = `
      <div class="lift list">
        <div class="line OPERATING"><div>第1ペア</div><div class="cond">運行中</div><div>9:00～15:45</div></div>
      </div>
      </div>
      <div>
      <div class="course list">
        <span class="spScroll">
          <div class="line OPEN"><div>ハートランドライン</div><div class="cond">営業中</div><div>600ｍ</div></div>
          <div class="line CLOSED"><div>ビレッジライン(無圧雪）</div><div class="cond">閉鎖中</div><div>700ｍ</div></div>
        </span>
      </div>
    `;
    const tRes = parseTangramLiftHtml(tangramLiveHtml, "2026-12-30T00:00:00.000Z");
    expect(tRes.lifts.openCount).toBe(1);
    expect(tRes.trails.openCount).toBe(1);
    expect(tRes.trails.items[0]).toMatchObject({ name: "Heartland Line", status: "open" });

    const topSnow = parseTangramTopSnowHtml(`
      <tr><th>気温</th><td><strong>-2</strong>℃</td></tr>
      <tr><th>雪質</th><td>新雪</td></tr>
      <tr><th>積雪</th><td><strong>64</strong>cm</td></tr>
    `);
    expect(topSnow).toMatchObject({
      reportedSnowDepthCm: 64,
      reportedTempC: -2,
      snowQuality: "Fresh Snow",
      snowQualityJa: "新雪",
    });
    expect(
      translateShortSkiNote(
        "885m 9:00-16:00 斑尾高原スキー場連絡リフト(第15リフト)運行開始に伴い、タングラム第1リフト山頂より 両スキー場の行き来が可能"
      )
    ).toBe("885m 9:00-16:00 · Madarao summit link open via Lift #15");
    expect(translateShortSkiNote("974m 8:30-16:30 野尻湖観光テラスも営業中")).toBe(
      "974m 8:30-16:30 · Nojiriko Terrace open"
    );
  });
});
