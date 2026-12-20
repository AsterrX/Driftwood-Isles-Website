# Driftwood Isles website

The website for [Driftwood Isles](https://github.com/AsterrX/Driftwood-Isles), a cozy pixel fishing game.
Plain HTML + CSS + a few lines of JavaScript, no build step.

## Run it locally

```
python3 -m http.server 8000
```
then open http://localhost:8000.

## Put it online (Cloudflare)

Live at https://driftwood-isles.asterx.workers.dev. It is a Cloudflare Worker: static files, plus a few lines in `worker/index.js` that answer video byte-range requests (Safari needs them).

```
npx wrangler deploy
```

`.assetsignore` keeps the README and config from being uploaded, and `_headers` sets caching.
Cloudflare allows at most 25 MiB per file, so keep videos under that.

## What's where

- `img/` screenshots straight from the game. `img/legends/` are the sea legends' entrances, cropped from the clip recorder (`DI_QUICK=clips DI_CLIP=omens DI_HOOKS=0`).
- `video/` the trailer (640x360) and six vertical gameplay clips (540x960), re-encoded with `avconvert` to stay small.
- `fonts/` the game's own pixel fonts (Pixelify Sans, Silkscreen; both under the SIL Open Font License).

## New version out?

Search for `3.3.0` in `index.html` and replace it with the new number (download links and the label under the button).
