// 变数: the joy of living is seeing things change, so no two runs of this are alike. Every run is seeded by the clock.
//
// Water on stone. Each character is written one stroke at a time, somewhere at random, lifts off, and finds its own way
// home, leaving a wet print that dries. The end is always the same: the finished writing from layouts/_partials/motto.html.
// It rests for a while, then writes itself again.
// js/site.ts loads this once the page has rendered. It draws only while something moves, and only while it is seen.
import writing from "../handwriting/strokes.json";

type Point = [x: number, y: number, radius: number];
type Rect = { left: number; top: number; right: number; bottom: number };
type Pen = CanvasRenderingContext2D;

interface Char {
  i: number;
  runs: { p: Point[]; d: number[]; n: number }[]; // strokes, with the distance along each
  len: number; // of all strokes together
  R: number;   // reach from the middle, in the units of the strokes
  X: number; Y: number; S: number;                  // home: place and size
  x0: number; y0: number; s0: number; r0: number;   // where it is written: place, size, tilt
  t0: number; t1: number; t2: number; fly: number;  // starts writing, stops writing, takes off, time in the air
  bend: [number, number]; spin: number; lift: number; ease: number; // its own way home
  home: number; left: boolean; dry: number; dries: number;          // when it landed, whether it took off, how it dries
}
interface Print { c: Char; x: number; y: number; s: number; r: number; t: number; d: number }
interface Trail { pts: Point[]; end: number; box: [number, number, number, number] }

const LIFT = 90;       // the brush travels this far between two strokes
const SPREAD = 260;    // and water keeps spreading this long behind it
const SHEETS = 16;     // steps from wet to dry
const TRAIL = 9000;    // water from a finger or a mouse is gone after this many milliseconds
const REST = [20000, 60000]; // the finished writing rests this long, then it is written again
const PIXELS = 2.4e6;  // the most the canvas may hold, so a big screen is no slower than a small one

const random = (seed: number) => {
  let a = seed >>> 0;
  return () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
};

const eases = [
  (t: number) => 1 + 2.9 * (t - 1) ** 3 + 1.9 * (t - 1) ** 2,                 // overshoots a little
  (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (2 - 2 * t) ** 3 / 2),
  (t: number) => 1 - (1 - t) ** 5,
  (t: number) => t ** 4 * 0.4 + (1 - (1 - t) ** 3) * 0.6,                     // drifts, then arrives
];

export function start(hero: HTMLElement) {
  const motto = hero.querySelector<SVGSVGElement>(".motto")!;
  const ink = motto.querySelector<SVGGElement>(".motto-ink")!, seal = motto.querySelector<SVGGElement>(".motto-seal")!;
  const header = document.querySelector<HTMLElement>(".site-header")!;
  const canvas = document.createElement("canvas");
  canvas.ariaHidden = "true";
  const g = canvas.getContext("2d"), tmp = document.createElement("canvas").getContext("2d"), rest = document.createElement("canvas").getContext("2d");
  if (!g || !tmp || !rest) return; // the finished writing stays
  hero.prepend(canvas);

  let w = 0, h = 0, q = 1, coarse = 1; // size in page pixels, canvas pixels per page pixel, and how much a slow device takes off that
  let unit = 1;                        // page pixels per unit of the motto's viewBox
  let keep: Rect[] = [];               // the introduction and the hint
  let roof = 0;                        // the bottom of the menu
  let colour = { deep: "", damp: "", wet: "", sheen: "" };
  let rand = random(Date.now());
  const R = (a: number, b: number) => a + (b - a) * rand();
  let prints: Print[] = [], trails: Trail[] = [], trail: Trail | undefined;
  let fall = { t: Infinity, d: 1, x: 0, y: 0, sway: 0, n: 1, spin: 0, s: 1 };
  let restKey: string | undefined;

  const chars: Char[] = [...writing["motto-1"], ...writing["motto-2"], ...writing.signature].map((c, i) => {
    let len = 0, reach = 0;
    const runs = c.strokes.map((flat) => {
      const p: Point[] = [], d = [0];
      for (let k = 0; k < flat.length; k += 3) p.push([flat[k] - c.cx, flat[k + 1] - c.cy, flat[k + 2]]);
      for (let k = 1; k < p.length; k++) d.push(d[k - 1] + Math.hypot(p[k][0] - p[k - 1][0], p[k][1] - p[k - 1][1]));
      for (const [x, y, r] of p) reach = Math.max(reach, Math.hypot(x, y) + r);
      len += d.at(-1)!;
      return { p, d, n: d.at(-1)! };
    });
    return { i, runs, len, R: reach, X: 0, Y: 0, S: 1, x0: 0, y0: 0, s0: 1, r0: 0, t0: 0, t1: 0, t2: 0, fly: 1, bend: [0, 0], spin: 0, lift: 0, ease: 0, home: 0, left: false, dry: 0, dries: 1 };
  });

  // ---- The clock stands still while nobody looks, so nothing is missed.
  let lost = 0, slept = 0, seen = true, raf = 0, again = 0;
  const time = () => (slept || performance.now()) - lost;
  const run = () => { clearTimeout(again); if (!raf && !slept) raf = requestAnimationFrame(frame); };
  const wake = () => {
    const awake = seen && !document.hidden;
    if (awake && slept) { lost += performance.now() - slept; slept = 0; last = 0; run(); }
    else if (!awake && !slept) { slept = performance.now(); cancelAnimationFrame(raf); raf = 0; clearTimeout(again); }
  };

  // ---- Where things are. The page decides, this only measures.
  function measure() {
    const box = hero.getBoundingClientRect(), at = motto.getScreenCTM()!;
    w = box.width; h = box.height; unit = at.a;
    q = Math.min(devicePixelRatio || 1, 1.5, Math.sqrt(PIXELS / (w * h))) * coarse;
    for (const c of [canvas, tmp!.canvas, rest!.canvas]) { c.width = Math.round(w * q); c.height = Math.round(h * q); }
    keep = [...hero.querySelectorAll(".hero-words, .hero-hint")].map((el) => el.getBoundingClientRect()).filter((r) => r.width)
      .map((r) => ({ left: r.left - box.left - 12, top: r.top - box.top - 12, right: r.right - box.left + 12, bottom: r.bottom - box.top + 12 }));
    roof = header.getBoundingClientRect().bottom - box.top;
    [...ink.children].forEach((el, i) => {
      const [x, y, s] = (el as SVGElement).dataset.at!.split(" ").map(Number);
      Object.assign(chars[i], { X: at.a * x + at.e - box.left, Y: at.d * y + at.f - box.top, S: at.a * s });
    });
    restKey = undefined;
  }
  function dye() {
    // Read through a real property: custom ones come back as light-dark(…).
    const read = (name: string) => { canvas.style.color = `var(${name})`; return getComputedStyle(canvas).color; };
    colour = { deep: read("--wet"), damp: read("--damp"), wet: read("--water"), sheen: read("--sheen") };
    restKey = undefined;
  }

  // ---- Stone dries in patches: sheets of the same noise, each one eats a little more.
  const dry = (() => {
    const N = 256, v = new Float32Array(N * N);
    for (const [step, amp] of [[64, 0.45], [32, 0.25], [8, 0.15], [2, 0.15]]) {
      const m = N / step, r = Array.from({ length: m * m }, rand);
      for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
        const fx = x / step, fy = y / step, x0 = fx | 0, y0 = fy | 0, tx = fx - x0, ty = fy - y0, x1 = (x0 + 1) % m, y1 = (y0 + 1) % m;
        v[y * N + x] += amp * ((r[y0 * m + x0] * (1 - tx) + r[y0 * m + x1] * tx) * (1 - ty) + (r[y1 * m + x0] * (1 - tx) + r[y1 * m + x1] * tx) * ty);
      }
    }
    const sorted = Float32Array.from(v).sort();
    return Array.from({ length: SHEETS }, (_, k) => {
      const c = document.createElement("canvas"); c.width = c.height = N;
      const pen = c.getContext("2d")!, im = pen.createImageData(N, N), cut = sorted[Math.min(N * N - 1, Math.floor(((k + 1) / SHEETS) * N * N))];
      for (let i = 0; i < N * N; i++) im.data[i * 4 + 3] = Math.max(0, Math.min(255, (cut - v[i]) * 2600));
      pen.putImageData(im, 0, 0);
      return tmp.createPattern(c, "repeat")!;
    });
  })();

  // ---- One run, in one of five manners. Never the same manner twice in a row, also not on the next visit.
  function write() {
    rand = random(Date.now());
    let before = -1, manner: number;
    try { before = Number(localStorage.manner ?? -1); } catch {}
    do manner = Math.floor(rand() * 5); while (manner === before);
    try { localStorage.manner = manner; } catch {}
    const [, together, close, three, signFirst] = [0, 1, 2, 3, 4].map((m) => m === manner);

    const now = time() + 250, order = chars.map((c) => c.i);
    if (together || three) for (let i = order.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [order[i], order[j]] = [order[j], order[i]]; }
    if (signFirst) order.unshift(...order.splice(-writing.signature.length));
    const lanes = Array.from({ length: [2, 4, 1, 3, 2][manner] }, (_, k) => k * R(200, 500)); // hands writing at once
    const pace = R(0.8, 1.2);
    // What stands there now is left behind as water and dries.
    for (const c of chars) if (c.home) prints.push({ c, x: c.X, y: c.Y, s: c.S, r: 0, t: now, d: R(2200, 6400) });
    order.forEach((i, turn) => {
      const c = chars[i], lane = lanes.indexOf(Math.min(...lanes));
      const takes = (260 + c.len * R(0.1, 0.17)) * pace * (close ? 0.8 : 1);
      c.t0 = now + lanes[lane]; c.t1 = c.t0 + takes;
      lanes[lane] += takes + R(20, 220) - (close ? takes * 0.25 : 0);
      // Usually larger than home, sometimes huge, now and then tiny.
      const u = rand();
      scatter(c, close ? R(3.5, 7) : u < 0.14 ? R(0.35, 0.7) : u < 0.7 ? R(1.3, 2.6) : R(2.8, 5.5), order.slice(Math.max(0, turn - 4), turn));
      c.t2 = c.t1 + R(40, 420);
      c.dry = R(4000, 9000); c.dries = R(6000, 12000);
    });
    if (together) { const all = Math.max(...chars.map((c) => c.t1)) + R(200, 700); for (const c of chars) c.t2 = all + R(0, 900); }
    const end = Math.max(...chars.map((c) => c.t2 + c.fly));
    const side = rand() < 0.5 ? R(-0.5, -0.1) : R(0.1, 0.5);
    fall = { t: signFirst ? now + R(300, 900) : end - R(900, 1900), d: R(2000, 3400), x: side * w, y: -h, sway: R(30, 130), n: R(1.5, 3.5), spin: R(-4, 4), s: R(1, 3.2) };
    seal.style.opacity = "0";
    run();
  }

  // A place to be written, clear of the words, the menu and what was just written, and a way home from there.
  function scatter(c: Char, zoom: number, near: number[]) {
    const want = Math.min((Math.min(w, h) * 0.95) / (2 * c.R), c.S * zoom), r = c.R * want * 0.8;
    let best = -Infinity;
    for (let k = 0; k < 40; k++) {
      const mx = Math.min(r * 0.8, w * 0.45), my = Math.min(r * 0.8, h * 0.4), x = mx + rand() * (w - 2 * mx), y = my + rand() * (h - 2 * my);
      const clear = Math.min(y - roof, ...keep.map((r) => Math.hypot(Math.max(r.left - x, 0, x - r.right), Math.max(r.top - y, 0, y - r.bottom))));
      const s = Math.min(want, clear / c.R); // smaller, rather than over the words
      let score = (s / want) * 400 + rand() * 60;
      for (const i of near) { const o = chars[i]; score += Math.min(0, Math.hypot(o.x0 - x, o.y0 - y) - r - o.R * o.s0 * 0.7); }
      if (s < c.S * 0.3) score -= 1e6;
      if (score > best) { best = score; c.x0 = x; c.y0 = y; c.s0 = Math.max(s, c.S * 0.3); }
    }
    c.r0 = R(-0.35, 0.35) * (rand() < 0.2 ? 2.4 : 1);
    c.fly = R(620, 1500); c.bend = [R(-0.4, 0.4) * w, R(-0.5, 0.5) * h];
    c.spin = rand() < 0.22 ? (rand() < 0.5 ? -1 : 1) * Math.PI * 2 : 0;
    c.lift = R(0, 0.9); c.ease = Math.floor(rand() * eases.length);
    c.home = 0; c.left = false;
  }

  // ---- Drawing
  // Lay the brush down: only the part of each stroke that has been written by now.
  function brush(pen: Pen, c: Char, x: number, y: number, s: number, tilt: number, ink: string, upto = Infinity) {
    pen.save(); pen.translate(x, y); pen.rotate(tilt); pen.scale(s, s);
    pen.strokeStyle = ink; pen.lineCap = "round";
    let left = upto;
    for (const { p, d, n } of c.runs) {
      if (left <= 0) break;
      for (let k = 1; k < p.length && d[k - 1] <= left; k++) {
        const [ax, ay, ar] = p[k - 1], [bx, by, br] = p[k], f = Math.min(1, (left - d[k - 1]) / (d[k] - d[k - 1] || 1));
        pen.lineWidth = (ar + br) * Math.min(1, 0.55 + (left - d[k - 1]) / SPREAD); // water spreads a moment after it lands
        pen.beginPath(); pen.moveTo(ax, ay); pen.lineTo(ax + (bx - ax) * f, ay + (by - ay) * f); pen.stroke();
      }
      left -= n + LIFT;
    }
    pen.restore();
  }
  // Draw something, dry it, stamp it on the stone. It works on its own box only, so it stays fast.
  function stamp(pen: Pen, box: number[], level: number, draw: (pen: Pen) => void, shine = false) {
    const x = Math.max(0, Math.floor(box[0]) - 4), y = Math.max(0, Math.floor(box[1]) - 4), W = Math.min(w, Math.ceil(box[2]) + 4) - x, H = Math.min(h, Math.ceil(box[3]) + 4) - y;
    if (W <= 0 || H <= 0 || level >= 1) return;
    const t = tmp!;
    t.setTransform(q, 0, 0, q, 0, 0); t.clearRect(x, y, W, H);
    t.save(); t.beginPath(); t.rect(x, y, W, H); t.clip(); draw(t);
    if (level > 0) { t.setTransform(1, 0, 0, 1, 0, 0); t.globalCompositeOperation = "destination-out"; t.fillStyle = dry[Math.min(SHEETS - 1, Math.floor(level * SHEETS))]; t.fillRect(x * q, y * q, W * q, H * q); }
    t.restore();
    pen.save(); pen.setTransform(1, 0, 0, 1, 0, 0);
    if (shine) { pen.shadowColor = colour.sheen; pen.shadowOffsetX = -2 * unit; pen.shadowOffsetY = -2.5 * unit; pen.shadowBlur = 1; }
    pen.drawImage(t.canvas, x * q, y * q, W * q, H * q, x * q, y * q, W * q, H * q);
    pen.restore();
  }
  const around = (c: Char, x: number, y: number, s: number) => [x - c.R * s, y - c.R * s, x + c.R * s, y + c.R * s];

  let last = 0, slow = 0; // a running average of the time between frames
  function frame(at: number) {
    raf = 0;
    const now = time();
    // A device that cannot keep up gets fewer pixels, not fewer frames.
    if (last) slow += (Math.min(at - last, 100) - (slow || 16)) * 0.05;
    last = at;
    if (slow > 24 && coarse > 0.5) { coarse *= 0.75; slow = 0; measure(); }

    g!.setTransform(q, 0, 0, q, 0, 0); g!.clearRect(0, 0, w, h);
    let busy = false;
    prints = prints.filter((p) => now < p.t + p.d);
    for (const p of prints) { busy = true; stamp(g!, around(p.c, p.x, p.y, p.s), Math.max(0, (now - p.t) / p.d), (t) => brush(t, p.c, p.x, p.y, p.s, p.r, colour.wet)); }
    trails = trails.filter((s) => now - s.end < TRAIL);
    for (const s of trails) {
      busy = true;
      stamp(g!, s.box, Math.max(0, (now - s.end - 2000) / (TRAIL - 2000)), (t) => {
        t.strokeStyle = colour.wet; t.lineCap = "round";
        for (let i = 1; i < s.pts.length; i++) { t.lineWidth = s.pts[i][2]; t.beginPath(); t.moveTo(s.pts[i - 1][0], s.pts[i - 1][1]); t.lineTo(s.pts[i][0], s.pts[i][1]); t.stroke(); }
      });
    }

    const moving: Parameters<typeof brush>[] = [], home: [Char, number][] = [];
    for (const c of chars) {
      if (now < c.t2) {
        busy = true;
        if (now >= c.t0) moving.push([g!, c, c.x0, c.y0, c.s0, c.r0, colour.deep, now < c.t1 ? ((now - c.t0) / (c.t1 - c.t0)) * (c.len + LIFT * c.runs.length + SPREAD) : Infinity]);
        continue;
      }
      if (!c.left) { c.left = true; prints.push({ c, x: c.x0, y: c.y0, s: c.s0, r: c.r0, t: now, d: R(2200, 6400) }); }
      const t = (now - c.t2) / c.fly;
      if (t < 1) {
        busy = true;
        const e = eases[c.ease](t), m = 1 - e, mx = (c.x0 + c.X) / 2 + c.bend[0], my = (c.y0 + c.Y) / 2 + c.bend[1];
        const up = 1 + c.lift * Math.sin(Math.PI * Math.min(1, t * 1.15)) * (1 - t); // some come towards you first, then drop
        moving.push([g!, c, m * m * c.x0 + 2 * m * e * mx + e * e * c.X, m * m * c.y0 + 2 * m * e * my + e * e * c.Y, Math.max(c.S * 0.3, c.s0 + (c.S - c.s0) * e) * up, (c.r0 + c.spin) * m, colour.deep]);
        continue;
      }
      c.home ||= now;
      const level = Math.max(-1, Math.min(SHEETS, Math.floor(((now - c.home - c.dry) / c.dries) * SHEETS)));
      if (level < SHEETS) busy = true;
      home.push([c, level]);
    }
    // Characters at rest are drawn once, and again only when one of them has dried a little more.
    const key = home.map(([c, l]) => `${c.i}:${l}`).join();
    if (key !== restKey) {
      restKey = key;
      rest!.setTransform(q, 0, 0, q, 0, 0); rest!.clearRect(0, 0, w, h);
      // Once dry it is the finished shape itself, from the page, and the canvas is done with it.
      const dried = new Set(home.filter(([, l]) => l === SHEETS).map(([c]) => c.i));
      [...ink.children].forEach((el, i) => { (el as SVGElement).style.visibility = dried.has(i) ? "visible" : "hidden"; });
      for (const [c, l] of home) {
        if (l === SHEETS) continue;
        const box = around(c, c.X, c.Y, c.S), draw = (ink: string) => (t: Pen) => brush(t, c, c.X, c.Y, c.S, 0, ink);
        if (l >= 0) stamp(rest!, box, 0, draw(colour.damp));
        stamp(rest!, box, l < 0 ? 0 : (l + 0.5) / SHEETS, draw(colour.deep), true);
      }
    }
    g!.save(); g!.setTransform(1, 0, 0, 1, 0, 0); g!.drawImage(rest!.canvas, 0, 0); g!.restore();
    for (const m of moving) brush(...m);

    // The leaf lands as the seal.
    const t = Math.min(1, (now - fall.t) / fall.d);
    if (t < 1) busy = true;
    if (t >= 0) {
      const m = (1 - t) ** 1.6, a = Math.sin(t * Math.PI * 2 * fall.n) * (1 - t), px = 1 / (unit * 0.163); // the seal is drawn at .163 in motto.html
      seal.style.opacity = "1";
      seal.style.transform = `translate(${(fall.x * m + a * fall.sway) * px}px, ${fall.y * m * px}px) rotate(${fall.spin * m + a * 0.5}rad) scale(${1 + (fall.s - 1) * m})`;
    }
    if (busy) run(); else { last = 0; again = setTimeout(write, R(REST[0], REST[1])); }
  }

  // ---- Hands
  const point = (e: PointerEvent | MouseEvent) => { const r = canvas.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  const onStone = (e: Event) => !(e.target as Element).closest("a, button");
  // Touch a character and it goes off to be written again somewhere else.
  function poke(e: MouseEvent) {
    const [x, y] = point(e), c = chars.find((c) => c.home && Math.hypot(c.X - x, c.Y - y) < c.R * c.S * 0.8);
    if (!c || !onStone(e)) return;
    const now = time();
    prints.push({ c, x: c.X, y: c.Y, s: c.S, r: 0, t: now, d: 2600 });
    scatter(c, R(1.5, 6), []);
    c.t0 = now + 80; c.t1 = c.t0 + 300 + c.len * R(0.12, 0.2); c.t2 = c.t1 + R(100, 500);
    run();
  }
  function paint(e: PointerEvent) {
    if (!onStone(e)) { trail = undefined; return; }
    const now = time(), [x, y] = point(e), heavy = e.pointerType !== "mouse" || e.buttons > 0;
    if (!trail || now - trail.end > 180) { trails.push(trail = { pts: [[x, y, 10]], end: now, box: [x, y, x, y] }); return; }
    const [px, py, pw] = trail.pts.at(-1)!, speed = Math.hypot(x - px, y - py) / Math.max(1, now - trail.end);
    const wide = Math.max(heavy ? 12 : 5, (heavy ? 34 : 18) - speed * 7), b = trail.box; // a quick hand leaves less water
    trail.pts.push([x, y, pw + (wide - pw) * 0.35]); trail.end = now;
    trail.box = [Math.min(b[0], x - 20), Math.min(b[1], y - 20), Math.max(b[2], x + 20), Math.max(b[3], y + 20)];
    if (trail.pts.length > 60) trails.push(trail = { pts: [trail.pts.at(-1)!], end: now, box: [x - 20, y - 20, x + 20, y + 20] }); // short pieces dry one after another
    run();
  }
  hero.addEventListener("pointermove", paint);
  for (const type of ["pointerup", "pointerleave", "pointercancel"] as const) hero.addEventListener(type, () => { trail = undefined; });
  hero.addEventListener("click", poke); // a click, so that scrolling with a thumb on a character leaves it alone

  // ---- Start
  for (const el of hero.querySelectorAll<HTMLElement>("[hidden]")) el.hidden = false; // before measuring: writing keeps clear of them
  dye(); measure();
  new ResizeObserver(() => { const r = hero.getBoundingClientRect(); if (r.width !== w || r.height !== h) { measure(); run(); } }).observe(hero);
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; wake(); }).observe(hero);
  document.addEventListener("visibilitychange", wake);
  const retint = () => { dye(); run(); };
  new MutationObserver(retint).observe(document.documentElement, { attributeFilter: ["data-theme"] });
  matchMedia("(prefers-color-scheme: dark)").addEventListener("change", retint);
  seal.style.transition = "opacity .4s"; // the old leaf fades before a new one falls
  ink.style.fill = "var(--damp)"; // the first frame hides it
  write();
}
