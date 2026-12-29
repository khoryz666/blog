// /moderate/: newest comments first, the ones waiting for approval on top. The key stays in this browser.
interface Item { id: number; page: string; name: string; text: string; time: number; author: boolean; waiting: boolean }
const form = document.querySelector<HTMLFormElement>("#key-form")!;
const input = document.querySelector<HTMLInputElement>("#key")!;
const status = document.getElementById("status")!;
const list = document.getElementById("moderate-list")!;
const call = (query: string, method = "GET") => fetch(`/api/comments?${query}`, { method, headers: { Authorization: `Bearer ${localStorage.getItem("comments-key")}` } });

async function load() {
  const r = await call("all").catch(() => null);
  if (!r?.ok) {
    if (r?.status === 401) localStorage.removeItem("comments-key");
    status.textContent = r?.status === 401 ? "That key is not right." : r?.status === 503 ? "No key is set up yet. See the README." : "Could not reach the server. Try again.";
    form.hidden = false; list.replaceChildren();
    return;
  }
  form.hidden = true;
  const items: Item[] = (await r.json()).comments, waiting = items.filter((c) => c.waiting).length;
  status.textContent = waiting ? `${waiting} waiting for you.` : items.length ? "Nothing is waiting for you." : "No comments yet.";
  list.replaceChildren(...items.map((c) => {
    const el = document.createElement("article"); el.className = "comment";
    const body = document.createElement("div"); body.className = "comment-body";
    const top = document.createElement("p"); top.className = "comment-top";
    const name = document.createElement("strong"); name.textContent = c.name || "Guest";
    const where = document.createElement("a"); where.href = `${c.page}#comments`; where.textContent = c.page;
    const when = document.createElement("time"); when.textContent = new Date(c.time).toLocaleString();
    top.append(name, where, when);
    const text = document.createElement("p"); text.className = "comment-text"; text.textContent = c.text;
    const actions = document.createElement("p"); actions.className = "comment-actions";
    const act = (label: string, method: string) => { const b = document.createElement("button"); b.type = "button"; b.textContent = label;
      b.onclick = async () => { if (method === "DELETE" && !confirm("Delete this comment and its replies?")) return; b.disabled = true; await call(`id=${c.id}`, method); load(); }; actions.append(b); };
    if (c.waiting) act("Approve", "PATCH");
    act("Delete", "DELETE");
    body.append(top, text, actions); el.append(body);
    return el;
  }));
}
form.addEventListener("submit", (e) => { e.preventDefault(); localStorage.setItem("comments-key", input.value.trim()); load(); });
if (localStorage.getItem("comments-key")) load();
