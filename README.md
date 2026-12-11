# aMPV Vaccine Tracker

A public-source dashboard for avian metapneumovirus (aMPV) in poultry. The home page includes an interactive virus schematic and historical U.S. state reports. The catalog provides product cards, a comparison matrix and CSV export. The other tabs cover efficacy, vial inventory, cold-chain checks, diagnostics, regulations, subtype background and serology, historical detections, economic scenarios, biosecurity and U.S. outbreak publications. Print a report with up to six sections or export a scheduled appointment as an iCalendar file.

The dashboard uses system fonts. Calculator inputs, reports and calendar entries are processed in the browser. Dosing and economics open with editable example inputs.

## Local development

Requires Node.js 22 or newer.

```sh
npm ci
npm run dev
```

Open [the local tracker](http://localhost:3000). Run `npm run build` to produce the static site in `out/`.

## Maintain the catalog

Edit vaccine records in [app/data.ts](app/data.ts) and other reference data in [app/dashboard-data.ts](app/dashboard-data.ts). Record the date of the underlying evidence and explain any limits on the species or status of the product in its notes. Update the sources-checked date in [app/page.tsx](app/page.tsx) after reviewing the catalog. See the [initial source review](sources/2026-12-11.md).

## Deploy

The [Pages workflow](.github/workflows/pages.yml) uses the GitHub Actions publishing source and deploys on pushes to `main`. It reads the Pages base path when building so that Next.js assets resolve under a project site. The public site is available at [navduhan.github.io/ampv-vaccine-tracker](https://navduhan.github.io/ampv-vaccine-tracker/).
