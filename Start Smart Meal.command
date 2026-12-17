#!/bin/zsh
# Double-click to run Smart Meal in your browser.
cd "$(dirname "$0")" || exit 1

PORT=8080
while lsof -i :$PORT >/dev/null 2>&1; do
  PORT=$((PORT + 1))
done

echo "Smart Meal is starting on http://127.0.0.1:$PORT"
echo "Keep this window open while you use the app. Press Ctrl+C to stop."
echo ""

python3 -m http.server "$PORT" --bind 127.0.0.1 &
SERVER_PID=$!
trap 'kill $SERVER_PID 2>/dev/null' EXIT INT TERM

sleep 1
open "http://127.0.0.1:$PORT/"
wait $SERVER_PID
