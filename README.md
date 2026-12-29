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

Press Publish again to update a post. Run *Unpublish* from the command palette (`Ctrl+P`) to take it offline. It keeps its date when you publish it again.

- The file name is the address. `My first post.md` is at `/posts/my-first-post/`.
- `summary` and `tags` at the top are optional.
- `project: qorfinder` at the top links the post and that project to each other. Use a `key` from `content/projects.md`.
- Publish sends every vault change, including drafts. Drafts stay off the blog, but this repo is public, so anyone can read them on GitHub, also in its history after you delete them.
- Inline maths is `$x^2$`. Display maths uses `$$`. Write a price range as `USD 5 to 10`.
- Callouts such as `> [!note] Title` work.
- Add `image: name.png` at the top for link previews. Put the image in `content/posts/attachments` at 1200 by 630.

If a picture or link is missing, GitHub emails you and the live blog stays as it was. A link to a draft is shown as plain text.

## Change a page

| What | Where |
| --- | --- |
| Home: intro | `content/_index.md` |
| Projects, on the home page and `/projects` | `content/projects.md` |
| My handwriting | `assets/handwriting/`: the finished shapes, and the pen strokes in writing order |
| About | `content/about.md` |
| Friends | `content/friends.md` |
| Resumes | `content/web-resume/` and `content/ai-resume/`: `_index.md` is English, `ms.md` Malay, `zh.md` Chinese |
| Resume chooser | `content/resumes/index.md` |
| Menu and contact links | `hugo.toml` |
| Colours, fonts, sizes | `assets/css/tokens.css` |

On a resume, `### Title *Date*` puts the date on the right. *Download PDF* prints the page. `/web-resume/?download` opens the print view directly.

## Projects and their water

Water means work. On the home page a longer band is more commits in the last 30 days. On `/projects` wider water is more commits that week.

Public repos of mine need no work. One appears by itself, with its GitHub description, once it has 10 commits in the last 26 weeks. To hide it, archive it or clear its description on GitHub.

A private repo or a team's repo appears only when `content/projects.md` lists it, so nothing private is shown by accident. Its `key` is the repo's name in small letters, and the bot finds it by that. Add `private: true` when it is private, or `start: 2027` when it has not started. List a public repo too when you want your own words or group for it.

How the numbers get here:

1. Every six hours the bot in khoryz666/khoryz666 counts my commits in those repos and writes `assets/water.json`. For a listed project that is only counts and dates, never an owner or a commit message.
2. Once a day `.github/workflows/water.yml` downloads that file, checks it, and commits `data/water.json` if it changed. If the download fails, the last good file stays.

To bring new numbers in now, run *Water* under *Actions*, or `nix run .#water`.

## Comments and setup

Anyone can comment without an account. Comments appear at once, except comments with links, which wait for approval. Approve or delete comments at `/moderate/` with `COMMENTS_KEY`. After you enter the key in a browser, your comments there show your logo and the word Author.

Set these secrets in the GitHub repo under *Settings, Secrets and variables, Actions*:

| Secret | What it is |
| --- | --- |
| `CLOUDFLARE_API_TOKEN` | A token with *Cloudflare Pages: Edit* and *D1: Edit* |
| `CLOUDFLARE_ACCOUNT_ID` | Your account ID |
| `COMMENTS_KEY` | A long password you choose. It opens `/moderate/`. Without it comments work but moderation does not. |

The water needs no secret here. The bot uses `STATS_TOKEN` in [khoryz666/khoryz666](https://github.com/khoryz666/khoryz666), which must be able to read the private repos.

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
- **Every Monday** updates Hugo, Wrangler and the Obsidian Git plugin. An update that breaks something is not used.
- **Every day** brings in the water.
- **Every month** updates the GitHub Actions.

If Monday updates fail for several weeks in a row, run `nix flake update && nix flake check -L` and fix what it names. The blog keeps working in the meantime.

## How it is made

Hugo builds the pages from `content/`, `layouts/` and `assets/`. `functions/api/` holds the comment server. `assets/js/hero.ts` writes the motto on the home page. `assets/logo/` holds the logo for this page. `scripts/` holds the commands below `nix run`. `tests/` covers the comment server, the links between posts, the water and the Obsidian buttons.

The look is 地书, calligraphy written with water on stone. `assets/css/tokens.css` holds its three rules and every colour.

The page needs one request to show. The writing loads later, writes itself again now and then, and is different every time. It draws only while something moves and is on screen, and uses fewer pixels on a slow device. People who asked for less motion or less data get the finished writing. No outside theme, npm package or server is needed.

## License

[MIT](./LICENSE). The fonts [Bricolage Grotesque](https://github.com/ateliertriay/bricolage), [Literata](https://github.com/googlefonts/literata), [Figtree](https://github.com/erikdkennedy/figtree) (link previews) and [JetBrains Mono](https://github.com/JetBrains/JetBrainsMono) are under the SIL Open Font License.
