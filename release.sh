#!/usr/bin/env bash
# Run by GitHub Actions. Picks the next version, builds, commits dist/ and tags it.
set -euo pipefail

latest=$(git tag --list 'v*' --sort=-v:refname | grep -E '^v[0-9]+\.[0-9]+\.[0-9]+$' | head -n 1 || true)
if [ -z "$latest" ]; then
  version=v1.0.0
else
  version="${latest%.*}.$(( ${latest##*.} + 1 ))"
fi

node build.mjs "$version"

git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add dist config.json
git commit -m "Release $version"
git tag "$version"
git push --atomic origin HEAD:main "$version"

{
  echo "## Released $version"
  echo
  echo "Check that both links open:"
  grep -oE 'https://cdn\.jsdelivr\.net/[^"]+' dist/head.html | sed 's/^/- /'
  echo
  echo "Then change the version to \`$version\` in both lines in Aiir. First time, or if html/ changed, paste this whole block instead:"
  echo
  echo '```html'
  cat dist/head.html
  echo '```'
} >> "${GITHUB_STEP_SUMMARY:-/dev/stdout}"
