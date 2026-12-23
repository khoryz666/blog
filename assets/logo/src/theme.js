// The two versions of the logo, and which one belongs where.

export const THEMES = {
  // 霜叶: a frosted leaf in morning mist
  shuangye: { name: "霜叶", bg: "#F6ECDD", line: "#5A3226", leaf: "#B8432F", dusk: 0 },
  // 暮秋: a leaf lit from behind at dusk
  muqiu:    { name: "暮秋", bg: "#4A2620", line: "#F3DFC2", leaf: "#D65F3C", dusk: 1 },
};

// Light mode wears 霜叶, dark mode wears 暮秋.
export const MODES = { light: "shuangye", dark: "muqiu" };

// "auto" looks at the element. "light", "dark" and the theme names are taken as they are.
export function resolveTheme(choice, el) {
  if (choice === "auto") return MODES[modeAt(el)];
  const theme = MODES[choice] || choice;
  if (!THEMES[theme]) throw new Error(`hongye: unknown theme "${choice}"`);
  return theme;
}

// Is this spot light or dark? Walk outwards from the element. The first answer wins:
//   1. a marker on the element or an ancestor, such as data-theme="dark" or class="dark"
//   2. a solid background colour, judged by which logo line stands out more on it
// With neither, go by the page's color-scheme. A page that supports both follows the system,
// and a page that says nothing is white in every browser, so it counts as light.
// So a dark card on a light page gets the dark version, as it should.
const MARKERS = ["data-theme", "data-color-mode", "data-bs-theme", "data-color-scheme", "data-mode"];
export function modeAt(el) {
  for (let n = el; n; n = n.parentElement) {
    const said = MARKERS.map((a) => n.getAttribute(a)).find((v) => v === "light" || v === "dark");
    if (said) return said;
    if (n.classList.contains("dark")) return "dark";
    if (n.classList.contains("light")) return "light";
    const c = solid(getComputedStyle(n).backgroundColor);
    if (c) return contrast(c, hex(THEMES[MODES.dark].line)) > contrast(c, hex(THEMES[MODES.light].line)) ? "dark" : "light";
  }
  const scheme = getComputedStyle(el).colorScheme, light = /\blight\b/.test(scheme), dark = /\bdark\b/.test(scheme);
  return dark && (!light || matchMedia("(prefers-color-scheme: dark)").matches) ? "dark" : "light";
}

const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const luminance = (c) => { const [r, g, b] = c.map((v) => (v /= 255) <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
const contrast = (a, b) => { const [x, y] = [luminance(a), luminance(b)]; return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };

// Any CSS colour to [r, g, b], or null when it is mostly see-through. The canvas knows every colour format.
const known = new Map(); let pen;
function solid(colour) {
  if (!known.has(colour)) {
    pen ||= Object.assign(document.createElement("canvas"), { width: 1, height: 1 }).getContext("2d", { willReadFrequently: true });
    pen.clearRect(0, 0, 1, 1); pen.fillStyle = colour; pen.fillRect(0, 0, 1, 1);
    const [r, g, b, a] = pen.getImageData(0, 0, 1, 1).data; known.set(colour, a < 128 ? null : [r, g, b]);
  }
  return known.get(colour);
}

// Calls back with the theme now, and again whenever it changes. Returns a function that stops it.
export function watchTheme(choice, el, onchange) {
  let theme, due = 0;
  const check = () => { due = 0; const next = resolveTheme(choice, el); if (next !== theme) onchange((theme = next)); };
  check();
  if (choice !== "auto") return () => {};
  const soon = () => { due ||= requestAnimationFrame(check); };
  const eye = new MutationObserver(soon), system = matchMedia("(prefers-color-scheme: dark)");
  for (let n = el; n; n = n.parentElement) eye.observe(n, { attributes: true, attributeFilter: ["class", "style", ...MARKERS] });
  system.addEventListener("change", soon);
  document.addEventListener("transitionend", soon); // a background that fades is only right once it has arrived
  return () => { cancelAnimationFrame(due); eye.disconnect(); system.removeEventListener("change", soon); document.removeEventListener("transitionend", soon); };
}
