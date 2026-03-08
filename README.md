# Bingyao Wang Technical Portfolio

Modern technical portfolio built with Next.js, TypeScript, and Tailwind CSS.

## Stack

- Next.js (App Router)
- React + TypeScript
- Tailwind CSS
- Static export support for GitHub Pages
- Vercel-ready deployment

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Production Build

```bash
npm run build
```

The app is configured with `output: "export"` in `next.config.ts`, so build output is static and deployable.

## Deploy to Vercel

1. Push this repo to GitHub.
2. Import the repo into Vercel.
3. Use defaults (`npm run build`, output handled by Next.js).

## Deploy to GitHub Pages

1. Build static files:

```bash
npm run build
```

2. Publish the `out/` directory to GitHub Pages (for example via GitHub Actions or `gh-pages`).
3. `next.config.ts` already handles `basePath`/`assetPrefix` for GitHub Actions builds.

## Content Editing Guide

Most site content is centralized in:

- `src/content/portfolio.ts`

Edit here to update:

- Hero intro and links
- About copy
- Experience entries
- Featured projects
- Publications
- Skill groups
- Navigation labels

## Structure

- `src/app/layout.tsx` - global metadata and shell setup
- `src/app/page.tsx` - page assembly
- `src/components/header.tsx` - sticky nav + mobile menu + dark mode toggle
- `src/components/sections/*` - reusable sections (hero/about/experience/projects/publications/skills/contact)
- `src/components/ui/*` - shared UI helpers (`section`, `reveal`, `theme-toggle`)
- `src/app/globals.css` - Tailwind layers and global styles

## Notes

- Resume button points to `/resume.pdf`. Add your latest resume at `public/resume.pdf`.
- Update `metadataBase` and canonical URLs in `src/app/layout.tsx` if your final domain changes.
