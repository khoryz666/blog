<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/logo/dark.svg">
  <img src="assets/logo/light.svg" width="96" alt="">
</picture>

# hongye's blog

The source of [hongyeblog.pages.dev](https://hongyeblog.pages.dev). You write in Obsidian and press one button. Everything else runs by itself.

## Write a post

Open this folder as a vault in Obsidian. The first time, choose *Trust author and enable plugins*.

1. Press the **leaf** in the left bar, or `Ctrl+Alt+N`. Type a title.
2. Write. Paste pictures straight in.
3. Press **Publish**, the paper plane, or `Ctrl+Alt+P`. The post is live in a few minutes.

To change a post, edit it and press Publish again. To take it offline, run *Unpublish* from the command palette (`Ctrl+P`).

Good to know:

- The file name is the address. `My first post.md` is at `/posts/my-first-post/`. Renaming the file changes the address.
- Fill in `summary` and `tags` at the top of the note. Both are optional. Tags appear on the posts page by themselves.
- Publish sends every change in the vault, not only the open post. Drafts are sent too, but they do not appear on the blog.
- Math is `$x^2$` in a line and `$$` on its own lines. A price range needs care: write `USD 5 to 10`, not `$5-$10`.
- Callouts work: `> [!note] Title`.
- To use your own picture for link previews, add `image: name.png` at the top. The picture goes in `content/posts/attachments`, 1200 by 630.

If a picture or a link is missing, GitHub sends you an email that names it, and the live blog stays as it was.

## Change a page

| What | Where |
| --- | --- |
| Home: motto, intro, things I built | `content/_index.md` |
| About | `content/about.md` |
| Friends | `content/friends.md` |
| Resumes | `content/web-resume/` and `content/ai-resume/`: `_index.md` is English, `ms.md` Malay, `zh.md` Chinese |
| Resume chooser | `content/resumes/index.md` |
| Menu and contact links | `hugo.toml` |
| Colours, fonts, sizes | `assets/css/tokens.css` |

On a resume, `### Title *Date*` puts the date on the right. *Download PDF* prints the page, so the PDF always matches. `/web-resume/?download` is a link that opens it straight away.

## Comments

Anyone can comment, without an account. Comments appear at once. Only comments with links wait for you.

Go to `/moderate/` and enter your key to approve and delete. From then on, in that browser, what you write under your posts carries your logo and the word Author.

## Set up

You do this once, in the GitHub repo, under *Settings, Secrets and variables, Actions*:

| Secret | What it is |
| --- | --- |
| `CLOUDFLARE_API_TOKEN` | A token with *Cloudflare Pages: Edit* and *D1: Edit* |
| `CLOUDFLARE_ACCOUNT_ID` | Your account ID |
| `COMMENTS_KEY` | A long password you make up. It opens `/moderate/`. Without it comments work, but you cannot moderate. |

Then push. The first run creates the Cloudflare project and the database. If you ever delete the project, the next push brings it back. The comments are in the database, so they survive that.

**Sign in with Google** is optional. Create a *Web application* client ID in the [Google Cloud console](https://console.cloud.google.com/apis/credentials), with `https://hongyeblog.pages.dev` as an authorised JavaScript origin. Paste it into `GOOGLE_CLIENT_ID` in `wrangler.toml`. It is not a secret.

## What runs by itself

- **Every push** is built, tested and put online.
- **Every Monday** Hugo, Wrangler, the Obsidian Git plugin and the GitHub rank on the resumes are updated. An update that breaks something is not used.
- **Every month** the GitHub Actions are updated.

If the Monday update fails several weeks in a row, run `nix flake update && nix flake check -L` and fix what it names. The blog keeps working in the meantime.

## Commands

[Nix](https://nixos.org/download/) brings every tool. Nothing else needs installing.

| Command | What it does |
| --- | --- |
| `nix develop -c hugo server -D` | The blog on your computer, with drafts, at `localhost:1313` |
| `nix run .#preview` | The finished blog with working comments, at `localhost:8788` |
| `nix flake check -L` | Everything GitHub checks |
| `nix run .#deploy` | Put it online by hand. Needs the secrets above as environment variables. |

Nix sees only files that git knows, so `git add` new files first.

## How it is made

```
content/         what you write
templates/       what a new post starts with
hugo.toml        name, menu, contact links
layouts/         the pages, in Hugo. No outside theme.
  _partials/logo.html   the logo as a component
  _markup/              how Obsidian's Markdown becomes HTML
assets/css/      styles. tokens.css has every colour.
assets/js/       site.ts on every page, the others only where they are needed
assets/logo/     the logo package, with the living leaf
functions/api/   the comment server, one file
migrations/      its database table
static/          icons, fonts, old addresses that forward
scripts/         deploy, preview, rank
tests/           for the comment server and the Obsidian buttons
.obsidian/       vault settings, the two buttons, the Git plugin
```

Why it is this way:

- **Fast.** The page has its styles inside and needs one request to show. The leaf, 14 KB, loads when the browser has nothing else to do.
- **Calm.** The leaf falls once, on the first visit. It does not run for people who asked for less motion or less data, and it stops when it is scrolled past or the device is slow.
- **Little to look after.** No outside theme, no npm packages, no server.

## License

[MIT](./LICENSE). The fonts [Figtree](https://github.com/erikdkennedy/figtree) and [JetBrains Mono](https://github.com/JetBrains/JetBrainsMono) are under the SIL Open Font License.
