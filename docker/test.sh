#!/usr/bin/env bash
# Smoke tests a built image: runs it locked down, then checks pages, old URLs, raw files and headers
# Usage: docker/test.sh [image]   (defaults to notes)
set -eu

IMAGE="${1:-notes}"
NAME="notes-test-$$"
failures=0

pass() { echo "  ✅ $1"; }
fail() { echo "  ❌ $1"; failures=$((failures + 1)); }
check() { if eval "$2"; then pass "$1"; else fail "$1"; fi; }

status() { curl -s -o /dev/null -w '%{http_code}' "$BASE$1"; }
body() { curl -s "$BASE$1"; }
header() { curl -s -o /dev/null -D - "${@:3}" "$BASE$1" | tr -d '\r' | grep -i "^$2:" | cut -d' ' -f2-; }
health() { docker inspect -f '{{if .State.Health}}{{.State.Health.Status}}{{end}}' "$NAME"; }
moved() { [ "$(status "$1")" = "${3:-301}" ] && [ "$(header "$1" location)" = "$2" ]; }

trap 'docker rm -f "$NAME" >/dev/null 2>&1 || true' EXIT

echo "🐳 Starting $IMAGE (read-only, no capabilities)"
docker run -d --name "$NAME" -p 127.0.0.1::8080 \
  --read-only --tmpfs /tmp --cap-drop ALL --security-opt no-new-privileges \
  "$IMAGE" >/dev/null
BASE="http://$(docker port "$NAME" 8080/tcp | head -1)"

for _ in $(seq 30); do
  [ "$(health)" = healthy ] && break
  [ "$(docker inspect -f '{{.State.Running}}' "$NAME")" = true ] || break
  sleep 1
done

echo "🩺 Container"
check "Reports healthy" '[ "$(health)" = healthy ]'
check "Runs as a non-root user" '[ "$(docker exec "$NAME" id -u)" != 0 ]'
check "Cannot modify the site it serves" '! docker exec "$NAME" touch /usr/share/nginx/html/index.html 2>/dev/null'

echo "📄 Pages"
pages=()
while IFS= read -r page; do pages+=("$page"); done \
  < <(body /sitemap.xml | grep -o '<loc>[^<]*</loc>' | sed -E 's#</?loc>##g; s#^https?://[^/]+##')
check "Sitemap lists the site's pages (${#pages[@]} found)" '[ "${#pages[@]}" -gt 50 ]'
broken=()
for page in "${pages[@]}"; do [ "$(status "$page")" = 200 ] || broken+=("$page"); done
check "Every page in the sitemap loads" '[ "${#broken[@]}" -eq 0 ] || { echo "     ${broken[*]}"; false; }'
check "Unknown pages return the 404 page" '[ "$(status /no-such-page)" = 404 ] && body /no-such-page | grep -q "404"'

echo "🔀 Old Listed URLs"
check "A post id with its old slug" 'moved /51203/astro-is-pretty-cool /code/astro-is-pretty-cool'
check "A post id with any slug" 'moved /51203/some-old-title /code/astro-is-pretty-cool'
check "A private link" 'moved /p/XAvr44LRoa /security/mailfence-held-my-emails-ransom'
check "A private link to a raw file" 'moved /p/cp4JphXIAv /code/callisto-listed.css'
check "Tokens are case sensitive" '[ "$(status /p/xavr44lroa)" = 404 ]'
check "Pages still to come are temporary" 'moved /tip / 302'
check "Keeps the query string" 'moved "/51203?ref=feed" "/code/astro-is-pretty-cool?ref=feed"'
check "Drops a trailing slash" 'moved /code/ /code'

echo "📦 Files"
check "Serves the RSS feed at /feed" '[ "$(status /feed)" = 200 ] && body /feed | grep -q "<rss version=\"2.0\""'
check "Serves it at Listed's old /feed.rss too" '[ "$(status /feed.rss)" = 200 ] && body /feed.rss | grep -q "<rss version=\"2.0\""'
check "Serves raw CSS as CSS" 'header /code/callisto-listed.css content-type | grep -q "^text/css"'
check "Serves raw markdown as text" 'header /code/astro-is-pretty-cool.md content-type | grep -q "^text/plain; charset=utf-8"'
check "Serves raw YAML as text" 'header /self-hosting/dashy-bookmarks-config.yml content-type | grep -q "^text/plain"'
check "Serves the search index" '[ "$(status /pagefind/pagefind.js)" = 200 ]'
check "Serves the web app manifest" 'header /manifest.webmanifest content-type | grep -q "^application/manifest+json"'

echo "📨 Headers"
asset=$(body / | grep -o '/_astro/[^"]*\.js' | head -1)
check "Pages are always revalidated" 'header / cache-control | grep -q "max-age=0, must-revalidate"'
check "Hashed assets are cached as immutable ($asset)" 'header "$asset" cache-control | grep -q immutable'
check "Text is served gzipped" 'header / content-encoding -H "Accept-Encoding: gzip" | grep -q gzip'
check "Sets a content security policy" 'header / content-security-policy | grep -q "script-src"'
check "Keeps raw files out of search" 'header /code/astro-is-pretty-cool.md x-robots-tag | grep -q noindex'
check "Lets pages be indexed" '[ -z "$(header /code/astro-is-pretty-cool x-robots-tag)" ]'
check "Hides the nginx version" '! header / server | grep -q "[0-9]"'

echo "📜 Logs"
# QEMU lacks Linux AIO, so emulated images log io_setup() failures, which nginx then works around
check "No errors were logged" '! docker logs "$NAME" 2>&1 | grep -E "\[(emerg|alert|crit|error)\]" | grep -v "io_setup() failed"'

echo
if [ "$failures" -gt 0 ]; then
  echo "💥 $failures check(s) failed"
  docker logs "$NAME" 2>&1 | tail -20
  exit 1
fi
echo "🎉 All checks passed"
