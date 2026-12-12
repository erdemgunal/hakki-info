# hakki.info

My personal site: a single page in English (`/`) and Turkish (`/tr`).
It is kept deliberately small so it needs almost no maintenance.

## How it works

- **Content** lives in `content/` as frontmatter-only `.mdx` files:
  - `resume.mdx`: profile, about, experience, education, languages, skills
  - `projects/*.mdx`: one file per project (problem / solution / result can be a paragraph or a bullet list)
  - `tr/`: Turkish translations. Only translated fields are needed; anything missing falls back to English.
  - `privacy.mdx`: privacy policy (English only)
- **Code** is a handful of server components in `src/components/site/` and plain CSS in `src/app/globals.css`.
  No UI library, no CSS framework, one dark theme, nothing fixed or sticky.
- **Hosting:** Vercel. Node 22 or newer (see `engines` in `package.json`).

## Commands

```bash
npm ci          # install exact versions from package-lock.json
npm run dev     # http://localhost:3000
npm run build   # production build
npm run lint
```

Use npm only (no pnpm/yarn): the lockfile and `overrides` are npm's.
