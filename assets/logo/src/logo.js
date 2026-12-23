// The logo itself: its shape, and the SVG drawn from it.
import { PI, cos, cut, neg, sin } from "./math.js";
import { MODES, THEMES } from "./theme.js";

export const SHAPE = {
  scale: 0.86, width: 21, tilt: 32, tip: 212, belly: [182, 96],
  vein: [[52, -40], [86, -120]], gap: [0.58, 0.86],
};

export const CURVES = (() => {
  const { tip, belly: [bx, by], vein, gap } = SHAPE;
  const up = [[0, 0], ...vein, [0, -tip]], right = [[0, -tip], [bx, -by], [bx, by], [0, tip]];
  const q = cut(right, 0, 0.5);                       // upper right quarter, top to middle
  const low = cut(right, 0.5, 1);
  return { up, down: neg(up), right, left: right.map(([x, y]) => [-x, y]),
    rimA: cut(q, 0, gap[0]), rimB: [cut(q, gap[1], 1), low], piece: cut(q, gap[0], gap[1]) };
})();

const PARTS = (() => { // path data in final coordinates
  const { scale, tilt } = SHAPE, a = (tilt * PI) / 180, C = cos(a) * scale, S = sin(a) * scale;
  const pt = ([x, y]) => [x * C - y * S, x * S + y * C].map((v) => +v.toFixed(1) || 0).join(" ");
  const d = (...cs) => "M" + pt(cs[0][0]) + cs.map((k) => "C" + k.slice(1).map(pt).join(" ")).join("");
  const rev = (k) => [...k].reverse();
  return { half: d(CURVES.left, rev(CURVES.down), CURVES.up) + "Z", lines: d(CURVES.rimA) + d(...CURVES.rimB) + d(rev(CURVES.down), CURVES.up) };
})();

// theme: "shuangye", "muqiu", or "auto" for one file that follows the viewer's light or dark setting.
export function svg(theme = "shuangye", { background = true } = {}) {
  const auto = theme === "auto", c = THEMES[auto ? MODES.light : theme], dark = THEMES[MODES.dark];
  const paint = (name, kind) => (auto ? `class="${name}"` : `${kind}="${c[name]}"`);
  const rules = (k) => `.bg{fill:${k.bg}}.line{stroke:${k.line}}.leaf{fill:${k.leaf};stroke:${k.leaf}}`;
  const style = auto ? `<style>${rules(c)}@media(prefers-color-scheme:dark){${rules(dark)}}</style>` : "";
  const bg = background ? `<rect x="-240" y="-240" width="480" height="480" ${paint("bg", "fill")}/>` : "";
  const leaf = auto ? `class="leaf"` : `fill="${c.leaf}" stroke="${c.leaf}"`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-240 -240 480 480" role="img" aria-label="hongye logo"><title>hongye</title>${style}${bg}<g fill="none" stroke-width="${+(SHAPE.width * SHAPE.scale).toFixed(2)}" stroke-linecap="round" stroke-linejoin="round"><path d="${PARTS.half}" ${leaf}/><path d="${PARTS.lines}" ${paint("line", "stroke")}/></g></svg>`;
}
