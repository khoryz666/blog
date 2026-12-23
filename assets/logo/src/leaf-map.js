// The leaf as a map. For every point: how far to its edge, midrib, side veins and logo lines.
import { PI, clamp, cubic, line, min, mix, neg, sin, sqrt } from "./math.js";
import { CURVES } from "./logo.js";

export const MAP = 512;
let maps;
export function leafMaps() {
  if (maps) return maps;
  const vein = [...line(neg(CURVES.up), 40).reverse(), ...line(CURVES.up, 40).slice(1)]; // bottom to top
  const right = line(CURVES.right, 70), left = line(CURVES.left, 70);
  const whole = [...right, ...[...left].reverse()], half = [...left, ...vein];
  const rim = [line(CURVES.rimA, 24), [...line(CURVES.rimB[0], 10), ...line(CURVES.rimB[1], 40).slice(1)]], piece = [line(CURVES.piece, 14)];
  // side veins leave the midrib, bow, and turn up along the edge
  const ribs = [];
  for (const [edge, s] of [[right, 1], [left, -1]]) for (let i = 0; i < 9; i++) {
    const u = 0.05 + 0.092 * i + (s > 0 ? 0.03 : 0), a = vein[Math.round(u * 80)];
    const b = edge[Math.round(70 * (1 - min(0.97, u + 0.17 + 0.05 * sin(i * 2.1 + s))))];
    const m = [mix(a[0], b[0], 0.55), mix(a[1], b[1], 0.55) + 15 + 3 * sin(i * 3.3)];
    ribs.push(line([a, [mix(a[0], m[0], 0.6), mix(a[1], m[1], 0.6) + 4], m, [mix(a[0], b[0], 0.95), mix(a[1], b[1], 0.95)]], 9));
  }
  const near = (lines, x, y) => {
    let best = 1e9, sign = 1, along = 0;
    for (const L of lines) for (let i = 0; i + 1 < L.length; i++) {
      const [ax, ay] = L[i], ex = L[i + 1][0] - ax, ey = L[i + 1][1] - ay, k = clamp(((x - ax) * ex + (y - ay) * ey) / (ex * ex + ey * ey || 1));
      const dx = x - ax - k * ex, dy = y - ay - k * ey, q = dx * dx + dy * dy;
      if (q < best) { best = q; sign = ex * dy - ey * dx > 0 ? 1 : -1; along = (i + k) / (L.length - 1); }
    }
    return [sqrt(best), sign, along];
  };
  const inside = (P, x, y) => {
    let c = false;
    for (let i = 0, j = P.length - 1; i < P.length; j = i++) if (P[i][1] > y !== P[j][1] > y && x < ((P[j][0] - P[i][0]) * (y - P[i][1])) / (P[j][1] - P[i][1]) + P[i][0]) c = !c;
    return c;
  };
  const A = new Float32Array(MAP * MAP * 4), B = new Float32Array(MAP * MAP * 4);
  for (let j = 0; j < MAP; j++) for (let i = 0; i < MAP; i++) {
    const x = i + 0.5 - 256, y = j + 0.5 - 256, o = (j * MAP + i) * 4;
    if (Math.abs(x) > 172) { A[o] = -40; A[o + 1] = 40; A[o + 2] = A[o + 3] = B[o + 1] = 40; B[o] = -40; continue; }
    const e = near([[...whole, whole[0]]], x, y), v = near([vein], x, y), r = near(ribs, x, y), h = near([[...half, half[0]]], x, y);
    A[o] = inside(whole, x, y) ? e[0] : -e[0]; A[o + 1] = v[0] * v[1]; A[o + 2] = r[0]; A[o + 3] = near(rim, x, y)[0];
    B[o] = inside(half, x, y) ? h[0] : -h[0]; B[o + 1] = near(piece, x, y)[0]; B[o + 2] = r[2]; B[o + 3] = v[0];
  }
  return (maps = [A, B]);
}
