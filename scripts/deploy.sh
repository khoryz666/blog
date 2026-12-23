# Puts the site online: nix run .#deploy
#
# Safe to run any number of times. Whatever is missing on Cloudflare (the project, the database, its tables)
# is created, and whatever exists is left alone. So a deleted project comes back with the next push.
#
# From flake.nix:  SITE  the built site     SOURCE  this repo
# From GitHub:     CLOUDFLARE_API_TOKEN, CLOUDFLARE_ACCOUNT_ID, and optionally COMMENTS_KEY

: "${CLOUDFLARE_API_TOKEN:?is not set}" "${CLOUDFLARE_ACCOUNT_ID:?is not set}"
export WRANGLER_SEND_METRICS=false CI=true

# Wrangler reads its settings from the folder it runs in, so give it one of its own.
work=$(mktemp -d)
trap 'rm -rf "$work"' EXIT
cp -R "$SOURCE/functions" "$SOURCE/migrations" "$SOURCE/wrangler.toml" "$work"
chmod -R u+w "$work"
ln -s "$SITE" "$work/result"
cd "$work"

setting() { sed -n "s/^$1 = \"\([^\"]*\)\".*/\1/p" wrangler.toml; }
project=$(setting name)
database=$(setting database_name)

# The project
projects() { wrangler pages project list --json | sed -n '/^\[/,$p'; }
domains() { projects | jq -r --arg name "$project" '.[] | select(."Project Name" == $name) | ."Project Domains"'; }
if [ -z "$(domains)" ]; then
  wrangler pages project create "$project" --production-branch main
fi
# Cloudflare adds letters to the address when someone else already has the name. Better to stop than to go live elsewhere.
case ", $(domains)," in
  *", $project.pages.dev,"*) ;;
  *) echo "Error: https://$project.pages.dev belongs to someone else. This project got: $(domains)"
     echo "Delete that project on Cloudflare, choose another name in wrangler.toml, and set baseURL in hugo.toml to match."
     exit 1 ;;
esac

# The database, and its tables
database_id() { wrangler d1 list --json | sed -n '/^\[/,$p' | jq -r --arg name "$database" '.[] | select(.name == $name) | .uuid'; }
id=$(database_id)
if [ -z "$id" ]; then
  wrangler d1 create "$database"
  id=$(database_id)
fi
sed -i "s/filled-in-by-deploy/$id/" wrangler.toml
wrangler d1 migrations apply "$database" --remote

# The key for /moderate/. Without it, comments work and moderating is off.
if [ -n "${COMMENTS_KEY:-}" ]; then
  printf %s "$COMMENTS_KEY" | wrangler pages secret put COMMENTS_KEY --project-name "$project"
fi

wrangler pages deploy --project-name "$project" --branch main --commit-dirty=true
