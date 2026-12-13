# kusznirski.com

Personal site and notes in English, Polish and Ukrainian. Built with [Astro](https://astro.build), deployed to GitHub Pages.

## Run locally

```bash
npm install
npm run dev
```

`npm run check` type-checks the project, `npm run build` writes the static site to `dist/`.

## Write a note

Each note is a folder in `src/content/notes/`; the folder name is the URL slug. Inside, one file per language: `en.md`, `pl.md`, `uk.md` (or `.mdx`). A note does not need all three; lists fall back to the language it exists in.

```markdown
---
title: 'Note title'
description: 'One or two sentences, shown as the abstract and on lists.'
pubDate: 2026-12-01
no: 2
---
```

`no` is the note number shown in the header and on lists; all translations of a note share it and no two notes may use the same one. `updatedDate` is optional. Second-level headings are numbered and collected into a table of contents.

## Figures

`.mdx` notes can use three components without importing them.

```mdx
<Figure caption="Pass rate by configuration, percent.">
<Bars unit="%" max={100} rows={[{ label: 'baseline', value: 61.2 }, { label: 'variant', value: 52.4, mark: true }]} />
</Figure>

<Callout label="caveat">One thing the reader must not miss.</Callout>
```

`Figure` numbers itself and accepts anything: a `Bars` chart, a fenced `text` block with a plain-text diagram, an inline SVG drawn with `currentColor`, or an image.

## Drafts

`src/content/drafts/` has the same layout, is ignored by git and shows up only in `npm run dev`, marked as a draft. Move the folder to `src/content/notes/` to publish.

## Deploy

Every push to `main` builds the site and publishes it through GitHub Actions.
