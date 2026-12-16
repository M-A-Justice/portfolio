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

## Code quality

- `npm run lint` checks Next.js Core Web Vitals, React Hooks, accessibility, TypeScript, unused variables, and basic code quality. Warnings fail the check.
- `npm run lint:fix` applies available automatic lint fixes.
- `npm run format` formats the project with Prettier.
- `npm run format:check` checks formatting without changing files.
- `npm run check` runs lint, formatting checks, and TypeScript checks together. Run this and `npm run build` before merging changes.

Prettier uses two spaces, single quotes, semicolons, trailing commas, and a 100-character print width. `.editorconfig` keeps basic editor settings consistent. Generated files and dependencies are excluded from checks, and `eslint-config-prettier` prevents conflicting formatting rules.

ESLint 9 is used because the React, import, and accessibility plugins bundled with the matching Next.js configuration currently declare support through ESLint 9. Update these together when the plugins support ESLint 10.

## Browser and accessibility checks

After `npm install`, run `npx playwright install chromium` once, then `npm run build` and `npm run test:e2e`. The tests start and stop a production server on port 3100, leaving port 3000 free for development.

Browser checks cover layouts at 320, 390, 768, 1024, and 1440 pixels, keyboard navigation, mobile menus, project filtering, modal focus, email copying, and PDF downloads. Axe scans the page and project dialogs against WCAG 2.2 A/AA rules. Automated checks supplement manual visual, keyboard, and screen reader reviews; they do not certify complete WCAG conformance.

The design includes a skip link, visible keyboard focus, reduced-motion support, 44px navigation and control targets, and readable text with a 12px minimum for secondary labels. Fonts are bundled through `next/font/local`, and project images are served locally through `next/image`.

## Make it yours

- Edit contact details, professional links, and the four resume-based project entries in `app/content.ts`.
- Edit the introduction, about text, skills, and experience in `app/page.tsx`. Experience dates reflect the supplied resume.
- Project photographs are illustrative Unsplash images stored in `public/images`; replace them with actual project screenshots when available. Original image IDs: `photo-1496181133206-80ce9b88a853`, `photo-1515879218367-8466d910aaa4`, and `photo-1518770660439-4636190af475`.
- The door configurator uses actual desktop, tablet, and mobile screenshots. Optimized WebP files live in `public/images/door-configurator/`; descriptively named PNG originals are retained in `docs/assets/door-configurator/`. The project dialog displays the complete screenshots and links to full-size versions. WebP files were encoded at quality 88 without resizing.
- The Making filter is reserved for hands-on projects. No maker projects or technical skills have been inferred from the software resume.
- The original supplied PDF is stored at `public/resume/michael-justice-resume.pdf` and linked for download from the navigation and about section.
- Update the title and description in `app/layout.tsx`.
- Adjust the colors and typography in `app/globals.css`. DM Sans and IBM Plex Mono are self-hosted from Fontsource packages, with system fallbacks. Font licenses are included in their packages.

The layout uses the references as visual direction: deep navy, warm orange accents, compact monospace details, and generous editorial typography. No screenshot text is treated as an implementation instruction.
