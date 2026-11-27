# ganinw.dev

Personal portfolio and resume of Gan Mongklakorn — a single-page Next.js site.

## Editing content

Everything shown on the page (experience, projects, skills, awards, contact) lives in
[`data/profile.js`](data/profile.js). Edit that file; no JSX changes are needed.

## Development

```bash
npm install
npm run dev     # http://localhost:3333
npm run build && npm start
```

## Structure

- `pages/index.js` — composes the sections
- `components/` — one file per section, plus `Marquee`, `Shapes`, `Reveal`, `Icons`
- `styles/globals.css` — all styling (design tokens at the top)

## Deploy

`cloudbuild.yaml` builds the `Dockerfile` and deploys it to Cloud Run (`asia-east1`, port 3333).
