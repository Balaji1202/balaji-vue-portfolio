# portfolio-vue

Twitter-inspired profile sites built with Vue. One codebase serves two sites, each from its own config:

| Site      | Live                                                         | Config                    |
| --------- | ------------------------------------------------------------ | ------------------------- |
| `balaji`  | [balajisv-vue.netlify.app](https://balajisv-vue.netlify.app) | `sites/balaji/config.ts`  |
| `zourney` | [zourney.netlify.app](https://zourney.netlify.app)           | `sites/zourney/config.ts` |

A React version of the same sites, kept in step for comparison, lives in [portfolio-react](https://github.com/Balaji1202/portfolio-react). My current site and writing are at [balajisv.vercel.app](https://balajisv.vercel.app).

## Stack

Vue 3 (`<script setup>`), TypeScript (strict), Vite, Pinia, Zod, vite-imagetools. Vitest and Vue Test Utils for unit tests, Playwright for browser tests. ESLint, Prettier, Husky and lint-staged keep the code consistent.

## Getting started

Needs Node 24 (see `.nvmrc`).

```bash
npm install
npm run dev:balaji     # or dev:zourney
```

## Editing a site

Everything a site shows lives in `sites/<site>/`:

- `config.ts`: profile, tweets, side-panel cards, navigation and contacts. Its shape is defined by the Zod schema in `sites/schema.ts`, so your editor autocompletes fields and the build fails with a clear message if something is missing or wrong.
- `assets/`: photos as `.jpg` or `.png`. Refer to them in the config by file name without the extension (`balaji-pic`). The build converts them to WebP, caps them at 1200px wide, and fails if the config names an image that isn't there.
- `favicon.svg`

Tweet `content` is HTML (`<br/>` for line breaks) and is rendered as written.

### Adding a site

1. Copy `sites/balaji` to `sites/<new-site>` and edit its config, images and favicon.
2. Register it in `sites/index.ts`.
3. Add `dev:<new-site>` and `build:<new-site>` scripts to `package.json`, and add the site to `build:all` and to `siteServers` in `playwright.config.ts`.

## Scripts

| Command                               | What it does                                                  |
| ------------------------------------- | ------------------------------------------------------------- |
| `npm run dev:<site>`                  | Dev server for one site                                       |
| `npm run build:<site>` / `build:all`  | Production build into `dist/<site>/`                          |
| `npm run preview:<site>`              | Serve a production build locally                              |
| `npm run validate`                    | Type check, lint, format check and unit tests                 |
| `npm test` / `npm run test:e2e`       | Unit tests / browser tests for both sites, desktop and mobile |
| `npm run lint:fix` / `npm run format` | Fix lint and formatting                                       |

Locally, the browser tests use your installed Google Chrome. Commits run lint-staged; pushes run the type check and unit tests.

## Project layout

```
sites/                  one folder per site, plus the shared schema and registry
build/site-plugin.ts    Vite plugin: picks the site, validates it, fills in page metadata and favicon
src/
  site.ts               the current site's config and its images
  stores/ui.ts          theme and the highlighted navigation section
  components/
    navigation/         left column
    main/               header, banner, profile
    tweet/              timeline cards, actions, coffee form, contact links
    extras/             right column cards and footer credit
    common/, icons/     shared pieces
e2e/                    Playwright tests
```

## Deployment

Each site is its own Netlify site, linked to this repository. `netlify.toml` holds the build settings; the only per-site setting is the `SITE` environment variable.

To link a Netlify site (once per site):

1. In Netlify, open the site, then **Site configuration → Build & deploy → Link repository**, and pick `Balaji1202/portfolio-vue`, branch `master`.
2. In **Site configuration → Environment variables**, add `SITE` = `balaji` (or `zourney`).
3. Trigger a deploy.

After that, every push to `master` deploys both sites, and every pull request gets a preview link for each. GitHub Actions runs the checks and browser tests on every pull request.

The coffee form on the `balaji` site uses Netlify Forms; submissions appear under **Forms** in that site's Netlify dashboard.
