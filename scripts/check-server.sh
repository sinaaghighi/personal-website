#!/bin/sh
# SPDX-License-Identifier: GPL-3.0-or-later
# Checks a running server: sh scripts/check-server.sh http://localhost:8080
set -u
base=${1:?Usage: check-server.sh ADDRESS}
failed=0

# expect NAME EXPECTED ACTUAL
expect() {
  case $3 in
    *"$2"*) echo "ok    $1" ;;
    *) echo "FAIL  $1: expected \"$2\", got \"$3\"" && failed=1 ;;
  esac
}
get() { curl -sk -o /dev/null -w "$1" "$base$2"; }
headers() { curl -skI "$base$1" | tr -d '\r'; }

for path in / /about /fa /fa/about /fr/projects /de/docs/privacy /rss.xml /fa/search.json /robots.txt; do
  expect "$path" 200 "$(get '%{http_code}' "$path")"
done

expect 'slash at the end' '301 /about' "$(curl -skI "$base/about/" | tr -d '\r' | awk '/^HTTP/{s=$2} tolower($1)=="location:"{l=$2} END{print s, l}')"
for pair in /portfolio/:/projects /portfolio/dolfinvest/:/projects/dolfinvest /privacy-policy/:/docs/privacy; do
  expect "${pair%%:*}" "ocation: ${pair#*:}" "$(headers "${pair%%:*}")"
done
expect 'www' 'ocation: https://example.com/about' "$(curl -skI -H 'Host: www.example.com' "$base/about")"

expect 'missing page' 404 "$(get '%{http_code}' /missing)"
expect 'missing page in English' 'lang="en"' "$(curl -sk "$base/missing")"
expect 'missing page in Persian' 'lang="fa"' "$(curl -sk "$base/fa/missing")"
expect 'folder without a page' 404 "$(get '%{http_code}' /_astro)"

script=$(curl -sk "$base/" | grep -o '/_astro/[^"]*\.css' | head -1)
expect 'long cache for assets' immutable "$(headers "$script")"
expect 'fresh pages' 'no-cache, no-transform' "$(headers /about)"
expect 'security headers' "frame-ancestors 'none'" "$(headers /about)"
expect 'security headers on errors' nosniff "$(headers /missing)"
expect 'compression' gzip "$(curl -sk -H 'Accept-Encoding: gzip' -D - -o /dev/null "$base/about")"
expect 'hidden version' 'erver: nginx' "$(headers / | grep -i '^server: nginx$')"

exit $failed
