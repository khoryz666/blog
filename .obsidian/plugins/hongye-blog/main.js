// Two buttons for writing this blog, in Obsidian's left bar. Plain JavaScript: nothing to build or update.
//
//   New post   asks for a title, makes content/posts/<title>.md from templates/post.md, and opens it
//   Publish    marks the open post as ready and hands it to the Obsidian Git plugin, which pushes. GitHub does the rest.
//
// Tested by tests/obsidian.test.ts.
const { Modal, Notice, Plugin, addIcon, moment, normalizePath } = require("obsidian");

const POSTS = "content/posts", TEMPLATE = "templates/post.md", SITE = "https://hongyeblog.pages.dev/posts/";
const PUSH = "obsidian-git:push"; // "Commit-and-sync"
const today = () => moment().format("YYYY-MM-DD");

class TitleModal extends Modal {
  constructor(app, done) { super(app); this.done = done; }
  onOpen() {
    this.titleEl.setText("New post");
    const input = this.contentEl.createEl("input", { type: "text", attr: { placeholder: "Title", style: "width: 100%" } });
    input.addEventListener("keydown", (e) => {
      if (e.key !== "Enter" || e.isComposing || !input.value.trim()) return; // isComposing: Enter that picks a Chinese word
      e.preventDefault();
      this.close();
      this.done(input.value.trim());
    });
    input.focus();
  }
  onClose() { this.contentEl.empty(); }
}

module.exports = class HongyeBlog extends Plugin {
  onload() {
    addIcon("hongye-leaf", '<path fill="currentColor" d="M72 12C27 12 5 47 25 89 20 62 35 51 49 50 63 49 78 38 72 12Z"/>');
    const add = (id, name, icon, key, run) => {
      this.addRibbonIcon(icon, name, run);
      this.addCommand({ id, name, callback: run, hotkeys: [{ modifiers: ["Mod", "Alt"], key }] });
    };
    add("new-post", "New post", "hongye-leaf", "N", () => new TitleModal(this.app, (title) => this.create(title)).open());
    add("publish", "Publish", "send", "P", () => this.publish(true));
    this.addCommand({ id: "unpublish", name: "Unpublish", callback: () => this.publish(false) });
  }

  async create(title) {
    const { vault, workspace } = this.app;
    // The file name becomes the address, so leave out what file names and addresses cannot hold.
    const name = title.replace(/[\\/:*?"<>|#^[\]%]/g, " ").replace(/\s+/g, " ").replace(/^[. ]+|[. ]+$/g, "");
    const path = normalizePath(`${POSTS}/${name || today()}.md`);
    let file = vault.getAbstractFileByPath(path);
    if (file) new Notice("You already have a post with this title. Here it is.");
    else {
      const template = await vault.adapter.read(TEMPLATE);
      file = await vault.create(path, template
        .replace("{{title}}", () => title.replace(/\\/g, "\\\\").replace(/"/g, '\\"'))
        .replace("{{date:YYYY-MM-DD}}", today()));
    }
    const leaf = workspace.getLeaf(false);
    await leaf.openFile(file);
    const editor = leaf.view.editor;
    if (editor) { editor.setCursor(editor.lastLine(), 0); editor.focus(); }
  }

  async publish(live) {
    const { workspace, fileManager, commands } = this.app;
    const file = workspace.getActiveFile();
    if (!file || !file.path.startsWith(`${POSTS}/`) || file.extension !== "md") return new Notice("Open the post first.");
    if (workspace.activeEditor?.save) await workspace.activeEditor.save(); // the last words you typed
    await fileManager.processFrontMatter(file, (post) => {
      // A draft with a lastmod has been online before: Unpublish leaves it there.
      if (live && post.draft && !post.lastmod) post.date = today(); // first time: dated the day it goes live
      else if (live ? post.date !== today() : !post.draft) post.lastmod = today(); // later: "Updated" next to the date
      post.title ||= file.basename;
      post.draft = !live;
    });
    if (!commands.executeCommandById(PUSH)) return new Notice("Saved, but not sent. Turn on the Git plugin in Settings, Community plugins.");
    new Notice(live ? `Publishing "${file.basename}". It is live in a few minutes: ${SITE}` : `Taking "${file.basename}" offline. Done in a few minutes.`, 8000);
  }
};
