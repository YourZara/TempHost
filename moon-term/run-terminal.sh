#!/usr/bin/env bash
# moon·term — run the site in a terminal browser (Carbonyl).
# Usage: ./run-terminal.sh
set -euo pipefail
cd "$(dirname "$0")"

PORT="${PORT:-8765}"
URL="http://127.0.0.1:${PORT}/"
SERVER_PID=""
cleanup() { [ -n "$SERVER_PID" ] && kill "$SERVER_PID" 2>/dev/null || true; }
trap cleanup EXIT

if ! curl -fsS -o /dev/null --max-time 2 "$URL" 2>/dev/null; then
  python3 -m http.server "$PORT" --bind 127.0.0.1 >/tmp/moon-term-http.log 2>&1 &
  SERVER_PID=$!
  sleep 1
fi

CARBONYL="${CARBONYL:-}"
if [ -z "$CARBONYL" ]; then
  for c in "$(command -v carbonyl 2>/dev/null || true)" \
           "$HOME/.local/bin/carbonyl"; do
    if [ -n "$c" ] && [ -x "$c" ]; then CARBONYL="$c"; break; fi
  done
fi

if [ -z "$CARBONYL" ]; then
  echo "moon·term is serving at $URL" >&2
  echo "Carbonyl (terminal browser) was not found. Open the URL in a browser, or install:" >&2
  echo "  https://github.com/fathyb/carbonyl" >&2
  [ -n "$SERVER_PID" ] && wait "$SERVER_PID"
  exit 0
fi

exec "$CARBONYL" --no-sandbox --disable-gpu --zoom="${ZOOM:-100}" "$URL"
