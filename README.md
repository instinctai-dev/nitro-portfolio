# Mohamed Nitro, portfolio

Next.js, TypeScript and GSAP. The opening, the moving ground and the letters in the footer are drawn with plain WebGL2.

Built on the visual language of a Next.js portfolio that Mohamed sent as a reference. None of that site's content, images, letters or files are in this repository: the words, the projects, the captures, the mark and the colours are his own.

## Run it

```
npm install
npm run dev
```

Then open http://localhost:3000. `npm run build` makes the production version, `npm start` serves it.

## Where everything lives

| What | Where |
| --- | --- |
| Name, email, links, skills, smaller builds | `lib/site.ts` |
| The projects and their pages | `lib/projects.ts` |
| The MN mark (a point list on a 44 by 18 grid) | `lib/mark.ts` |
| Colours of the light and dark look | the top of `app/globals.css`, and the ground in `components/land.ts` |
| Project captures | `public/work/` (1600 by 1000) |

## The mark

`lib/mark.ts` holds two point lists, M and N, on a 44 by 18 grid. Every edge is straight or at 45 degrees, so the opening wall, the logo in the header and `app/icon.svg` all read the same shape.

## Add a project

1. Put its capture in `public/work/`, 1600 by 1000.
2. In `lib/projects.ts`, copy an entry and change it. Its page at `/work/<slug>` is made by itself.
3. `featured: true` gives it a full card on the home page. Without it, the project is listed under "More builds".
4. `look` holds its colours: `bg` and `fg` for the card, `glow` for the light it throws on the ground. Set `dark: true` when `bg` is a dark colour.
5. If the product is not live, say so in `kind` (the demos here read "…, demo") and do not give it a `live` link.

## Good to know

- The opening plays once per browser session, on the home page only. To see it again, open the site in a new tab. People who ask their system for less motion never see it.
- "Start a project" writes a message and opens WhatsApp or the mail app with it. The site stores nothing.
- When the site has its own domain, set `NEXT_PUBLIC_SITE_URL` to it. On Vercel the address is picked up by itself.
- Fonts: DINish and Hubot Sans, both SIL Open Font License (`app/fonts/`). Logos: simple-icons (CC0) and devicon (MIT).
