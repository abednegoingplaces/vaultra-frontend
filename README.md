# Vaultra Frontend

Private file storage in the browser: sign up, upload files (they go straight to Backblaze B2), see them sorted by category, download and delete.

**Live:** https://vaultra-frontend.vercel.app | **API:** [vaultra-backend](https://github.com/abednegoingplaces/vaultra-backend)

## Tech stack

| Part | Tool | Why |
| --- | --- | --- |
| Framework | **Next.js 16** (App Router) + **React 19** | Pages, routing and builds |
| Language | **TypeScript** | Types match the API's responses |
| Styling | **Tailwind CSS 4** + IBM Plex (bundled via `@fontsource`) | Consistent styling; fonts don't depend on Google at build time |
| Uploads | **XMLHttpRequest** to a presigned B2 URL | Shows a live progress bar; the file never passes through the API |
| Hosting | **Vercel** | Deploys on every push to `main` |

## How it works

```
Sign in  ──>  /auth/login on the API  ──>  token saved in localStorage
Upload   ──>  /files/request-upload   ──>  PUT file to B2 (progress bar)  ──>  /files/{id}/confirm
Download ──>  /files/{id}/download    ──>  short-lived B2 link opens in a new tab
```

## Folder map

```
src/
  app/
    layout.tsx             # site-wide metadata (title template, Open Graph, JSON-LD), fonts, AuthProvider
    page.tsx               # public intro: what Vaultra is, how it works, limits
    login/ signup/         # the sign-in form (shared AuthForm component)
    files/                 # the dashboard (noindex): tabs, upload, download, delete, delete account
    privacy/ terms/        # legal pages
    robots.ts sitemap.ts   # crawler rules and sitemap
    opengraph-image.tsx    # share card for links posted on WhatsApp, X, LinkedIn
    icon.svg not-found.tsx
  components/              # Logo, AuthForm, SiteFooter, LegalPage
  lib/
    api.ts                 # the ONLY place that calls the API (types, token storage, upload)
    auth.tsx               # signed-in user state: login, signup, logout
    site.ts                # site URL, name and description used by metadata
```

## Run it locally

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000. The B2 bucket already allows uploads from `localhost:3000`.

## Checks

```bash
npm run lint
npm run build
```

## Notes

- The API runs on Render's free plan and sleeps when idle, so the first request after a while can take up to a minute.
- Max upload size is 100 MB per file (set on the API with `MAX_FILE_SIZE_BYTES`).
- The B2 bucket's CORS rules must list this site's address, or browser uploads fail.
