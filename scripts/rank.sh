# Reads the GitHub rank shown on the resumes, from the same badge the GitHub profile uses: nix run .#rank
# When the badge cannot be read, the last known rank stays.
rank=$(curl -fsS --max-time 30 https://user-badge.committers.top/malaysia/khoryz666.svg | grep -oE '#[0-9]+' | tail -n1 | tr -d '#' || true)
if [ -n "$rank" ]; then
  echo "{ \"malaysia_rank\": $rank }" > data/github.json
fi
cat data/github.json
