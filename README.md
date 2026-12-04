# NO THINK

A lightweight, bilingual (English/Korean) decision helper that runs as a static website. No build step, account, or dependency install is required.

## Run locally

Serve this directory with any static web server, for example:

```sh
python3 -m http.server 8000
```

Then open `http://localhost:8000`.

## Recommendation API (optional)

The app has a built-in recommendation catalog and works without an API. To use a recommendation service, define `window.DECIDER_API_URL` before `app.js` loads (for example, in a small deployment-specific script). The app sends a `POST` request with JSON:

```json
{
  "category": "eat",
  "prompt": "Something quick for dinner",
  "preferences": ["korean"],
  "language": "en",
  "previousResult": null
}
```

Return JSON with `title`, `emoji`, `reason`, and `action` strings. Keep any API credentials on the server; do not put secrets in this static app.
