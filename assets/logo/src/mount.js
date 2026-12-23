// Puts the logo in a page: as a full scene, or as a small mark that now and then comes to life.
import { max, min } from "./math.js";
import { THEMES, watchTheme } from "./theme.js";
import { svg } from "./logo.js";
import { MARK, SCENE } from "./motion.js";
import { renderer } from "./renderer.js";

const REACH = 1.7; // a mark is drawn wider than its box, so the piece that leaves is not cut off
const FILL = "display:block;width:100%;height:100%";
const quiet = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
const visible = (el, yes) => { el.style.visibility = yes ? "visible" : "hidden"; };
const safely = (make) => { try { return make(); } catch (e) { console.error(e); return null; } };
const place = (el, html) => { el.innerHTML = html; return el.firstElementChild; };
const drawLogo = (box, theme) => { box.innerHTML = svg(theme, { background: false }); box.firstChild.style.cssText = FILL; };

// theme: "auto" follows light and dark mode. mode: "auto" picks by size.
export function mount(el, { theme = "auto", mode = "auto", ...events } = {}) {
  const big = mode === "auto" ? min(el.clientWidth, el.clientHeight) >= 320 : mode === "scene";
  return (big ? scene : mark)(el, theme, events);
}

function scene(el, choice, { onframe, onend, ontheme }) {
  const box = place(el, `<div style="position:relative;width:100%;height:100%;overflow:hidden"><canvas style="position:absolute;inset:0;width:100%;height:100%"></canvas><div style="position:absolute;inset:0"></div></div>`);
  const [canvas, logo] = box.children, draw = quiet() ? null : safely(() => renderer(canvas, { mode: "scene" }));
  let theme, now = draw ? 0 : SCENE.end, start = 0, id = 0;

  const show = (t) => {
    now = t; const done = !draw || t >= SCENE.end;
    visible(logo, done); visible(canvas, !done);
    const { clientWidth: w, clientHeight: h } = canvas;
    if (!done && w && h) {
      const k = min(devicePixelRatio || 1, 2, 1920 / max(w, h)), W = Math.round(w * k), H = Math.round(h * k);
      if (canvas.width !== W || canvas.height !== H) { canvas.width = W; canvas.height = H; }
      draw(t, theme);
    }
    onframe?.(t);
  };
  const tick = (at) => { start ||= at; show(min((at - start) / 1000, SCENE.end)); if (now < SCENE.end) id = requestAnimationFrame(tick); else onend?.(); };
  const seek = (t) => { cancelAnimationFrame(id); show(min(SCENE.end, max(0, t))); };
  const play = () => { cancelAnimationFrame(id); start = 0; if (draw) id = requestAnimationFrame(tick); else show(SCENE.end); };

  // A new theme keeps its place in the story: only the light changes.
  const unwatch = watchTheme(choice, el, (next) => { theme = next; box.style.background = THEMES[theme].bg; drawLogo(logo, theme); show(now); ontheme?.(theme); });
  const size = new ResizeObserver(() => now < SCENE.end && show(now)); size.observe(canvas);
  play();
  return { mode: "scene", play, seek, skip: () => seek(SCENE.end), get theme() { return theme; },
    destroy() { cancelAnimationFrame(id); unwatch(); size.disconnect(); canvas.getContext("webgl2")?.getExtension("WEBGL_lose_context")?.loseContext(); el.replaceChildren(); } };
}

function mark(el, choice, { ontheme }) {
  const off = ((REACH - 1) / 2) * 100;
  const box = place(el, `<div style="position:relative;width:100%;height:100%"><div style="${FILL}"></div><canvas style="position:absolute;left:-${off}%;top:-${off}%;width:${REACH * 100}%;height:${REACH * 100}%;pointer-events:none;visibility:hidden"></canvas></div>`);
  const [logo, canvas] = box.children, pen = canvas.getContext("2d");
  const me = {
    theme: null, seen: false,
    size: () => Math.round(max(canvas.clientWidth, 1) * min(devicePixelRatio || 1, 2)),
    show(picture) {
      if (picture) { const n = me.size(); if (canvas.width !== n) canvas.width = canvas.height = n; pen.clearRect(0, 0, n, n); pen.drawImage(picture, 0, 0, n, n); }
      visible(canvas, !!picture); visible(logo, !picture);
    },
  };
  const unwatch = watchTheme(choice, el, (next) => { me.theme = next; drawLogo(logo, next); ontheme?.(next); });
  const eye = new IntersectionObserver((e) => { me.seen = e.at(-1).isIntersecting; }); eye.observe(el);
  troupe.add(me); el.addEventListener("pointerenter", troupe.wake);
  return { mode: "mark", play: troupe.wake, seek: troupe.seek, get theme() { return me.theme; },
    destroy() { unwatch(); eye.disconnect(); troupe.drop(me); el.removeEventListener("pointerenter", troupe.wake); el.replaceChildren(); } };
}

// All marks on a page share one clock and one WebGL canvas, so they move together.
// Each theme in view is drawn once per frame and copied to its marks.
const troupe = (() => {
  const all = new Set(); let canvas, draw, start = 0, id = 0, timer = 0;
  const show = (t) => {
    const awake = draw && t > 0 && t < MARK.end, groups = {};
    for (const m of all) if (awake && m.seen) (groups[m.theme] ||= []).push(m); else m.show(null);
    const n = min(900, max(1, ...Object.values(groups).flat().map((m) => m.size()))), side = n < 260 ? n * 2 : n; // small ones are drawn double size, for clean edges
    if (awake && canvas.width !== side) canvas.width = canvas.height = side;
    for (const theme in groups) { draw(t, theme); groups[theme].forEach((m) => m.show(canvas)); }
  };
  const tick = (at) => { start ||= at; const t = (at - start) / 1000; show(t); if (t < MARK.end) id = requestAnimationFrame(tick); else { id = 0; plan(MARK.rest); } };
  const plan = (seconds) => { clearTimeout(timer); timer = setTimeout(wake, seconds * 1000); };
  const prepare = () => {
    if (canvas) return;
    canvas = Object.assign(document.createElement("canvas"), { width: 8, height: 8 });
    draw = safely(() => renderer(canvas, { mode: "mark", zoom: REACH }));
  };
  const wake = () => {
    if (id || !all.size || quiet()) return;
    if (document.hidden || ![...all].some((m) => m.seen)) return plan(2);
    prepare(); if (!draw) return;
    clearTimeout(timer); start = 0; id = requestAnimationFrame(tick);
  };
  const seek = (t) => { prepare(); cancelAnimationFrame(id); id = 0; clearTimeout(timer); show(t); };
  return { wake, seek, add(m) { all.add(m); if (all.size === 1) plan(1.5); }, drop(m) { all.delete(m); if (!all.size) { clearTimeout(timer); cancelAnimationFrame(id); id = 0; } } };
})();
