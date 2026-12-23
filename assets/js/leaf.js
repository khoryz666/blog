// The living logo on the home page. A separate file, so no page waits for it: js/site.ts imports it when the browser is idle.
//
// First visit: a leaf falls once, in the hero, and becomes the logo. After that: the logo stays still
// and wakes for a few seconds once per visit to the page, and whenever someone points at it.
import { mount } from "../logo/src/mount.js";
import { MARK } from "../logo/src/motion.js";

// The logo package wakes a mark every 14 seconds. On a page people read, once is enough: a day between wakes.
MARK.rest = 86400;

const SLOW = 0.12; // seconds per frame, on average. Slower than this and the device is struggling.

export function start(hero, { scene }) {
  const plain = hero.firstElementChild;
  const live = () => {
    const box = document.createElement("div");
    box.className = "hero-live";
    hero.append(box);
    mount(box, { mode: "mark" });
    plain.style.visibility = "hidden";
  };
  if (!scene) return live();

  const box = document.createElement("div");
  box.className = "hero-scene";
  hero.append(box);
  plain.style.visibility = "hidden";
  let frames = 0, from = 0, over = false;
  const finish = () => {
    if (over) return;
    over = true;
    eye.disconnect();
    plain.style.visibility = "";
    leaf.destroy();
    box.remove();
    live();
  };
  // Out of the way at once: when it is scrolled past, clicked, or too heavy for the device.
  const eye = new IntersectionObserver(([e]) => { if (!e.isIntersecting) finish(); });
  const leaf = mount(box, {
    mode: "scene",
    onframe: (t) => {
      // The first frames also prepare the drawing, so they do not count.
      if (++frames === 4) from = t;
      if (frames >= 7 && (t - from) / (frames - 4) > SLOW) queueMicrotask(finish);
    },
    onend: () => queueMicrotask(finish),
  });
  eye.observe(hero);
  box.addEventListener("click", finish);
}
