// Draws one moment. The theme is an argument of each frame, so it can change at any time.
import { PI, abs, at, clamp, exp, mix, rgb, sin, soft } from "./math.js";
import { THEMES } from "./theme.js";
import { MAP, leafMaps } from "./leaf-map.js";
import { branch, closeLeaves, farLeaves, leaver, pose, twigY } from "./motion.js";
import { BLUR, COPY, GRAIN, LEAF_F, LEAF_V, QUAD, TWIG_F, TWIG_V, WOOD } from "./shaders.js";
import { toolkit, tube } from "./gl.js";

const PAINT = Object.fromEntries(Object.entries(THEMES).map(([k, c]) => {
  const page = rgb(c.bg);
  return [k, { dusk: c.dusk, page, line: rgb(c.line), leaf: rgb(c.leaf), tone: c.dusk ? 0.95 : 0.92, ink: page.map((v, i) => v * [0.40, 0.27, 0.22][i]), shadow: c.dusk ? 0.5 : 0.32 }];
}));

function leafGrid(columns = 34, rows = 60) { // flat; the vertex shader bends it
  const x = (i) => -152 + (304 * i) / columns, y = (j) => -228 + (456 * j) / rows, out = [];
  for (let j = 0; j < rows; j++) for (let i = 0; i < columns; i++)
    for (const [a, b] of [[0, 0], [1, 0], [0, 1], [1, 0], [1, 1], [0, 1]]) out.push(x(i + a), y(j + b));
  return out;
}
const twigMesh = () => [
  ...tube(Array.from({ length: 160 }, (_, i) => { const x = -900 + i * 11.4; return [x, twigY(x), 0]; }), (u) => mix(7.6, 3.6, u) + 1.5 * exp(-90 * (((u * 13) % 1) - 0.5) ** 2) + 0.5 * sin(u * 70), 0),
  ...tube(Array.from({ length: 40 }, (_, i) => { const x = 60 + i * 9; return [x, twigY(60) - 0.52 * (x - 60) - 6 * sin(i * 0.3), -18]; }), (u) => mix(4.6, 1.8, u), 0),
];
const stemMesh = ([a, b]) => tube(Array.from({ length: 9 }, (_, i) => {
  const u = i / 8; return [mix(a[0], b[0], u) + 5 * sin(PI * u), mix(a[1], b[1], u * u * 0.4 + u * 0.6), mix(a[2], b[2], u)];
}), (u) => mix(3.0, 1.5, soft(u)), 1);

// mode: "scene" or "mark". zoom: how much room to leave around the logo.
// Returns draw(t, theme), or null without WebGL2.
export function renderer(canvas, { mode = "scene", zoom = 1 } = {}) {
  const kit = toolkit(canvas);
  if (!kit) return null;
  const { gl, program, texture, picture, mesh, fullscreen } = kit, whole = mode === "scene";
  leafMaps().forEach((m, unit) => texture(unit, MAP, MAP, gl.RGBA16F, gl.FLOAT, m));

  const paintLeaf = program(LEAF_V, LEAF_F), blur = program(QUAD, BLUR), sheet = mesh([2], leafGrid()), soft1 = picture(2, 460);
  const wood = whole && { paint: program(QUAD, WOOD), copy: program(QUAD, COPY), grain: program(QUAD, GRAIN), bark: program(TWIG_V, TWIG_F), twig: mesh([3, 3, 2], twigMesh()), stems: mesh([3, 3, 2]), picture: picture(3, 640) };
  let W = 0, H = 0, view, c, now; // set for each frame

  const screen = () => { gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, W, H); };
  const leaf = (l, more) => {
    paintLeaf({ view, time: now, dusk: c.dusk, ma: 0, mb: 1, cLine: c.line, cLeaf: c.leaf, tone: c.tone, shade: 0, still: 0, open: 1, far: 0, glow: 0, frost: 0,
      turn: l.m, pos: l.pos, size: l.size, bend: l.bend, seed: l.seed || 1.7, ...more });
    sheet();
  };
  // Draw something small, then lay it down out of focus. ink: a shadow colour, or null to keep its own.
  const outOfFocus = (radius, strength, ink, draw) => {
    soft1.open(); gl.disable(gl.DEPTH_TEST); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); draw();
    screen(); blur({ s: soft1.unit, rad: [(radius / view[0]) * 0.5, (radius / view[1]) * 0.5], ink: ink ? [...ink, strength] : [0, 0, 0, -strength] }); fullscreen();
  };

  const drawWood = (p, clear) => {
    if (p.mist >= 1) { gl.clearColor(...c.page, 1); gl.clear(gl.COLOR_BUFFER_BIT); return; }
    wood.picture.open(); wood.paint({ view, time: now, drop: p.drop, dusk: c.dusk, mist: p.mist, page: c.page }); fullscreen();
    screen(); wood.copy({ s: wood.picture.unit }); fullscreen();
    if (clear > 0) outOfFocus(26, clear, null, () => farLeaves(now, p).filter((l) => abs(l.pos[1]) < view[1] + 160).forEach((l) => leaf(l, { far: 1, glow: 1, frost: p.frost * (1 - c.dusk) * 0.5 })));
  };
  const drawShadow = (p) => { // only once there is a page to fall on
    const ground = whole ? soft(at(p.mist, [0.55, 1])) : 0.7, fade = 1 - soft(at(p.still, [0.35, 1]));
    if (ground * fade > 0) outOfFocus(6 + 26 * (whole ? clamp(p.main.pos[2] / 120) : 0.25 * p.alive), c.shadow * ground * fade, c.ink, () => leaf(p.main, { shade: 1, still: p.still, open: p.open }));
  };
  const drawBranch = (p) => {
    const { shift, leaves, stems } = branch(now, p), frost = p.frost * (1 - c.dusk);
    const hang = (behind) => leaves.forEach((l) => l.behind === behind && leaf(l, { glow: 1, frost }));
    gl.enable(gl.DEPTH_TEST);
    hang(true);
    wood.bark({ view, pos: shift, size: 1, dusk: c.dusk, frost, tone: c.tone }); wood.stems(stems.flatMap(stemMesh)); wood.twig();
    hang(false);
  };
  const drawLeaver = (p) => { // the one that leaves
    const l = leaver(p.leave, p.main);
    gl.clear(gl.DEPTH_BUFFER_BIT);
    outOfFocus(5 + 26 * p.leave, 0.32 * (1 - p.leave), c.ink, () => leaf(l, { shade: 1 }));
    gl.enable(gl.DEPTH_TEST); leaf(l);
  };
  const drawLens = (p, clear) => { // leaves close to the camera, and grain
    const near = closeLeaves(now, p, view[0]);
    gl.disable(gl.DEPTH_TEST);
    if (near.some((l) => abs(l.pos[1]) < view[1] + 380)) outOfFocus(60, clear, null, () => near.forEach((l) => leaf(l, { far: 1, glow: 1 })));
    wood.grain({ time: now, amount: 0.055 * clear, view }); fullscreen();
  };

  return (t, theme) => {
    if (canvas.width !== W || canvas.height !== H) { W = canvas.width; H = canvas.height; soft1.fit(W, H); wood && wood.picture.fit(W, H); }
    now = t; c = PAINT[theme]; view = W > H ? [(240 * zoom * W) / H, 240 * zoom] : [240 * zoom, (240 * zoom * H) / W];
    const p = pose(t, mode, clamp(W / H - 1)), clear = whole ? soft(clamp(1 - p.mist * 1.35)) : 0;
    screen(); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.disable(gl.DEPTH_TEST);
    if (whole) drawWood(p, clear);
    drawShadow(p);
    if (clear > 0 && p.drop < 900) drawBranch(p);
    gl.enable(gl.DEPTH_TEST); gl.clear(gl.DEPTH_BUFFER_BIT);
    leaf(p.main, { still: p.still, open: p.open, frost: p.frost * (1 - c.dusk), glow: clear });
    if (p.leave > 0 && p.leave < 1) drawLeaver(p);
    if (clear > 0) drawLens(p, clear);
  };
}
