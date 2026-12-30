/**
 * Compact, zero-dependency ISO/IEC 18004 QR Code SVG generator (Byte mode, ECC Level M, Versions 1–6).
 * Works identically in Cloudflare Workers and inline browser scripts for scannable Phone Map & Wi-Fi QR codes.
 */

// Version 1..6 (ECC Level M): [size, dataCodewords, ecPerBlock, numBlocks, alignmentCenters]
const QR_SPECS: ReadonlyArray<[number, number, number, number, number[]]> = [
  [21, 16, 10, 1, []],
  [25, 28, 16, 1, [6, 18]],
  [29, 44, 26, 1, [6, 22]],
  [33, 64, 18, 2, [6, 26]],
  [37, 86, 24, 2, [6, 30]],
  [41, 108, 16, 4, [6, 34]],
];

const GF_EXP = new Uint8Array(512);
const GF_LOG = new Uint8Array(256);
(() => {
  let x = 1;
  for (let i = 0; i < 255; i++) {
    GF_EXP[i] = x;
    GF_LOG[x] = i;
    x = x & 0x80 ? (x << 1) ^ 0x11d : x << 1;
  }
  for (let i = 255; i < 512; i++) GF_EXP[i] = GF_EXP[i - 255];
})();

function gfMul(a: number, b: number): number {
  if (a === 0 || b === 0) return 0;
  return GF_EXP[GF_LOG[a] + GF_LOG[b]];
}

function rsGenerator(degree: number): Uint8Array {
  let poly = new Uint8Array([1]);
  for (let i = 0; i < degree; i++) {
    const next = new Uint8Array(poly.length + 1);
    const root = GF_EXP[i];
    for (let j = 0; j < poly.length; j++) {
      next[j] ^= poly[j];
      next[j + 1] ^= gfMul(poly[j], root);
    }
    poly = next;
  }
  return poly;
}

function rsRemainder(data: Uint8Array, ecLen: number): Uint8Array {
  const gen = rsGenerator(ecLen);
  const res = new Uint8Array(ecLen);
  for (let i = 0; i < data.length; i++) {
    const factor = data[i] ^ res[0];
    res.copyWithin(0, 1);
    res[ecLen - 1] = 0;
    if (factor !== 0) {
      for (let j = 0; j < ecLen; j++) {
        res[j] ^= gfMul(gen[j + 1], factor);
      }
    }
  }
  return res;
}

function encodeFormatBits(mask: number): number {
  // ECC Level M = 00 (bits 4..3), mask = 0..7 (bits 2..0)
  const data = (0b00 << 3) | (mask & 0b111);
  let rem = data << 10;
  for (let i = 14; i >= 10; i--) {
    if ((rem >> i) & 1) rem ^= 0x537 << (i - 10);
  }
  return ((data << 10) | rem) ^ 0x5412;
}

export function encodeQrMatrix(text: string): boolean[][] {
  const bytes = new TextEncoder().encode(text);
  // Byte mode: 4-bit mode (0100) + 8-bit length + bytes + 4-bit terminator
  const neededDataCodewords = Math.ceil((4 + 8 + bytes.length * 8) / 8);
  const specIdx = QR_SPECS.findIndex((s) => s[1] >= neededDataCodewords);
  if (specIdx === -1) {
    throw new Error(`QR payload too long (${bytes.length} bytes; max 106 bytes)`);
  }
  const [size, totalData, ecPerBlock, numBlocks, alignCenters] = QR_SPECS[specIdx];

  // Build data bit stream
  const bits: number[] = [];
  const pushBits = (val: number, len: number) => {
    for (let i = len - 1; i >= 0; i--) bits.push((val >> i) & 1);
  };
  pushBits(0b0100, 4); // Byte mode
  pushBits(bytes.length, 8);
  for (const b of bytes) pushBits(b, 8);
  const maxBits = totalData * 8;
  for (let i = 0; i < 4 && bits.length < maxBits; i++) bits.push(0);
  while (bits.length % 8 !== 0) bits.push(0);
  const codewords: number[] = [];
  for (let i = 0; i < bits.length; i += 8) {
    let v = 0;
    for (let j = 0; j < 8; j++) v = (v << 1) | bits[i + j];
    codewords.push(v);
  }
  let padIdx = 0;
  while (codewords.length < totalData) {
    codewords.push(padIdx++ % 2 === 0 ? 0xec : 0x11);
  }

  // Split into blocks & compute Reed-Solomon EC codewords
  const shortLen = Math.floor(totalData / numBlocks);
  const numLong = totalData % numBlocks;
  const dataBlocks: Uint8Array[] = [];
  const ecBlocks: Uint8Array[] = [];
  let offset = 0;
  for (let b = 0; b < numBlocks; b++) {
    const len = shortLen + (b >= numBlocks - numLong ? 1 : 0);
    const blk = new Uint8Array(codewords.slice(offset, offset + len));
    offset += len;
    dataBlocks.push(blk);
    ecBlocks.push(rsRemainder(blk, ecPerBlock));
  }

  // Interleave data then EC blocks
  const finalBytes: number[] = [];
  const maxBlockLen = shortLen + (numLong > 0 ? 1 : 0);
  for (let i = 0; i < maxBlockLen; i++) {
    for (const blk of dataBlocks) if (i < blk.length) finalBytes.push(blk[i]);
  }
  for (let i = 0; i < ecPerBlock; i++) {
    for (const ec of ecBlocks) finalBytes.push(ec[i]);
  }

  // Initialize matrix & function-module mask
  const mat: boolean[][] = Array.from({ length: size }, () => Array(size).fill(false));
  const isFunc: boolean[][] = Array.from({ length: size }, () => Array(size).fill(false));

  const setFunc = (r: number, c: number, dark: boolean) => {
    if (r >= 0 && r < size && c >= 0 && c < size) {
      mat[r][c] = dark;
      isFunc[r][c] = true;
    }
  };

  // Finder patterns + separators
  const drawFinder = (r0: number, c0: number) => {
    for (let dr = -1; dr <= 7; dr++) {
      for (let dc = -1; dc <= 7; dc++) {
        const dark =
          dr >= 0 &&
          dr <= 6 &&
          dc >= 0 &&
          dc <= 6 &&
          (dr === 0 || dr === 6 || dc === 0 || dc === 6 || (dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4));
        setFunc(r0 + dr, c0 + dc, dark);
      }
    }
  };
  drawFinder(0, 0);
  drawFinder(0, size - 7);
  drawFinder(size - 7, 0);

  // Timing patterns
  for (let i = 8; i < size - 8; i++) {
    setFunc(6, i, i % 2 === 0);
    setFunc(i, 6, i % 2 === 0);
  }

  // Alignment patterns
  for (const r of alignCenters) {
    for (const c of alignCenters) {
      if ((r === 6 && c === 6) || (r === 6 && c === size - 7) || (r === size - 7 && c === 6)) continue;
      for (let dr = -2; dr <= 2; dr++) {
        for (let dc = -2; dc <= 2; dc++) {
          setFunc(r + dr, c + dc, Math.max(Math.abs(dr), Math.abs(dc)) !== 1);
        }
      }
    }
  }

  // Dark module & reserve format info areas
  setFunc(size - 8, 8, true);
  for (let i = 0; i <= 8; i++) {
    if (!isFunc[8][i]) setFunc(8, i, false);
    if (!isFunc[i][8]) setFunc(i, 8, false);
  }
  for (let i = size - 8; i < size; i++) {
    if (!isFunc[8][i]) setFunc(8, i, false);
    if (!isFunc[i][8]) setFunc(i, 8, false);
  }

  // Place data bits in zigzag columns
  const allBits: number[] = [];
  for (const b of finalBytes) {
    for (let i = 7; i >= 0; i--) allBits.push((b >> i) & 1);
  }
  let bitIdx = 0;
  let upward = true;
  for (let right = size - 1; right >= 1; right -= 2) {
    if (right === 6) right = 5;
    for (let step = 0; step < size; step++) {
      const r = upward ? size - 1 - step : step;
      for (let dx = 0; dx < 2; dx++) {
        const c = right - dx;
        if (!isFunc[r][c]) {
          mat[r][c] = bitIdx < allBits.length ? allBits[bitIdx++] === 1 : false;
        }
      }
    }
    upward = !upward;
  }

  // Apply Mask 0 ((r + c) % 2 === 0) — simple, crisp, and standard-compliant
  const maskId = 0;
  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      if (!isFunc[r][c] && (r + c) % 2 === 0) {
        mat[r][c] = !mat[r][c];
      }
    }
  }

  // Write format info bits (both copies)
  const fmt = encodeFormatBits(maskId);
  const fBit = (i: number) => ((fmt >> i) & 1) === 1;
  // Copy 1 around top-left finder
  const coords1: Array<[number, number]> = [
    [8, 0], [8, 1], [8, 2], [8, 3], [8, 4], [8, 5], [8, 7], [8, 8],
    [7, 8], [5, 8], [4, 8], [3, 8], [2, 8], [1, 8], [0, 8],
  ];
  for (let i = 0; i < 15; i++) {
    const [r, c] = coords1[i];
    mat[r][c] = fBit(14 - i);
  }
  // Copy 2 along bottom-left & top-right finders
  for (let i = 0; i < 7; i++) mat[size - 1 - i][8] = fBit(14 - i);
  for (let i = 0; i < 8; i++) mat[8][size - 8 + i] = fBit(7 - i);

  return mat;
}

export function renderQrSvg(text: string, darkColor = "#18222f", lightColor = "#ffffff"): string {
  const mat = encodeQrMatrix(text);
  const n = mat.length;
  const q = 3; // quiet zone modules
  const vb = n + q * 2;
  const parts: string[] = [];
  for (let r = 0; r < n; r++) {
    for (let c = 0; c < n; c++) {
      if (mat[r][c]) parts.push(`M${c + q},${r + q}h1v1h-1z`);
    }
  }
  return (
    `<svg viewBox="0 0 ${vb} ${vb}" xmlns="http://www.w3.org/2000/svg" shape-rendering="crispEdges" role="img" aria-label="QR Code">` +
    `<rect width="${vb}" height="${vb}" fill="${lightColor}" rx="1.5"/>` +
    `<path d="${parts.join("")}" fill="${darkColor}"/>` +
    "</svg>"
  );
}
