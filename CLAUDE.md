# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project layout

Monorepo with two independent npm workspaces:

- `backend/` — NestJS 11 (TypeScript) HTTP API. Boilerplate scaffold: `AppModule` registers `AppController` → `AppService`; `bootstrap()` in `src/main.ts` listens on `process.env.PORT ?? 3000`. No additional modules, providers, or persistence layers have been added yet.
- `frontend/` — React 19 + TypeScript + Vite 8 + Tailwind CSS 4 SPA for **The World School, Washim** (CBSE school marketing site at `theworldschoolwashim.edu.in`).

CI (`/.github/workflows/main_world-school.yml`) only builds and deploys `frontend/` to Azure Web App `world-school`, served as a Vite SPA via `pm2 serve --spa`. The backend is not part of the deploy pipeline.

## Frontend architecture

- Single SPA, client-side only — all content is static React components; there are no API calls to the backend today.
- Entry: `src/main.tsx` mounts `App`; global styles in `src/index.css` + `src/App.css`.
- Routing: `src/App.tsx` defines all routes inside a `BrowserRouter`, wrapped with a `ScrollToTop` helper that resets `window.scrollTo(0,0)` on every `pathname` change. Layout is fixed: `Navbar` → `<Routes>` → `Footer` + `FloatingWidgets` + `CookieConsent`.
- Routes: `/`, `/about`, `/academics`, `/facilities`, `/admissions`, `/gallery`, `/achievements`, `/events`, `/transport`, `/career`, `/contact`, dynamic `/desk/:id`, plus `NotFound` on `*`.
- Shared chrome lives in `src/components/` (Navbar, Footer, FloatingWidgets, CookieConsent).
- Page modules in `src/pages/` — one file per route above; `Desk.tsx` reads the `:id` param and looks up profile data from `src/data/staff.ts`.
- Static assets and brand imagery live under `src/assets/` and `public/` (PDFs, photo galleries, AI-generated staff headshots).
- UI libraries: `framer-motion` for animation (`motion`, `AnimatePresence`) and `lucide-react` for icons — reuse these rather than adding alternatives.
- Gallery (`src/pages/Gallery.tsx`) merges two sources: `import.meta.glob` over `src/assets/gallery-*` / `gallary-*` (misspelling intentionally matched), and `public/gallery-XX.jpg` files listed in the hardcoded `publicGalleryIds` array. Adding a public gallery photo requires appending its ID there; captions come from the `knownMetadata` map keyed by ID.
- `index.html` carries SEO meta, Open Graph / Twitter cards, Schema.org JSON-LD (`School` type), and two Google Fonts (Outfit + Inter). Verification placeholders (`google-site-verification`, `msvalidate.01`, `facebook-domain-verification`) use `YOUR_*_KEY_HERE` tokens — replace with real keys before marketing campaigns.
- Vite config: `@vitejs/plugin-react` + `@tailwindcss/vite`; default dev port 5173.

## Backend architecture

- Standard NestJS CLI layout (`src/`, `test/`). Tests use Jest 30 with `ts-jest`; unit specs sit next to source as `*.spec.ts`, e2e specs in `test/` driven by `test/jest-e2e.json` with Supertest.
- Prettier config: `backend/.prettierrc`. ESLint: `backend/eslint.config.mjs` (flat config, `typescript-eslint` type-checked, Prettier integration).
- No database, no env config module, no global pipes/filters set up yet — anything beyond the default `getHello()` endpoint is greenfield.

## Common commands

Run from the directory of the workspace, not the repo root (there is no root `package.json`).

Frontend (`frontend/`):

```bash
npm install
npm run dev        # Vite dev server with HMR (http://localhost:5173)
npm run build      # tsc -b && vite build → dist/
npm run preview    # serve the built dist/ locally
npm run lint       # oxlint (config: frontend/.oxlintrc.json)
```

The frontend has no test runner; `npm run build` (which runs `tsc -b`) is the type-check gate CI relies on.

Backend (`backend/`):

```bash
npm install
npm run start:dev   # nest start --watch
npm run start       # nest start (no watch)
npm run start:prod  # node dist/main (after npm run build)
npm run build       # nest build
npm run lint        # eslint "{src,apps,libs,test}/**/*.ts" --fix
npm run format      # prettier --write
npm test            # jest unit tests (rootDir: src, regex: .*\\.spec\\.ts$)
npm run test:watch
npm run test:cov    # coverage → ../coverage
npm run test:e2e    # jest --config ./test/jest-e2e.json
```

To run a single Jest spec, use `npm test -- --testPathPattern=<pattern>` (e.g. `npm test -- --testPathPattern=app.controller`).

## Deployment

GitHub Actions on push to `main` (`.github/workflows/main_world-school.yml`):

1. Checkout + `actions/setup-node@v3` on Node 24.x.
2. Install + build frontend with `npm install && npm run build`.
3. Write `frontend/dist/web.config` for SPA fallback (rewrite all non-file/non-directory URLs to `/index.html`, set default document to `index.html`, map `.webmanifest` MIME). Remove Azure's default `hostingstart.html`.
4. Resolve the Azure resource group via `az webapp list`.
5. Set the Web App startup to `pm2 serve /home/site/wwwroot --no-daemon --spa --port 8080` (required for client-side routes on Azure App Service).
6. Zip `frontend/dist/` as `site.zip`, deploy with `az webapp deploy --clean true --restart true`.

Auth uses OIDC (`azure/login@v2`) — secrets `AZUREAPPSERVICE_CLIENTID_*`, `_TENANTID_*`, `_SUBSCRIPTIONID_*` are configured at the GitHub org level.

## Ignored paths (root `.gitignore`)

`node_modules/`, `dist/`, `dist-ssr/`, logs, any `.env*` (including nested), editor/OS files (`.vscode/`, `.idea/`, `.DS_Store`, `Thumbs.db`). Nested ignores use `**/`.
