# mly.design

The current design of [mlydesign.gr](https://www.mlydesign.gr), replacing the previous
version. It keeps the brand's palette, logo, fonts and content, but changes the layout,
typography and interaction. The comparisons below ("Live site") refer to that previous
version.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check + production build into dist/
npm run lint
```

## Deployment

This version is the live site at [www.mlydesign.gr](https://www.mlydesign.gr). It is
deployed by Vercel from `main` (the domain's DNS is also managed by Vercel), and the
bare `mlydesign.gr` redirects to `www`. `vercel.json` sends every path to `index.html`
so the client-side routes (`/`, `/about`, `/sites`) work on reload.

## What's the same as the live site

- **Palette.** Black, `#9370db` purple (plus its dark and deep variants), white and
  muted greys, gold review stars. The glow tokens (`--glow-core` → `--glow-edge`)
  are sampled from the live hero image.
- **Brand assets.** Logo, every project image and site screenshot.
- **Content.** The EN/GR copy and the EN/GR switch. The service names (Branding, Logo,
  Print, Packaging, Web-Design/Development) stay in English in both languages; only
  the Services section title is reworded ("Made to Measure" / "Στα μέτρα σας").
- **Back-ends.** The same Formspree contact form and Supabase reviews table.
  Submissions from this version go to the live inbox and review queue.

## What's different

| | Live site | This version |
|---|---|---|
| Type | Courier New everywhere | Same: Courier New for headings and text, capitals on section titles |
| Hero | Centred line under a purple arc photo | Same composition as the live site, but the arc photo is resized from 13 MB to ~360 KB (desktop) / ~250 KB (mobile crop) |
| Order | Services → Projects → Reviews | **Work first**, then Services, then Reviews |
| Nav | Burger only | Visible top nav with scroll-spy, hide-on-scroll, progress line; full-screen menu on mobile |
| Work | Uniform 3-col grid, text filters | Mixed-size grid (featured 2×2 tiles), filter chips with counts, hover captions |
| Detail view | Fixed modal | Case-study viewer: scrolls the tall brand boards, prev/next, keyboard (← → Esc) |
| Services | Full-width list, capital titles, paper-tape note | Sticky split layout, mixed-case titles; a project preview that follows the hovered row (and steps through on its own); each row opens the matching filter in the grid |
| Reviews | 3-card carousel + open form | One featured quote with auto-advance, average rating, collapsible form |
| Websites | Plain cards | Screenshots in browser-window frames |
| Footer | Logo + socials | "Let's make it visible." CTA with a (static, CSS-drawn) eclipse rising behind it |
| Cursor | Purple trail | Ring that turns into a "View" badge over projects |

No web fonts are downloaded on desktop: Courier New is used from the system, with
the bundled copy in `public/fonts/` as a fallback for devices that lack it.
Motion respects `prefers-reduced-motion`.

## Where things live

- `src/index.css`: tokens, fonts, shared utilities (`.label`, `.display`, `.pill`, `.grain`)
- `src/data/translations.ts`: all EN/GR strings
- `src/lib/`: config (contact, endpoints), data loading and filtering, hooks
- `src/components/`: one folder per section/component, each with a CSS module
- `public/JSON/portfolio.json`: project list (adds a `title` field to the live data)
