// Comments on a page. Nothing is fetched until they scroll into view. Everything a visitor wrote is
// put in the page as text, never as HTML.
interface Comment { id: number; parent: number | null; name: string; text: string; time: number; author: boolean; signed: boolean; waiting: boolean }

const area = document.querySelector<HTMLElement>("#comments")!;
const page = area.dataset.page!;
const form = area.querySelector<HTMLFormElement>(".comment-form")!;
const list = area.querySelector<HTMLElement>(".comment-list")!;
const title = area.querySelector("h2")!;
const saved = { get: (k: string) => { try { return localStorage.getItem(k) || ""; } catch { return ""; } }, set: (k: string, v: string) => { try { localStorage.setItem(k, v); } catch {} } };
let all: Comment[] = [];
let google = "";     // the client ID, when Google sign-in is set up
let credential = ""; // proof of the Google sign-in, kept only while this page is open

// Set on /moderate/: comments written with it are marked as the author's.
const key = saved.get("comments-key");
const headers = (): HeadersInit => ({ "Content-Type": "application/json", ...(key && { Authorization: `Bearer ${key}` }) });

const ago = (time: number) => {
  const units: [Intl.RelativeTimeFormatUnit, number][] = [["year", 31536e3], ["month", 2592e3], ["day", 86400], ["hour", 3600], ["minute", 60]];
  const s = (Date.now() - time) / 1000, [unit, size] = units.find(([, n]) => s >= n) ?? ["minute", 60];
  return s < 60 ? "just now" : new Intl.RelativeTimeFormat("en", { numeric: "auto" }).format(-Math.floor(s / size), unit);
};
// The same name always gets the same leaf: from yellow through orange to green.
const hue = (name: string) => 35 + ([...name].reduce((n, c) => (n * 31 + c.codePointAt(0)!) >>> 0, 7) % 105);

function show(c: Comment) {
  const el = (document.getElementById("comment") as HTMLTemplateElement).content.firstElementChild!.cloneNode(true) as HTMLElement;
  const top = el.querySelector(".comment-top")!, time = el.querySelector("time")!, actions = el.querySelector(".comment-actions")!;
  const note = (text: string, cls = "note") => { const s = document.createElement("span"); s.className = cls; s.textContent = text; time.before(s); };
  const act = (text: string, run: () => void) => { const b = document.createElement("button"); b.type = "button"; b.textContent = text; b.onclick = run; actions.append(b); };
  el.classList.toggle("reply", c.parent !== null);
  top.querySelector("strong")!.textContent = c.name || "Guest";
  el.querySelector(".comment-text")!.textContent = c.text;
  time.dateTime = new Date(c.time).toISOString(); time.textContent = ago(c.time);
  if (c.author) { note("Author", "author"); el.querySelector(".comment-mark")!.replaceChildren((document.getElementById("author-mark") as HTMLTemplateElement).content.cloneNode(true)); }
  else el.style.setProperty("--hue", String(hue(c.name)));
  if (c.signed) note("Signed in with Google");
  if (c.waiting) note("Waiting for approval");
  else act("Reply", () => reply(el, c));
  if (key) act("Delete", async () => {
    if (!confirm("Delete this comment and its replies?")) return;
    const r = await fetch(`/api/comments?id=${c.id}`, { method: "DELETE", headers: headers() });
    if (r.ok) { all = all.filter((x) => x.id !== c.id && x.parent !== c.id); draw(); }
  });
  return el;
}
function draw() {
  title.textContent = all.length === 1 ? "1 comment" : all.length ? `${all.length} comments` : "Comments";
  list.replaceChildren(...all.filter((c) => c.parent === null).flatMap((c) => [c, ...all.filter((r) => r.parent === c.id)]).map(show));
}

function reply(under: HTMLElement, to: Comment) {
  if (under.querySelector("form")) return under.querySelector("textarea")!.focus();
  const copy = form.cloneNode(true) as HTMLFormElement, n = `-${to.id}`;
  for (const e of copy.querySelectorAll("[id]")) e.id += n;
  for (const e of copy.querySelectorAll("label")) if (e.htmlFor) e.htmlFor += n;
  copy.querySelector("label")!.textContent = `Reply to ${to.name || "Guest"}`;
  copy.querySelector(".hint")!.remove();
  copy.querySelector("textarea")!.value = "";
  copy.querySelector(".status")!.textContent = "";
  copy.querySelector("button[type=submit]")!.textContent = "Post reply";
  listen(copy, to.parent ?? to.id); // replies sit one level deep
  under.querySelector(".comment-body")!.append(copy);
  copy.querySelector("textarea")!.focus();
}

function listen(f: HTMLFormElement, parent: number | null) {
  const field = (n: string) => f.elements.namedItem(n) as HTMLInputElement;
  const status = f.querySelector(".status")!, button = f.querySelector<HTMLButtonElement>("button[type=submit]")!;
  f.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (button.disabled) return;
    button.disabled = true; status.textContent = "";
    try {
      const r = await fetch("/api/comments", { method: "POST", headers: headers(),
        body: JSON.stringify({ page, parent, name: field("name").value, text: field("text").value, website: field("website").value, credential }) });
      const answer = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(answer.error);
      if (!credential) saved.set("comments-name", field("name").value.trim());
      all.push(answer.comment);
      field("text").value = "";
      draw(); // also takes a reply form away
      if (answer.comment.waiting) form.querySelector(".status")!.textContent = "Thank you. Comments with links appear after I have checked them.";
    } catch (error) {
      status.textContent = (error as Error).message || "Your comment was not sent. Check your connection and try again.";
    } finally { button.disabled = false; }
  });
}

// Google's script is loaded only when someone asks for it.
function offerGoogle() {
  const offer = form.querySelector<HTMLElement>("[data-google]")!, link = offer.querySelector("button")!;
  offer.hidden = false;
  link.addEventListener("click", () => {
    const s = document.createElement("script");
    s.src = "https://accounts.google.com/gsi/client";
    s.onerror = () => { form.querySelector(".status")!.textContent = "Google did not load. You can still post without signing in."; };
    s.onload = () => {
      const id = (window as any).google.accounts.id, place = document.createElement("div");
      id.initialize({ client_id: google, callback: (answer: { credential: string }) => {
        credential = answer.credential;
        const bytes = Uint8Array.from(atob(credential.split(".")[1].replace(/-/g, "+").replace(/_/g, "/")), (c) => c.charCodeAt(0));
        const name = form.elements.namedItem("name") as HTMLInputElement;
        name.value = JSON.parse(new TextDecoder().decode(bytes)).name; name.readOnly = true;
        form.querySelector(".hint")!.textContent = "Signed in with Google.";
      } });
      form.querySelector(".hint")!.replaceChildren(place);
      id.renderButton(place, { size: "large", shape: "rectangular" });
    };
    document.head.append(s);
  }, { once: true });
}

async function start() {
  try {
    const r = await fetch(`/api/comments?page=${encodeURIComponent(page)}`, { headers: headers() });
    if (!r.ok) throw 0;
    const answer = await r.json();
    all = answer.comments; google = answer.google;
    draw();
    if (google) offerGoogle();
  } catch { list.textContent = "Comments could not be loaded. Refresh the page to try again."; }
}
(form.elements.namedItem("name") as HTMLInputElement).value = saved.get("comments-name");
listen(form, null);
new IntersectionObserver((e, eye) => { if (e.some((x) => x.isIntersecting)) { eye.disconnect(); start(); } }, { rootMargin: "400px" }).observe(area);
