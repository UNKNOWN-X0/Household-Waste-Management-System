#!/bin/bash
# The quick checks: script syntax, nothing loaded from outside the site, and
# every linked file exists. The Checks workflow runs this same file; the full
# check is the browser suite in tests/browser. Every check runs; exit 1 when any
# failed.
set -u
cd "$(dirname "$0")/.." || exit 1
failed=0

check() { # check <name> <command...>
  local name=$1 start=$SECONDS result=PASS out
  shift
  out=$("$@" 2>&1) || { result=FAIL; failed=1; }
  printf '%s  %s  %ss\n' "$result" "$name" "$((SECONDS - start))"
  [ "$result" = PASS ] || printf '%s\n' "$out"
}

# node --check reads only the first file it is given, so call it once per file.
syntax() {
  local file bad=0
  for file in app.js i18n.js; do node --check "$file" || bad=1; done
  return $bad
}

check "syntax" syntax

# Privacy (README): the page loads only its own files, fonts included.
# Checks what a browser fetches by itself (src, stylesheets, icons, CSS url(), @import);
# plain <a href> links to sources only open when the reader clicks them.
own_files_only() {
  grep -nE "(src|srcset|poster)=[\"']?(https?:)?//|<link[^>]*href=[\"'](https?:)?//|url\\([\"']?(https?:)?//|@import" index.html style.css app.js i18n.js fonts/fonts.css
  case $? in
    1) return 0 ;; # no match
    0) echo "The page must not load anything from outside the site (README, Privacy)." ;;
  esac
  return 1 # a match, or a file grep could not read
}
check "no requests outside the site" own_files_only

linked_files_exist() {
  local refs ref missing=0
  refs=$(grep -oE '(src|href)="[^"#:]+"' index.html | sed -E 's/^[a-z]+="//; s/"$//' | sort -u)
  [ -n "$refs" ] || { echo "found no local src or href in index.html"; return 1; }
  while read -r ref; do
    [ -e "$ref" ] || { echo "index.html: missing $ref"; missing=1; }
  done <<<"$refs"
  return $missing
}
check "linked local files exist" linked_files_exist
exit $failed
