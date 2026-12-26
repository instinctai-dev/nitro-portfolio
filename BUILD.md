# BUILD

## What it needs

- Node 20 or newer. It was written and type-checked against Node 22 (v22.24.0).
- npm, with `package-lock.json` (lockfile version 3) committed. There is no `pnpm-lock.yaml` in the repository on purpose: if you use pnpm or yarn, delete `package-lock.json` first and commit the lockfile you get, so the tree has exactly one.
- No environment variables are needed to build. `NEXT_PUBLIC_SITE_URL` is optional and only sets the absolute URLs in the metadata; on Vercel the production URL is picked up automatically.

## Commands

```
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm start          # serve the production build
npm run lint
npm run typecheck
```

## Known good

- next 16.5.3, react 19.3.1, react-dom 19.3.1, gsap 3.15.1, @gsap/react 2.1.2, @vercel/analytics 2.0.1.
- TypeScript 5.9.3, eslint 9.39.5, eslint-config-next 16.5.3.

## Things that will look broken if they are not there

- `public/work/*` — eleven 1600x1000 captures, one per project. `lib/projects.ts` names them; a missing file is a broken card.
- `public/portrait.webp` — 1000x914, the hero card.
- `public/intro/wall.webp` and `public/intro/wall-mn.webp` — the opening wall and the same wall with the MN letters standing on it. They are 860x2000 and must stay on the same block grid as `lib/mark.ts` (46.67 blocks across), or the flat fallback stops lining up.
- `app/fonts/*` — DINish and Hubot Sans, both OFL.

## Where it is live

- https://instinctai-dev.github.io/nitro-portfolio/ , published from `main` by `.github/workflows/pages.yml`.
- The site lives under a project path there, so the workflow sets `NEXT_PUBLIC_BASE_PATH=/nitro-portfolio`; the build turns that into `basePath` and `assetPrefix`, and every picture path in the code is prefixed with it. Build it without that variable for a domain root.
- Checked in a browser at 1440 and at 390 wide, on the home page and on a project page.
