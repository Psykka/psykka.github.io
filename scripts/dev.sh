#!/usr/bin/env bash
cd "$(dirname "$0")/.."

ELEVENTY_PID=""

cleanup() {
  [[ -n "$ELEVENTY_PID" ]] && kill "$ELEVENTY_PID" 2>/dev/null
  exit 0
}

start() {
  rm -rf _site
  eleventy --serve &
  ELEVENTY_PID=$!
  echo ""
  echo "▶  Dev server running — Enter ou 'rs' para reiniciar, Ctrl+C para sair."
}

trap cleanup INT TERM

start

while IFS= read -r line; do
  [[ -z "$line" || "$line" == "rs" || "$line" == "r" ]] || continue
  echo "↺  Reiniciando..."
  kill "$ELEVENTY_PID" 2>/dev/null
  wait "$ELEVENTY_PID" 2>/dev/null
  start
done
