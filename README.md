<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/logo/dark.svg">
  <img src="assets/logo/light.svg" width="96" alt="">
</picture>

# hongye's blog

Source of [hongyeblog.pages.dev](https://hongyeblog.pages.dev). Write in Obsidian, press one button and the site updates.

## Write a post

Open this folder as an Obsidian vault and trust the author to enable plugins.

1. Press the **leaf** in the left bar or `Ctrl+Alt+N`, then type a title.
2. Write. Paste pictures straight in.
3. Press **Publish** or `Ctrl+Alt+P`. The post goes live in a few minutes.

Press Publish again to update a post. Run *Unpublish* from the command palette (`Ctrl+P`) to take it offline.

- The file name is the address. `My first post.md` is at `/posts/my-first-post/`.
- `summary` and `tags` at the top are optional.
- Publish sends every vault change, including drafts. Drafts stay hidden.
- Inline maths is `$x^2$`. Display maths uses `$$`. Write a price range as `USD 5 to 10`.
- Callouts such as `> [!note] Title` work.
- Add `image: name.png` at the top for link previews. Put the image in `content/posts/attachments` at 1200 by 630.

If a picture or link is missing, GitHub emails you and the live blog stays as it was.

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

On a resume, `### Title *Date*` puts the date on the right. *Download PDF* prints the page. `/web-resume/?download` opens the print view directly.

## Comments and setup

Anyone can comment without an account. Comments appear at once, except comments with links, which wait for approval. Approve or delete comments at `/moderate/` with `COMMENTS_KEY`. After you enter the key in a browser, your comments there show your logo and the word Author.

Set these secrets in the GitHub repo under *Settings, Secrets and variables, Actions*:

| Secret | What it is |
| --- | --- |
| `CLOUDFLARE_API_TOKEN` | A token with *Cloudflare Pages: Edit* and *D1: Edit* |
| `CLOUDFLARE_ACCOUNT_ID` | Your account ID |
| `COMMENTS_KEY` | A long password you choose. It opens `/moderate/`. Without it comments work but moderation does not. |

Then push. The first run creates the Cloudflare project and the database. If you delete the project, the next push brings it back.

**Sign in with Google** is optional. Create a *Web application* client ID in the [Google Cloud console](https://console.cloud.google.com/apis/credentials) with `https://hongyeblog.pages.dev` as an authorised JavaScript origin, then set `GOOGLE_CLIENT_ID` in `wrangler.toml`. It is not a secret.

## Commands

[Nix](https://nixos.org/download/) brings every tool.

| Command | What it does |
| --- | --- |
| `nix develop -c hugo server -D` | The blog on your computer, with drafts, at `localhost:1313` |
| `nix run .#preview` | The finished blog with working comments, at `localhost:8788` |
| `nix flake check -L` | Everything GitHub checks |
| `nix run .#deploy` | Put it online by hand. Needs the secrets above as environment variables. |

Nix sees only files that git knows, so `git add` new files first.

## What runs by itself

- **Every push** builds, tests and deploys the site.
- **Every Monday** updates Hugo, Wrangler, the Obsidian Git plugin and the GitHub rank on the resumes. An update that breaks something is not used.
- **Every month** updates the GitHub Actions.

If Monday updates fail for several weeks in a row, run `nix flake update && nix flake check -L` and fix what it names. The blog keeps working in the meantime.

## How it is made

Hugo builds the pages from `content/`, `layouts/` and `assets/`. `functions/api/` holds the comment server. `assets/logo/` holds the logo package and the living leaf. `scripts/` holds deploy and preview helpers. `tests/` covers the comment server and Obsidian buttons.

The page needs one request to show. The leaf loads later and falls once on the first visit. It does not run for people who asked for less motion or less data, and it stops when scrolled past or when the device is slow. No outside theme, npm package or server is needed.

## License

[MIT](./LICENSE). The fonts [Figtree](https://github.com/erikdkennedy/figtree) and [JetBrains Mono](https://github.com/JetBrains/JetBrainsMono) are under the SIL Open Font License.
