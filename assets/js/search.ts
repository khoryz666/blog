// Search on the posts page. It looks for every word typed, anywhere in a post. That works for Chinese too,
// which has no spaces to split on. The index is fetched when someone starts to search.
const box = document.querySelector<HTMLInputElement>("#search")!;
const rows = [...document.querySelectorAll<HTMLElement>("[data-post]")];
const years = [...document.querySelectorAll<HTMLElement>(".year")];
const none = document.getElementById("no-results")!;
let index: Promise<Map<string, string>> | undefined;
const load = () => (index ??= fetch("/search.json").then((r) => r.json())
  .then((all: { id: string; text: string }[]) => new Map(all.map((p) => [p.id, p.text]))));

async function find() {
  const words = box.value.toLowerCase().split(/\s+/).filter(Boolean);
  const texts = words.length ? await load().catch(() => undefined) : undefined;
  let found = 0;
  for (const row of rows) {
    const text = texts?.get(row.dataset.post!) ?? row.textContent!.toLowerCase(); // without the index, search what is on the page
    row.hidden = !words.every((w) => text.includes(w));
    if (!row.hidden) found++;
  }
  for (const y of years) y.hidden = !y.querySelector("[data-post]:not([hidden])");
  none.hidden = found > 0;
}
box.addEventListener("focus", () => void load().catch(() => (index = undefined)), { once: true });
box.addEventListener("input", find);
const focus = () => { if (location.hash === "#search") box.focus(); };
addEventListener("hashchange", focus);
focus();
