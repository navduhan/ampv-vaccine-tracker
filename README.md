# aMPV Vaccine Tracker

A searchable public-source catalog for avian metapneumovirus (aMPV) vaccines and U.S. regulatory pathways. Filter by subtype, poultry species or regulatory status, select up to four records for comparison, and export the filtered records with their sources.

## Local development

Requires Node.js 22 or newer.

```sh
npm ci
npm run dev
```

Open [the local tracker](http://localhost:3000). Run `npm run build` to produce the static site in `out/`.

## Maintain the catalog

Edit the records and source links in [app/data.ts](app/data.ts). Record the date of the underlying evidence and explain any limits on the species or status of the product in its notes. Update the sources-checked date in [app/page.tsx](app/page.tsx) after reviewing the catalog. See the [initial source review](sources/2026-12-11.md).

## Deploy

The [Pages workflow](.github/workflows/pages.yml) uses the GitHub Actions publishing source and deploys on pushes to `main`. It reads the Pages base path when building so that Next.js assets resolve under a project site. The public site is available at [navduhan.github.io/ampv-vaccine-tracker](https://navduhan.github.io/ampv-vaccine-tracker/).
