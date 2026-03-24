# MyVideoPlayer

Video portfolio site built with [Vite](https://vitejs.dev/).

## Development

```bash
npm install
npm run dev
```

Open the URL shown in the terminal (usually `http://localhost:5173`).

## Production build

```bash
npm run build
npm run preview
```

The `dist/` folder is static and can be deployed anywhere.

## Deploying on Vercel

1. Push this repo to GitHub (or GitLab/Bitbucket).
2. Import the project in [Vercel](https://vercel.com/).
3. Use the defaults: **Framework Preset** = Vite, **Build Command** = `npm run build`, **Output Directory** = `dist`.

Static files live under `public/` and are served at the site root (`/images/...`, `/video/...`), so paths do not change between local dev and production. If you replace media in the top-level `images/`, `video/`, or `posters/` folders, copy the updated files into the matching `public/` subfolders so the build stays in sync.

## Git

Initialize when ready:

```bash
git init
git add .
git commit -m "Initial commit"
```

Add a remote and push per your hosting workflow.
