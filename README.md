# diasandre.com

Personal engineering blog and projects showcase for **André Dias** (`https://diasandre.com`).

## Stack

- **Framework:** [Astro 5](https://astro.build/) + TypeScript (strict)
- **Styling:** Tailwind CSS v4 + `@tailwindcss/typography` + `IBM Plex Mono`
- **Content:** Astro Content Collections (`src/content/blog/`, `src/content/projects/`) with Zod schemas & MDX support
- **Syntax Highlighting:** Shiki (dual light/dark themes at build time)
- **SEO & Syndication:** JSON-LD (`WebSite`, `Person`, `Article`, `BreadcrumbList`), dynamic PNG Open Graph images (`satori` + `@resvg/resvg-js`), RSS (`/rss.xml`), Sitemap, raw Markdown per post (`/[slug].md`), and `/llms.txt`
- **Visual CMS (no raw Markdown editing required):**
  - **Pages CMS** configured via `.pages.yml` (`https://app.pagescms.org`)
  - **Sveltia CMS** static admin available at `/admin`

## Commands

```bash
npm install     # Install dependencies
npm run dev     # Start local dev server (http://localhost:4321)
npm run check   # TypeScript & Astro diagnostics
npm run build   # Production build to dist/
npm run preview # Preview production build locally
```
