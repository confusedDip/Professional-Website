# Souradip Nath Academic Website

Personal academic website built with Next.js and ready to deploy on Vercel.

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
- `public/`: static assets such as the profile image, CV, and favicon
