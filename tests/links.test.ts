// Links between posts, built by Hugo itself.
import { test } from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { cpSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

function build(link: string) {
  const dir = mkdtempSync(join(tmpdir(), "blog-links-"));
  try {
    for (const d of ["content/posts", "layouts/_markup"]) mkdirSync(join(dir, d), { recursive: true });
    cpSync(fileURLToPath(new URL("../layouts/_markup/render-link.html", import.meta.url)), join(dir, "layouts/_markup/render-link.html"));
    writeFileSync(join(dir, "hugo.toml"), "");
    writeFileSync(join(dir, "layouts/page.html"), "{{ .Content }}");
    writeFileSync(join(dir, "content/posts/Live post.md"), "Hi");
    writeFileSync(join(dir, "content/posts/My draft.md"), "---\ndraft: true\n---\nHi");
    writeFileSync(join(dir, "content/posts/a.md"), `See ${link}.`);
    const hugo = spawnSync("hugo", ["build", "--cacheDir", join(dir, "cache")], { cwd: dir, encoding: "utf8" });
    if (hugo.error) throw hugo.error;
    return { ok: hugo.status === 0, said: hugo.stdout + hugo.stderr, html: hugo.status === 0 ? readFileSync(join(dir, "public/posts/a/index.html"), "utf8").trim() : "" };
  } finally { rmSync(dir, { recursive: true, force: true }); }
}

test("a link to a post becomes its address, and an ordinary link stays", () => {
  assert.equal(build("[that](Live%20post.md#Some%20part)").html, '<p>See <a href="/posts/live-post/#some-part">that</a>.</p>');
  assert.equal(build("[that](https://a.example/b.md)").html, '<p>See <a href="https://a.example/b.md">that</a>.</p>');
});
test("a link to a draft becomes plain text, with a warning", () => {
  const { html, said } = build("[*that*](My%20draft.md)");
  assert.equal(html, "<p>See <em>that</em>.</p>");
  assert.match(said, /WARN.*not online.*My%20draft\.md/);
});
test("a link to a file that is not there stops the build", () => {
  for (const link of ["[that](Gone.md)", "[that](../../hugo.md)"]) {
    const { ok, said } = build(link);
    assert.equal(ok, false);
    assert.match(said, /ERROR.*does not exist/);
  }
});
