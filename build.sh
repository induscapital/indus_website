#!/bin/sh
# Cloudflare Pages build: copy only the public site into ./public.
# raw/, CLAUDE.md, README.md and other working files are never published.
set -e
rm -rf public
mkdir -p public
cp ./*.html ./*.css ./*.js favicon.ico public/
cp -R assets de public/
