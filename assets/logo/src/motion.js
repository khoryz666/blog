// Everything that moves. Each function gives poses for a time t, and nothing else.
import { PI, at, clamp, cos, cubic, max, min, mix, sin, smooth, soft, wind } from "./math.js";
import { CURVES, SHAPE } from "./logo.js";

// Seconds, [start, end].
export const SCENE = {
  letgo: 2.9,           // the stem gives way
  fall:  [2.9, 7.6],
  mist:  [5.0, 7.3],    // the wood fades into the page
  melt:  [3.2, 6.6],    // frost
  still: [6.7, 9.1],    // the real leaf becomes the mark
  open:  [8.9, 9.5],    // one piece of the edge comes loose
  leave: [9.2, 11.2],   // and goes with the wind
  end: 11.4,
};
export const MARK = {
  wake:  [0.0, 1.3],    // the mark becomes a real leaf
  still: [3.3, 4.7],    // and settles again
  close: [0.0, 0.8], open: [4.4, 5.0], leave: [4.7, 6.3],
  end: 6.4, rest: 14,   // rest: seconds it stays the plain logo in between
};

const mul = (a, b) => [0, 1, 2].flatMap((c) => [0, 1, 2].map((r) => a[r] * b[c * 3] + a[r + 3] * b[c * 3 + 1] + a[r + 6] * b[c * 3 + 2]));
function turn(rx, ry, rz) { // about the leaf's long axis first, then lean, then in the page. Columns.
  const [a, b, c, d, e, f] = [cos(rx), sin(rx), cos(ry), sin(ry), cos(rz), sin(rz)];
  return mul([e, f, 0, -f, e, 0, 0, 0, 1], mul([1, 0, 0, 0, a, b, 0, -b, a], [c, 0, -d, 0, 1, 0, d, 0, c]));
}
const apply = (m, [x, y, z]) => [0, 1, 2].map((r) => m[r] * x + m[r + 3] * y + m[r + 6] * z);
const stalk = (size, curl) => [0, -SHAPE.tip * size * (1 - 0.05 * curl * curl), 62 * curl * size]; // where the stem joins
const TILT = (SHAPE.tilt * PI) / 180;

// The other leaves on the branch, and those behind and in front of it.
const NEAR = [ // x on the twig, size, lean, turn, seed, stem length, stem slant
  [-300, 0.52, 0.52, -0.55, 2.3, 58, -26], [-262, 0.36, -0.42, 2.7, 5.1, 30, 30], [-96, 0.44, 0.62, 0.95, 6.4, 34, -34], [196, 0.50, -0.50, 0.62, 7.7, 48, 30], [236, 0.35, 0.10, -2.5, 3.9, 26, -4],
  [404, 0.55, -0.22, 0.2, 9.2, 62, 12], [-470, 0.47, 0.25, 0.9, 11.4, 44, -10], [560, 0.45, 0.3, 2.4, 12.8, 40, -14], [-640, 0.5, -0.2, 0.4, 14.9, 50, 8],
];
const FAR = Array.from({ length: 15 }, (_, i) => { const h = (k) => { const v = sin(i * 127.1 + k * 311.7) * 43758.5453; return v - Math.floor(v); };
  return { x: -520 + 1040 * h(1), y: -330 + 1500 * ((i + h(2)) / 15), s: 0.30 + 0.22 * h(3), r: [h(4) - 0.5, 6 * h(5), 2 * h(6) - 1], seed: 20 * h(7) }; });
const CLOSE = [{ x: -430, y: 560, s: 1.5, r: [0.4, 0.8, 0.9], seed: 4.4 }, { x: 470, y: 1500, s: 1.7, r: [-0.3, 2.4, -0.7], seed: 8.1 }, { x: -520, y: -190, s: 1.35, r: [0.2, -0.6, -1.0], seed: 13.0 }];
export const twigY = (x) => -168 + 0.045 * x + 9 * sin(x * 0.011 + 0.6) + 4 * sin(x * 0.031);

// Everything that moves, at time t.
export function pose(t, mode = "scene", wide = 1) { // wide: 0 on a square or upright screen, 1 on a landscape one
  if (mode === "mark") {
    const k = 1 - soft(at(t, MARK.wake)) + soft(at(t, MARK.still)), alive = 1 - k, e = at(t, MARK.leave);
    const g = alive * (1 + 0.6 * sin(1.9 * t));
    return { t, alive, still: k, mist: 1, drop: 0, frost: 0.8 * alive, open: t < 2 ? 1 - soft(at(t, MARK.close)) : soft(at(t, MARK.open)), leave: e, tone: 1,
      main: { m: turn(0.34 * alive * wind(1.6 * t, 1), 0.62 * alive * wind(1.5 * t + 0.6, 4), TILT + 0.13 * alive * wind(1.7 * t, 2)), pos: [5 * alive * wind(t, 3), 5 * alive * wind(1.2 * t, 6), 30 * alive],
        size: SHAPE.scale * (1 - 0.05 * alive), bend: [0.30 * g, 0.55 * alive, 1.0 * alive, 0.45 * alive] } };
  }
  const S = SCENE, f = at(t, S.fall), air = 1 - smooth(f), gust = Math.exp(-((t - 2.55) ** 2) / 0.35) + 0.45 * Math.exp(-((t - 0.9) ** 2) / 0.3);
  const breeze = 0.55 + 1.5 * gust, still = soft(at(t, S.still));
  // hanging from the twig
  const hx = -0.22 + 0.16 * breeze * wind(2.1 * t, 1), hy = 0.42 + 0.42 * breeze * wind(1.8 * t, 4), hz = -0.05 + 0.13 * breeze * wind(1.9 * t, 2) - 0.34 * gust * mix(0.3, 1, soft(at(t, [1.2, 2.1])));
  const hs = 0.60, hang = turn(hx, hy, hz), root = [26, twigY(10) + 52, 0], tipAt = apply(hang, stalk(hs, 0.5));
  const hp = root.map((v, i) => v - tipAt[i]);
  // falling: it slides to one side, tips up, slides back, each time less
  const s = max(0, t - S.letgo), k = smooth(clamp(s / 1.5)), beat = 1.75 * s + 0.35 * sin(0.9 * s), damp = 1 - smooth(at(t, [4.6, 7.5]));
  const swing = sin(beat) * damp, turnY = mix(hy, 2 * PI, soft(at(t, [2.9, 6.9]))) + 0.35 * damp * k * sin(1.3 * beat + 0.8);
  const m = turn(mix(hx, 0, soft(at(t, [2.9, 7.3]))) + k * damp * (0.62 * cos(beat) + 0.25 * sin(0.7 * beat)), turnY, mix(hz, TILT, smooth(at(t, [2.9, 7.2]))) + k * damp * (-0.62 * swing));
  const y = 118 * k * damp * (0.35 + 0.65 * cos(0.8 * beat)) + 20 * damp * k * cos(2 * beat);
  const pos = [mix(hp[0], 0, k) + mix(52, 118, wide) * k * swing, mix(hp[1], 0, k) + y * (1 - Math.exp(-2 * s)), mix(0, 170, k) * damp];
  const v = max(0, s - 0.12), drop = 1250 * (1 - Math.exp(-0.16 * v * v)) * 1.0 + 60 * v;
  return { t, still, alive: 1 - still, mist: at(t, S.mist), drop: s ? drop : 0, gust, frost: 1 - soft(at(t, S.melt)), open: soft(at(t, S.open)), leave: at(t, S.leave), tone: 1, hung: t < S.letgo, root,
    main: { m, pos, size: mix(hs, SHAPE.scale, smooth(at(t, [2.9, 7.0]))), bend: [mix(0.30, 0.42 * (0.7 + 0.3 * sin(beat)), k) * (1 - smooth(at(t, [6.4, 8.6]))), mix(0.5, 0.8, k) * (1 - smooth(at(t, [5.8, 8.5]))), 1 - smooth(at(t, [6.2, 8.8])), (0.25 + 0.5 * k + 0.5 * gust) * damp] } };
}

// The one that leaves: a small whole leaf, from the gap out of sight.
export function leaver(e, main) {
  const g = cubic(CURVES.piece, 0.5), from = apply(main.m, [g[0], g[1], 0]).map((v, i) => v * main.size + main.pos[i]);
  const go = e * e * (1.9 - 0.9 * e), a = 9 * go;
  return { m: turn(0.9 * sin(a * 0.9) * min(1, 5 * e), a * 0.8, 0.12 + 1.4 * go + 0.5 * sin(a)), size: 0.108 * soft(clamp(e / 0.13)) * (1 + 0.5 * go),
    pos: [from[0] + 330 * go + 26 * sin(a * 0.8) * min(1, 3 * e), from[1] - 250 * go * go - 40 * go + 22 * sin(a * 1.1) * min(1, 3 * e), 8 + 330 * go], bend: [0.35, 0.6, 1, 0.4] };
}

// ---------- the leaves around it ----------
export const farLeaves = (t, p) => FAR.map((l, i) => ({
  m: turn(l.r[0] + 0.1 * wind(1.5 * t, i), l.r[1] + 0.25 * wind(1.2 * t, i + 3), l.r[2] + 0.08 * wind(1.4 * t, i + 5)),
  pos: [l.x, l.y - p.drop * 0.62, -200], size: l.s, bend: [0.35, 0.6, 1, 0.2], seed: l.seed,
}));

export const closeLeaves = (t, p, halfWidth) => CLOSE.map((l, i) => ({
  m: turn(l.r[0], l.r[1] + 0.15 * wind(t, i), l.r[2] + 0.05 * wind(1.2 * t, i)),
  pos: [l.x * (halfWidth > 300 ? halfWidth / 427 : 0.72), l.y - p.drop * 1.9, 200], size: l.s, bend: [0.3, 0.5, 1, 0.2], seed: l.seed,
}));

// The branch: how far it has moved, its leaves, and a [from, to] pair for each stem.
export function branch(t, p) {
  const shift = [6 * wind(1.1 * t, 9) * 0.4, -p.drop + 2.5 * wind(1.3 * t, 2) + 5 * p.gust, 0], stems = [];
  const leaves = NEAR.map(([x, size, rz, ry, seed, length, slant], i) => {
    const m = turn(-0.2 + 0.2 * wind(1.9 * t, seed), ry + (0.25 + 0.3 * p.gust) * wind(1.6 * t, seed + 2), rz + (0.07 + 0.14 * p.gust) * wind(1.8 * t, seed + 4) - 0.22 * p.gust);
    const root = [x + slant, twigY(x) + length, i % 2 ? -14 : 8], o = apply(m, stalk(size, 0.55));
    stems.push([[x, twigY(x), 0], root]);
    return { m, pos: root.map((v, j) => v - o[j] + shift[j]), size, bend: [0.32, 0.55, 1, 0.2 + 0.5 * p.gust], seed, behind: i % 2 === 1 };
  });
  if (p.hung) stems.push([[10, twigY(10), 0], p.root]);
  return { shift, leaves, stems };
}
