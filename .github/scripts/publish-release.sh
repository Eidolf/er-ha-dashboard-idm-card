#!/usr/bin/env bash
set -euo pipefail

version="$(node -p "require('./package.json').version")"
if [[ ! "$version" =~ ^(0|[1-9][0-9]*)\.(0|[1-9][0-9]*)\.(0|[1-9][0-9]*)$ ]]; then
  echo "Version $version is not a stable X.Y.Z version; skipping release."
  exit 0
fi

tag="v$version"
release_commit="$(git rev-parse HEAD)"
if [[ "$GITHUB_REF_TYPE" == "tag" ]]; then
  if [[ "$GITHUB_REF_NAME" != "$tag" ]]; then
    echo "Tag $GITHUB_REF_NAME does not match package version $tag." >&2
    exit 1
  fi
  if ! git merge-base --is-ancestor "$release_commit" refs/remotes/origin/main; then
    echo "The tagged commit is not on main; refusing to publish." >&2
    exit 1
  fi
elif [[ "$GITHUB_REF_TYPE" != "branch" || "$GITHUB_REF_NAME" != "main" ]]; then
  echo "Releases can only be published from main or a stable version tag." >&2
  exit 1
fi

if result="$(gh api "repos/$GITHUB_REPOSITORY/releases/tags/$tag" --jq '.draft' 2>&1)"; then
  if [[ "$result" != "false" ]]; then
    echo "Release $tag already exists as a draft; publish or remove it manually." >&2
    exit 1
  fi
  echo "Release $tag already exists; nothing to publish."
  exit 0
elif [[ "$result" != *"HTTP 404"* ]]; then
  echo "Unable to check release $tag: $result" >&2
  exit 1
fi

if tag_commit="$(git rev-parse -q --verify "refs/tags/$tag^{commit}")" && [[ "$tag_commit" != "$release_commit" ]]; then
  echo "Tag $tag already points to a different commit; refusing to publish." >&2
  exit 1
fi

gh release create "$tag" \
  dist/idm-heatpump-card.js dist/idm-heatpump-card.js.map \
  --repo "$GITHUB_REPOSITORY" \
  --target "$release_commit" \
  --title "$tag" \
  --generate-notes
