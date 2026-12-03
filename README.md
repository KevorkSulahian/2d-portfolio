# Kevork Sulahian · 2D portfolio

An interactive pixel-art portfolio: walk around my room to learn about my work, or skip straight to the quick resume.

**Live:** https://kevorksulahian.github.io/2d-portfolio/

Built with [Kaboom.js](https://kaboomjs.com/) and Vite. The engine setup and art are based on [jSLegendDev](https://github.com/JSLegendDev)'s 2D portfolio template (tileset: "Happy Little Adventure" by Momen).

## Run locally

```bash
npm install
npm run dev      # http://localhost:5173/2d-portfolio/
npm run build    # production build in dist/
npm run sync     # refresh latest HF articles + GitHub repos into src/feed.json
```

## Where things live

| What | File |
|---|---|
| Resume, projects, research, in-game dialogue text | `src/resume.js` |
| Latest articles and repos (auto-updated in CI) | `src/feed.json`, `scripts/sync-feed.mjs` |
| Game: movement, camera, objects | `src/main.js` |
| Dialogue box and resume panel | `src/utils.js`, `src/style.css` |
| Robot arm sprite (pixel grid) | `src/robot.js` |
| Map layout and collision boxes (made in Tiled) | `public/map.json`, `public/map.png` |
| Public resume PDF (phone number removed) | `public/Kevork-Sulahian-Resume.pdf` |
| Site URL, base path, analytics | `.env` |

To add an interactive object, give its collision box a name in `public/map.json` (the `boundaries` layer) and add a matching entry in `dialogueData` in `src/resume.js`.

## Deploying

Every push to `main` builds and deploys to GitHub Pages (`.github/workflows/deploy.yml`). The workflow also runs every Monday so new articles and repos appear without a commit.

## Custom domain

1. Buy a domain and add DNS records pointing it at GitHub Pages ([guide](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site)).
2. In `.env`, set `BASE_PATH=/` and `VITE_SITE_URL=https://your-domain`.
3. Create `public/CNAME` containing just the domain, e.g. `kevork.dev`.
4. In the repo's **Settings → Pages**, enter the domain and enable **Enforce HTTPS**.

## Analytics (optional)

Uses [GoatCounter](https://www.goatcounter.com/): free for personal sites, no cookies, no personal data.
Sign up, then set `VITE_GOATCOUNTER_CODE` in `.env` to your site code (the `xyz` in `xyz.goatcounter.com`).
Besides page views it records events like `resume-opened` and `object/pc`, so you can see whether visitors play or go straight to the resume.
