# jci-tk-website

Public JCI Toul Kork site: React + Vite, served by a Cloudflare Worker (`worker/index.js`).

## What the Worker does
- `/visit` and `/visit/event` count visits and send them to the API.
- **Link cards.** When Telegram, Facebook, WhatsApp and similar apps fetch an event, news or project link, the Worker looks the
  item up in the API and writes its title, text and picture into the page's `<meta>` tags (`worker/preview.js`). People get the
  normal page. Links that carry a card:
  - `/events/<id>` and `/km/events/<id>`
  - `/news?open=<n>` and `/projects?open=<n>` (`n` is the story's place in the list, so a card can point at the wrong story
    if stories are added or removed after the link was shared)
  - Pictures that are not on Cloudinary, and SVG illustrations, fall back to the site's default card picture.
- The pages above must stay in `run_worker_first` in `wrangler.jsonc`, or the Worker never sees them.

## Uptime monitor
Point it at `https://jci-tk-admin.onrender.com/api/health/` (every 5 minutes). That address never touches the database, so it keeps
the web server awake without using Neon's free compute hours. `/api/health/?db=1` also checks the database.
