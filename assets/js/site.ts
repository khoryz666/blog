// Runs on every page. Each part looks for what it needs and does nothing when that is not there.
const $$ = <T extends Element = HTMLElement>(q: string, from: ParentNode = document) => [...from.querySelectorAll<T>(q)];
const root = document.documentElement;

// Light and dark. Without a choice the site follows the system.
const dark = () => (root.dataset.theme || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light")) === "dark";
for (const b of $$("[data-theme-toggle]")) b.addEventListener("click", () => {
  root.dataset.theme = dark() ? "light" : "dark";
  try { localStorage.theme = root.dataset.theme; } catch {}
});

// The phone menu covers the page, so a link within the page has to close it.
const menu = document.getElementById("phone-menu");
menu?.addEventListener("click", (e) => { if ((e.target as Element).closest("a")) menu.hidePopover(); });

// Copy buttons say what happened, in place.
async function copy(button: HTMLElement, text: string) {
  const label = button.textContent;
  try { await navigator.clipboard.writeText(text); button.textContent = "Copied"; } catch { button.textContent = "Press Ctrl+C"; }
  setTimeout(() => { button.textContent = label; }, 1600);
}
for (const b of $$("[data-copy]")) b.addEventListener("click", () => copy(b, b.dataset.copy!));
for (const pre of $$(".prose pre")) {
  const box = pre.closest(".highlight") ?? pre, b = document.createElement("button");
  b.type = "button"; b.textContent = "Copy";
  b.addEventListener("click", () => copy(b, pre.innerText));
  const frame = document.createElement("div"); frame.className = "code";
  box.replaceWith(frame); frame.append(box, b);
}

// Reading a post: the logo in the header draws itself, and the contents list follows along.
const text = document.querySelector<HTMLElement>("[data-reading]");
const logo = document.querySelector<SVGElement>(".logo-reading");
if (text && logo) {
  root.classList.add("reading");
  const links = $$<HTMLAnchorElement>(".toc a");
  const heads = links.map((a) => document.getElementById(decodeURIComponent(a.hash.slice(1))));
  let due = false;
  const update = () => {
    due = false;
    const r = text.getBoundingClientRect(), way = r.height - innerHeight * 0.6;
    logo.style.setProperty("--read", String(way > 0 ? Math.min(1, Math.max(0, -r.top / way)) : 1));
    let now = -1;
    heads.forEach((h, i) => { if (h && h.getBoundingClientRect().top < 140) now = i; });
    links.forEach((a, i) => (i === now ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current")));
  };
  const soon = () => { if (!due) { due = true; requestAnimationFrame(update); } };
  addEventListener("scroll", soon, { passive: true });
  addEventListener("resize", soon);
  update();
}

// Resume: the button and ?download both open the browser's own "Save as PDF".
const print = document.querySelector("[data-print]");
if (print) {
  print.addEventListener("click", (e) => { e.preventDefault(); window.print(); });
  if (new URLSearchParams(location.search).has("download")) {
    history.replaceState(null, "", location.pathname); // so a refresh does not print again
    document.fonts.ready.then(() => window.print());
  }
}

// The leaf. Fetched after everything else, and not at all for people who asked for less motion or less data.
const hero = document.querySelector<HTMLElement>("[data-leaf-hero]");
const saver = (navigator as { connection?: { saveData?: boolean } }).connection?.saveData;
if (hero && !saver && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const begin = async () => {
    let scene = false;
    try { scene = !localStorage.leaf && innerWidth > 900; localStorage.leaf = "seen"; } catch {} // once per person
    const { start } = await import(document.getElementById("site")!.dataset.leaf!);
    start(hero, { scene: scene && scrollY < 200 });
  };
  const idle = () => ("requestIdleCallback" in window ? requestIdleCallback(begin, { timeout: 2000 }) : setTimeout(begin, 200));
  document.readyState === "complete" ? idle() : addEventListener("load", idle);
}
