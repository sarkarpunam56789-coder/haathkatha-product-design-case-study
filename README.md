# HaathKatha: product design case study

A single-page, responsive case study of **HaathKatha** (Every hand has a story.), a platform connecting Indian artisans and customers.

- Live product: https://hathakatha.vercel.app/
- Product repository: https://github.com/sarkarpunam56789-coder/HathaKatha
- Portfolio: https://punam-portfolio-nextjs.vercel.app/

Stack: React 18, Vite 5, TypeScript, Tailwind CSS 3, Lucide icons. No other runtime dependencies.

## Run locally
```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check + production build to dist/
npm run preview
```

## Replacing the image placeholders
Every dashed placeholder shows the exact file name it expects. Drop an image with that name into `src/assets/screens/` (png, jpg or webp) and it replaces the placeholder automatically. No code changes are needed.

| File name | Used in |
|---|---|
| `01-home-desktop` | Hero and Section 09 |
| `02-explore-desktop` ... `10-enquiries-desktop` | Section 08 (see `src/sections/08-Solution.tsx`) |
| `01-home-tablet`, `01-home-mobile`, `04-product-desktop`, `04-product-tablet`, `04-product-mobile` | Section 09 |
| `prototype-home`, `prototype-product`, `prototype-dashboard` | Section 07 |
| `logo-staggered-weave`, `logo-woven-block`, `logo-looped-thread` | Section 07 (already included) |

Keep each image under about 300 KB. Capture screens at 1440px (desktop), 820px (tablet) and 390px (mobile) wide.

## Before you publish
- **Image rights:** the product's photographs came from Google Images with unverified usage rights. Replace them with images you own or have licensed before capturing screenshots.
- **Your voice:** the learnings, decision rationale and logo rationale are drafts. Edit them in `src/sections/`.
- **Sources:** I read some sources (S2, S3, S5, S6, S7, S9, S12) only as search excerpts and one (S10) is a third-party blog. Open each and confirm the wording before publishing. Section 02 cites S4 and S8 for story emphasis; re-check S8 or swap in S11.
- **Honesty:** the case study states that no user testing or primary research was done. Keep that true.

## Deploy
1. Create a new GitHub repository named `haathkatha-product-design-case-study`, then `git init`, `git add .`, `git commit -m "Initial commit"` and push.
2. In Vercel choose Add New, then Project, import the repository, keep the Vite preset (build `npm run build`, output `dist`) and click Deploy.

## Structure
```
src/sections/    the ten sections (01 to 10)
src/components/  Section, Placeholder, Diagrams, Header
src/lib/links.ts links, section list, stage names
src/assets/screens/  put your images here
```
