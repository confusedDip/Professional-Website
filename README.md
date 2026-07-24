# Souradip Nath Academic Website

Personal academic website built with Next/Vinext and deployed as a static-style
Cloudflare Worker site.

## Content

Most editable site content lives under `app/data/`:

- `profile.ts`: bio, research interests, portrait, and social links
- `news.ts`: homepage news entries
- `publications.ts`: publications and paper links
- `service.ts`: service and reviewing roles
- `experience.ts`: experience timeline

Pages consume that data from `app/data/index.ts`, so content updates usually do
not require page layout changes.

## Development

```bash
npm install
npm run dev
npm run build
```

## Structure

- `app/`: pages, shared components, global CSS, and data files
- `public/`: static assets such as the profile image and favicon
- `worker/`: Cloudflare Worker entry point used by Vinext
- `build/`: Sites packaging helper
- `.openai/hosting.json`: Sites hosting metadata
