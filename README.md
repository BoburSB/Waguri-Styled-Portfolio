# Boburjon Portfolio

This repository contains a static React portfolio that can be run locally, pushed to GitHub, or imported into Vercel. The project uses Vite and keeps the homepage as a single client-side experience, so no database, backend server, API keys, or environment variables are required for the current site.

## Run locally

Install Node.js 22 or newer. After extracting the ZIP, open a terminal in the project folder and run:

```bash
npm run dev
```

The first run automatically installs dependencies if `node_modules` is missing. Vite will print the local URL, normally `http://localhost:3000`.

For a production-style local check, run:

```bash
npm run verify
npm run preview
```

`npm run verify` runs the TypeScript check and creates the static production build in `dist/public`. `npm run preview` serves that build locally.

## Push to GitHub

Create an empty repository on GitHub, then run the following commands from the extracted project folder. Replace the placeholder URL with your own repository URL.

```bash
git init
git add .
git commit -m "Initial Boburjon portfolio"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
git push -u origin main
```

The repository intentionally excludes `node_modules`, build output, local environment files, logs, and Manus-only project metadata through `.gitignore`.

## Import into Vercel

In Vercel, choose **Add New → Project**, import the GitHub repository, and keep the detected Vite settings. The included `vercel.json` already defines the install command, build command, output directory, and SPA rewrite needed for client-side navigation. Every push to the selected production branch can then trigger a new deployment.

The current site references the supplied hero artwork from `client/public/assets/boburjon-hero-mint.jpg`, which is included in the repository so the hero remains available on GitHub, Vercel, and other static hosts without a separate asset service.

## Add a custom domain later

After the Vercel project is live, open the project’s **Settings → Domains** panel, add the domain, and follow the DNS records Vercel provides at your registrar. Keep the GitHub repository connected so future pushes continue to deploy to the same domain.

## Project commands

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start local development; installs dependencies on the first run. |
| `npm run verify` | Run TypeScript validation and a production build. |
| `npm run verify:handoff` | Test npm ci, extracted-project dev startup, and homepage serving in a temporary copy. |
| `npm run build` | Build the static Vite output for Vercel or another static host. |
| `npm run preview` | Preview the production build locally. |
| `npm run format` | Format the project with Prettier. |

## Notes

The vinyl player uses the supplied YouTube video ID `ES9oYbzYCh8` through YouTube’s embed API. Browser autoplay policies mean playback begins only after the visitor presses the record. The site does not download or redistribute the audio.

## References

- [Vite static deployment guide](https://vite.dev/guide/static-deploy.html)
- [Vercel Vite deployment documentation](https://vercel.com/docs/frameworks/frontend/vite)
- [Vercel custom domains documentation](https://vercel.com/docs/domains/working-with-domains)
