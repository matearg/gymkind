#!/usr/bin/env bash
# Tests, builds and publishes the site to the gh-pages branch, which GitHub Pages serves.
set -euo pipefail
cd "$(dirname "$0")/.."
remote=$(git remote get-url origin)
npm test
npm run build
# A throwaway repository, so gh-pages only ever holds the latest build
site=$(mktemp -d)
trap 'rm -rf "$site"' EXIT
cp -r dist/. "$site"
touch "$site/.nojekyll"
cd "$site"
git init -q -b gh-pages
git add -A
git commit -qm "deploy site"
git push -f "$remote" gh-pages
