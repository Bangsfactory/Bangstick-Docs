#!/usr/bin/env bash
# Source this file in a Bangstick-managed Bash session from a fresh checkout.
# Captures only help and catalog definitions. Raw files stay in a temporary directory.
bangstick_docs_snapshot() (
  set -euo pipefail
  repo=$PWD
  tmp=$(mktemp -d)
  echo "Local staging directory $tmp"
  cd "$tmp"
  mkdir base details extra
  bangs --help > root.txt
  bangs app list > apps.txt
  while read -r name; do
    [[ $name =~ ^[a-z0-9-]+$ ]] || exit 1
    bangs "$name" --help > "base/$name.txt"
    bangs "$name" cmd list --limit 512 > "$name.json"
  done < <(tail -n +2 "$repo/data/apps.tsv" | cut -f1)
  while read -r name; do
    [[ $name =~ ^[a-z0-9-]+$ ]] || exit 1
    bangs "$name" --help > "base/$name.txt"
  done < <(tail -n +2 "$repo/data/shell.tsv" | cut -f1)
  python "$repo/scripts/snapshot.py" list > app-jobs
  while IFS= read -r name; do
    read -ra words <<< "$name"
    bangs "${words[@]}" --help > "details/${name// /_}.txt"
  done < <(tr -d '\r' < app-jobs)
  for round in {1..5}; do
    python "$repo/scripts/snapshot.py" groups > queue
    [[ -s queue ]] || break
    while IFS= read -r name; do
      read -ra words <<< "$name"
      bangs "${words[@]}" --help > "extra/${name// /_}.txt"
    done < <(tr -d '\r' < queue)
  done
  python "$repo/scripts/snapshot.py" export
)
bangstick_docs_snapshot
