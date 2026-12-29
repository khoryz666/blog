// The Obsidian buttons, against a small stand-in for Obsidian.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const read = (p: string) => readFileSync(new URL(`../${p}`, import.meta.url), "utf8");
const TODAY = "2027-01-02";
function obsidian(git = true) {
  const files = new Map<string, string>(), notices: string[] = [], sent: string[] = [];
  let active: any = null, post: any = {};
  const file = (path: string) => ({ path, extension: "md", basename: path.split("/").pop()!.replace(/\.md$/, "") });
  const api = { Modal: class {}, Plugin: class {}, Notice: class { constructor(t: string) { notices.push(t); } }, addIcon() {}, normalizePath: (p: string) => p, moment: () => ({ format: () => TODAY }) };
  const module = { exports: {} as any };
  new Function("require", "module", read(".obsidian/plugins/hongye-blog/main.js"))(() => api, module);
  const plugin = new module.exports();
  plugin.app = {
    vault: { getAbstractFileByPath: (p: string) => (files.has(p) ? file(p) : null), adapter: { read: async (p: string) => read(p) }, create: async (p: string, t: string) => (files.set(p, t), file(p)) },
    workspace: { getLeaf: () => ({ openFile: async (f: any) => { active = f; }, view: {} }), getActiveFile: () => active },
    fileManager: { processFrontMatter: async (_: any, run: any) => run(post) },
    commands: { executeCommandById: (id: string) => (git && sent.push(id), git) },
  };
  return { plugin, files, notices, sent, open: (p: string, front: any) => { active = file(p); post = front; }, front: () => post };
}

test("New post makes a dated draft with the title filled in", async () => {
  const o = obsidian();
  await o.plugin.create('Why "Nix"? 为什么: C# / Rust');
  assert.deepEqual([...o.files.keys()], ["content/posts/Why Nix 为什么 C Rust.md"]);
  const [text] = o.files.values();
  assert.match(text, /^title: "Why \\"Nix\\"\? 为什么: C# \/ Rust"$/m);
  assert.match(text, new RegExp(`^date: ${TODAY}$`, "m"));
  assert.match(text, /^draft: true$/m);
  await o.plugin.create('Why "Nix"? 为什么: C# / Rust');
  assert.equal(o.files.size, 1);
});
test("Publish marks a draft ready and sends it", async () => {
  const o = obsidian();
  o.open("content/posts/a.md", { title: "A", date: "2026-12-30", draft: true });
  await o.plugin.publish(true);
  assert.deepEqual(o.front(), { title: "A", date: TODAY, draft: false });
  assert.deepEqual(o.sent, ["obsidian-git:push"]);
});
test("Publishing again keeps the date and says when it changed", async () => {
  const o = obsidian();
  o.open("content/posts/a.md", { title: "A", date: "2026-12-30", draft: false });
  await o.plugin.publish(true);
  assert.deepEqual(o.front(), { title: "A", date: "2026-12-30", draft: false, lastmod: TODAY });
});
test("A post that was offline keeps its date, and a draft that never was online does not", async () => {
  const o = obsidian();
  o.open("content/posts/a.md", { title: "A", date: "2026-06-13", draft: false });
  await o.plugin.publish(false);
  assert.equal(o.front().draft, true);
  await o.plugin.publish(true);
  assert.deepEqual(o.front(), { title: "A", date: "2026-06-13", draft: false, lastmod: TODAY });
  o.open("content/posts/b.md", { title: "B", date: "2026-06-13", draft: true });
  await o.plugin.publish(false); await o.plugin.publish(true);
  assert.deepEqual(o.front(), { title: "B", date: TODAY, draft: false });
});
test("Nothing is sent from another file, and a missing Git plugin is explained", async () => {
  const o = obsidian();
  o.open("README.md", {}); await o.plugin.publish(true);
  assert.deepEqual([o.sent, o.notices], [[], ["Open the post first."]]);
  const p = obsidian(false);
  p.open("content/posts/a.md", { draft: true }); await p.plugin.publish(true);
  assert.match(p.notices[0], /Turn on the Git plugin/);
});
test("the Git plugin still has the command that Publish uses", () => {
  assert.match(read(".obsidian/plugins/obsidian-git/main.js"), /id:"push",name:"Commit-and-sync"/);
});
test("Publish takes in what the bots pushed before it pushes", () => {
  const { pullBeforePush, syncMethod } = JSON.parse(read(".obsidian/plugins/obsidian-git/data.json"));
  assert.deepEqual([pullBeforePush, syncMethod], [true, "rebase"]);
});
