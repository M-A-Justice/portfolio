# Michael Justice — Engineer & Maker Portfolio

A responsive Next.js App Router portfolio with TypeScript, filterable projects, accessible project dialogs, and a software/making focus.

## Run locally

```sh
git clone --branch nextjs-portfolio https://github.com/M-A-Justice/portfolio.git
cd portfolio
npm ci
npm run dev
```

Open http://localhost:3000. Use `npm run build` for a production build and `npm run typecheck` for TypeScript validation.

## Repository history

This Next.js portfolio is developed on `nextjs-portfolio`, based on the existing repository history. The older React/Webpack portfolio remains on `master`, and `responsive-update` is preserved. This branch replaces the previous app, server, and generated Webpack bundle with the Next.js App Router project; no history has been rewritten.

## Web analytics

Vercel Web Analytics is included in the root layout through `@vercel/analytics/next`.
Enable Web Analytics for this project in the Vercel dashboard, then deploy this change.
After visiting the deployed site, check the Analytics dashboard for page views and visitors.
Development visits are not tracked. This integration tracks page views; custom interaction
events have not been configured.

The project uses Vercel's Hobby plan. Custom click events are deferred because Vercel
currently offers them on Pro/Enterprise. Project opens, resume clicks, and contact clicks
are not recorded as custom events.

## Production search and sharing

The canonical origin is `https://michaeljustice.dev`, configured in `app/site.ts`.
`app/sitemap.ts` lists the single page, and `app/robots.ts` allows crawling and advertises
the sitemap. Section anchors and project dialogs are not separate sitemap pages.
Requests to `www.michaeljustice.dev` permanently redirect to the canonical host while
preserving paths and query parameters. Vercel handles HTTP-to-HTTPS redirects.

The shared-link image is `public/images/social-preview.png` (1200 × 630). Its editable
source is `docs/branding/social-preview.svg`. The SVG icon, ICO favicon, and Apple icon
use the site's navy and orange palette. Run `node scripts/generate-brand-assets.mjs`
to regenerate the PNG and ICO files with the installed Next.js image tooling.

See [the launch checklist](docs/launch-checklist.md) for Search Console verification,
live checks, and profile copy prepared for distribution.

## Code quality

- `npm run lint` checks Next.js Core Web Vitals, React Hooks, accessibility, TypeScript, unused variables, and basic code quality. Warnings fail the check.
- `npm run lint:fix` applies available automatic lint fixes.
- `npm run format` formats the project with Prettier.
- `npm run format:check` checks formatting without changing files.
- `npm run check` runs lint, formatting checks, and TypeScript checks together. Run this and `npm run build` before merging changes.

Prettier uses two spaces, single quotes, semicolons, trailing commas, and a 100-character print width. `.editorconfig` keeps basic editor settings consistent. Generated files and dependencies are excluded from checks, and `eslint-config-prettier` prevents conflicting formatting rules.

ESLint 9 is used because the React, import, and accessibility plugins bundled with the matching Next.js configuration currently declare support through ESLint 9. Update these together when the plugins support ESLint 10.

## Component unit tests

Run `npm test` (or `npm run test:unit`) for the component suite, `npm run test:watch` while developing, and `npm run test:coverage` for the coverage report in `coverage/index.html`. Every component, including the root route, layout, and astrolabe, has its own test file under `tests/unit/`. Tests cover rendering, optional content, filtering, menu and dialog interactions, focus wrapping, clipboard success/failure and timer cleanup, observer lifecycle, reduced motion, and SVG hydration precision. Per-file coverage gates require 100% of lines and functions, at least 95% of statements, and 90% of branches. `npm run check` runs the coverage suite alongside lint, formatting, types, and the silent-video audit, including during Vercel builds.

Vitest and Testing Library run components in jsdom. Next.js image/font adapters and browser APIs absent from jsdom are mocked in `tests/unit/setup.ts`; native scrolling, actual media playback, and browser focus behavior remain covered by Playwright. The browser suite only discovers `*.spec.ts`, keeping the two runners separate. Vitest 4 and jsdom 26 support the project's existing Node.js runtime; the test dependencies are locked in `package-lock.json`.

## Browser and accessibility checks

The main sections are viewport-sized scroll pages, starting with the hero. Native scroll snapping and smooth anchor navigation connect the desktop pages, with a sticky header and desktop page indicators. Mobile layouts use free scrolling without snapping or section-entry animations. Reduced-motion preferences are respected by section transitions and orbital rotation. Hash links continue to support bookmarking and browser history.

After `npm install`, run `npx playwright install chromium` once, then `npm run build` and `npm run test:e2e`. The tests start and stop a production server on port 3100, leaving port 3000 free for development.

Browser checks cover layouts at 320, 390, 768, 1024, and 1440 pixels, keyboard navigation, mobile menus, project filtering, modal focus, email copying, and PDF downloads. Axe scans the page and project dialogs against WCAG 2.2 A/AA rules. Automated checks supplement manual visual, keyboard, and screen reader reviews; they do not certify complete WCAG conformance.

The design includes a skip link, visible keyboard focus, reduced-motion support, 44px navigation and control targets, and readable text with a 12px minimum for secondary labels. Fonts are bundled through `next/font/local`, and project images are served locally through `next/image`.
