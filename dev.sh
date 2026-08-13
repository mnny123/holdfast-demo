#!/bin/sh
# Convenience launcher: puts the user-level Node 22 install on PATH, then
# starts the Vite dev server. Equivalent to `npm run dev` once node is on PATH.
export PATH="$HOME/.local/node22/bin:$PATH"
cd "$(dirname "$0")"
exec npm run dev "$@"
