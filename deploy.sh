#!/bin/sh
# Build the site and publish it to GitHub Pages (gh-pages branch).
# Run this after making changes: ./deploy.sh
export PATH="$HOME/.local/node22/bin:$PATH"
cd "$(dirname "$0")"

BASE_PATH=/holdfast-demo/ npm run build

# GitHub Pages has no SPA fallback. Serving the app as the 404 page makes
# deep links like /product/stubby-holder work while the app's own
# NotFoundPage still renders for genuinely unknown routes.
cp dist/index.html dist/404.html

cd dist
git init -q -b gh-pages
git add -A
git commit -q -m "Deploy site"
git push -f https://github.com/mnny123/holdfast-demo.git gh-pages
echo "Deployed. Live in about a minute at https://mnny123.github.io/holdfast-demo/"
