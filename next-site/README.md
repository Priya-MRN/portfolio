# Portfolio (Next.js)

Next.js 16 (App Router) · TypeScript · Tailwind CSS 4 · static export.

```bash
npm install
npm run dev        # http://localhost:3000, shows [EDIT: …] placeholders
npm run lint
npm run typecheck
npm run build      # writes the static site to out/ (placeholders removed)
```

## Editing content

All text lives in [`src/content/profile.ts`](src/content/profile.ts): profile, case studies,
diagrams, skills, experience, repos and recognition. Components only render it.

Unconfirmed facts are written as `"[EDIT: …]"`. They are highlighted in `npm run dev`
and dropped from the production build, so search for `[EDIT:` before publishing.

## Résumé and CV

`/resume` (2 pages) and `/cv` (4 pages) are built from the same content, with the
résumé/CV-only text in [`src/content/documents.ts`](src/content/documents.ts).
Experience bullets are shared: `points` appear in the portfolio and résumé, `detail`
only in the CV. After changing content, regenerate the PDFs (needs Chrome or Edge):

```bash
npm run build:all   # next build + PDFs into public/ and out/
```

## Contact form

The form sends email through [Web3Forms](https://web3forms.com). Create a free access
key for your inbox there, then put it in `.env.local` (see `.env.example`):

```bash
NEXT_PUBLIC_WEB3FORMS_KEY=your-access-key
```

The key is public by design (it can only send to the inbox it was created for). Without
it, the form opens the visitor's email app with the message filled in.

## Structure

```
src/app/            layout (fonts, metadata, theme script), page, og.png, robots, sitemap
src/content/        profile.ts (content) and types.ts
src/components/
  sections/         hero, work (case studies), expertise/experience/approach/open source, contact
  diagrams/         HTML system diagrams driven by content
  client/           the only client JS: theme toggle, nav (active section + mobile menu), copy email
  ui/               primitives and brand icons
src/lib/site.ts     base path, site URL, placeholder helpers
```

## Deploying

`out/` is plain static files. Two environment variables control URLs:

| Variable | Example | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | `https://priya-mrn.github.io/portfolio` | canonical and Open Graph URLs (this is the default) |
| `NEXT_PUBLIC_BASE_PATH` | `/portfolio` | needed when served from a sub-path such as GitHub Pages project sites |

For GitHub Pages at `priya-mrn.github.io/portfolio`:

```bash
NEXT_PUBLIC_BASE_PATH=/portfolio npm run build
```

then publish the contents of `out/` (add an empty `.nojekyll` file so `_next/` is served).
