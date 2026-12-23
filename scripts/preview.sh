# The finished site on this computer, comments included: nix run .#preview
# For writing posts, `hugo server -D` is faster. The key for /moderate/ here is "preview".
#
# From flake.nix:  SITE  the built site     SOURCE  this repo

export WRANGLER_SEND_METRICS=false
work=$(mktemp -d)
trap 'rm -rf "$work"' EXIT
cp -R "$SOURCE/functions" "$SOURCE/migrations" "$SOURCE/wrangler.toml" "$work"
chmod -R u+w "$work"
ln -s "$SITE" "$work/result"
cd "$work"
echo 'COMMENTS_KEY=preview' > .dev.vars
CI=true wrangler d1 migrations apply hongyeblog-comments --local
wrangler pages dev --port 8788
