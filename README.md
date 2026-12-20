# Navadurga: nine forms of Maa Durga

A frontend-only Angular portal about the nine forms of Maa Durga worshipped in Navratri (Navadurga) and nine famous Devi temples and Shakti Peeths. There is no backend, database, API key or server-side code. All content lives in local TypeScript data files.

## Please read first: images

**Images are now wired into the project.** The hero, all nine Navadurga forms, and all nine temple cards use image URLs from Wikimedia Commons. The source links are documented in [IMAGE-SOURCES.md](IMAGE-SOURCES.md).

- Images are defined centrally in `src/app/data/image-assets.data.ts` with descriptive alt text and source metadata.
- The browser needs an internet connection to load the Commons images. Core page content remains local and does not depend on an API.
- Wikimedia file redirects may change or occasionally fail; the existing image component shows a clear fallback instead of breaking the layout.
- Check each source page for its exact licence and attribution requirements before publishing. For offline use, save the images under `public/images/` and change the corresponding `src` values to local paths.

See [Adding or replacing images](#adding-or-replacing-images).

## Technology

| Area | Choice |
| --- | --- |
| Framework | Angular 21 (standalone components, signals, new control flow), TypeScript strict mode |
| UI | Angular Material 21 (toolbar, menu, form fields, dialog, snack bar, select, toggle, progress bar, buttons, icons) |
| Layout | Bootstrap 5.3 (grid and display utilities only) |
| Styling | SCSS with shared tokens in `src/styles/_tokens.scss` |
| Routing | Angular Router, lazy-loaded pages, route resolvers |
| Reactive code | RxJS for debounced search and filter inputs |
| Tests | Vitest through `ng test` (Angular 21 default) |
| Fonts and icons | Self-hosted through npm: Mukta, Yatra One, Tiro Devanagari Hindi, Material Icons |

Bootstrap and Material are kept apart: Bootstrap handles the grid and responsive utilities, Material handles interactive components.

## Prerequisites

- Node.js `^20.19`, `^22.12` or `>=24`
- npm 10 or newer

## Install and run

```bash
npm install
npm start            # dev server at http://localhost:4200
npm run build        # production build into dist/navratri-navadurga
npm test             # unit tests (watch mode); use `npx ng test --watch=false` for one run
npm run check:images # lists which image files are still missing
```

If `npm install` stops with an error such as `Cannot read properties of null (reading 'edgesOut')`, run `npm cache clean --force` and then `npm install --legacy-peer-deps`.

### How Material and Bootstrap are configured

Already done in this project, so you do not need to run `ng add`. For reference:

- `angular.json` lists `bootstrap.min.css`, the Material Icons stylesheet and the font stylesheets under `styles`.
- `src/styles.scss` applies the Material 3 theme with `mat.theme(...)` using a red primary and orange tertiary palette, then maps the Material colour roles to the site palette.
- Packages: `@angular/material`, `@angular/cdk`, `bootstrap`, `material-icons`, `@fontsource/mukta`, `@fontsource/yatra-one`, `@fontsource/tiro-devanagari-hindi`.

## Folder structure

```
src/
  app/
    core/
      services/       devi, temple, gallery and feedback services
      resolvers/      route resolvers that look up a Devi or temple from :slug
      utils/          search helpers
    data/             all static content (Devi, temples, image paths)
    models/           TypeScript interfaces and types
    pages/            home, devi-list, devi-detail, temples, temple-detail,
                      about-navratri, gallery, contact, not-found
    shared/components navbar, footer, page-header, devi-card, temple-card,
                      asset-image, image-gallery, image-viewer-dialog
    app.config.ts     providers
    app.routes.ts     routes
  styles/             SCSS tokens and mixins
  styles.scss         global theme and base styles
public/
  images/
    hero/             maa-durga.jpg
    navadurga/        one file per Devi
    temples/          one file per temple
scripts/check-images.mjs
```

Angular 21 names component files `home.ts`, `home.html`, `home.scss` (no `.component` suffix). Static files go in `public/` rather than the older `src/assets/`, and are served from the site root, which is why image paths look like `images/navadurga/shailputri.jpg`.

## How the static data works

- `src/app/data/navadurga.data.ts` holds the nine Devi records (`Devi` in `models/devi.model.ts`).
- `src/app/data/temples.data.ts` holds the nine temples (`Temple` in `models/temple.model.ts`).
- `src/app/data/image-assets.data.ts` holds every image path and alt text.
- Services read these arrays. Pages receive their Devi or temple through a route resolver (`/devi/:slug`, `/temples/:slug`), which sends unknown slugs to the not-found page.
- Search and filtering run in the services (`DeviService.search`, `TempleService.filter`) and are unit tested.
- The feedback form stores entries in `localStorage` only. Nothing is sent anywhere, and the page says so.

## Adding or replacing images

1. Open the relevant source page in `IMAGE-SOURCES.md` and review the image licence and attribution requirements.
2. For offline use, download a permitted image as a JPG, ideally around 1200 px on the long side, and keep its file size reasonable.
3. Copy it to `public/images/navadurga/` or `public/images/temples/`, then change `src` in `image-assets.data.ts` to the matching local path.
4. Keep the author, source, licence, and source URL in the `credit` object:

   ```ts
   shailputri: {
     src: 'images/navadurga/shailputri.jpg',
     alt: '...',
     credit: { author: '...', source: 'Wikimedia Commons', license: 'CC BY-SA 4.0', url: 'https://...' },
   },
   ```

5. Run `npm run check:images` to see what is still missing.

The current image references are external Wikimedia Commons URLs, so online access is needed to display them. Local files are more reliable for offline demos and portfolio deployment.

## Adding a new temple

1. Add a key and image entry for it in `TEMPLE_IMAGES` in `image-assets.data.ts`.
2. Add an object to the `TEMPLES` array in `temples.data.ts`. Use a unique `slug`; it becomes the URL.
3. Fill in only facts you have checked. Leave `officialLink` out rather than guess one. Write `mapsQuery` as name, town and state.
4. The listing, filters, detail page and gallery pick it up automatically. `data-integrity.spec.ts` checks for duplicate slugs and missing fields.

## Accuracy notes and what was not verified

Please review these before publishing.

- **Content** was written from widely known Puranic and popular tradition. Stories are labelled as tradition, not history. Mantra verses are the commonly recited dhyana verses; have a priest or a printed edition check spelling before formal use.
- **Day colours** use the 2025 Sharad Navratri sequence as an example. Real colours depend on the weekday each year and on region, and the site says so.
- **Local Devi shrines** listed on the Devi pages (outside Varanasi's well-known Nava Durga circuit) come from local tradition and are flagged "confirm before travel". I could not check them against live sources.
- **Temple facts** (districts, nearest stations and airports, festivals, approximate dates and distances) are from general knowledge. Postal addresses are deliberately not included. "Get directions" links search Google Maps by name and town.
- **External links** (shrine board and state tourism home pages) were not opened, because the build environment had no general internet access. Please click each once.
- **Not tested in a real browser.** The environment had no browser, so layouts and visual design were not checked on screen. Production build, strict TypeScript compilation and 52 unit and route tests pass. Please open it on desktop and mobile and adjust spacing as you like.
- **Initial bundle** is about 820 kB raw (about 172 kB transferred), mostly Bootstrap and Material CSS. The budget warning was raised to 1 MB for that reason.

## Tests

`npx ng test --watch=false` runs:

- `devi.service.spec.ts`, `temple.service.spec.ts`: lookup, neighbours, search and filters
- `resolvers.spec.ts`: route-based lookup and redirect to not-found
- `search.spec.ts`: matching helpers, including Devanagari
- `contact.spec.ts`: form validation, local save and error display
- `asset-image.spec.ts`: loading skeleton and missing-image fallback
- `app.routes.spec.ts`: every page, all nine Devi and nine temples render, invalid URLs reach not-found
- `data-integrity.spec.ts`: unique slugs and days, complete records, no premature photo credits

## Troubleshooting

- **Image fallback appears:** check the internet connection and the image source link in `IMAGE-SOURCES.md`, or switch that image to a local asset.
- **Fonts look wrong:** run `npm install` again so the `@fontsource` packages are present.
- **`ng` not found:** use `npx ng ...` or the npm scripts.
- **Port 4200 in use:** `npx ng serve --port 4300`.
- **Refreshing a deep link gives 404 when hosted:** configure your host to serve `index.html` for unknown paths (single-page app fallback).
