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

The main sections are viewport-sized scroll pages, starting with the hero. Native scroll snapping and smooth anchor navigation connect the pages, with a sticky header and desktop page indicators. Longer sections retain normal scrolling; mobile and reduced-motion layouts use gentler proximity snapping. Section transitions and orbital rotation respect reduced-motion preferences. Hash links continue to support bookmarking and browser history.

After `npm install`, run `npx playwright install chromium` once, then `npm run build` and `npm run test:e2e`. The tests start and stop a production server on port 3100, leaving port 3000 free for development.

Browser checks cover layouts at 320, 390, 768, 1024, and 1440 pixels, keyboard navigation, mobile menus, project filtering, modal focus, email copying, and PDF downloads. Axe scans the page and project dialogs against WCAG 2.2 A/AA rules. Automated checks supplement manual visual, keyboard, and screen reader reviews; they do not certify complete WCAG conformance.

The design includes a skip link, visible keyboard focus, reduced-motion support, 44px navigation and control targets, and readable text with a 12px minimum for secondary labels. Fonts are bundled through `next/font/local`, and project images are served locally through `next/image`.

## Make it yours

- Edit contact details, professional links, the four software projects, and the Barad-dûr, Kolohe, and Mocha maker projects in `app/content.ts`.
- Edit the introduction, about text, skills, and experience in `app/page.tsx`. Den Defenders employment dates are 2022–2026.
- Project photographs are illustrative Unsplash images stored in `public/images`; replace them with actual project screenshots when available. Original image IDs: `photo-1496181133206-80ce9b88a853`, `photo-1515879218367-8466d910aaa4`, and `photo-1518770660439-4636190af475`.
- The door configurator uses actual desktop, tablet, and mobile screenshots. Optimized WebP files live in `public/images/door-configurator/`; descriptively named PNG originals are retained in `docs/assets/door-configurator/`. The project dialog displays the complete screenshots and links to full-size versions. WebP files were encoded at quality 88 without resizing.
- The video interview platform uses twelve actual screenshots covering interview management, candidate recording, video review, and responsive layouts. WebP files are in `public/images/video-interview/`, with PNG originals in `docs/assets/video-interview/`. Images retain their original dimensions and use WebP quality 88, reducing total size by approximately 65%.
- Bear Hands Pro uses twelve actual screenshots covering reports, inspection setup, company settings, and the marketing site across desktop, tablet, and mobile. WebP files are in `public/images/bear-hands-pro/`, with PNG originals in `docs/assets/bear-hands-pro/`. Images retain their original dimensions and use WebP quality 88, reducing total size by approximately 81%.
- Bear Hands Pro also includes an unchanged six-page test-job inspection report and one-page repair proposal in `public/documents/bear-hands-pro/`. Their first-page WebP previews are in `public/images/bear-hands-pro/`; visitors can open or download the complete PDFs from the project details. Document metadata and descriptions are maintained in `app/content.ts`.
- The Making filter features the Barad-dûr / Eye of Sauron animatronic totem, designed, printed, assembled, and programmed by Michael. Its cover and twenty-image gallery show CAD, fabrication, electronics, testing, and the completed build. Photos are optimized WebP files in `public/images/barad-dur-totem/` (auto-oriented, maximum 1600px, quality 85); original stills are in `docs/assets/barad-dur-totem/`.
- Six silent demonstration clips are served from `public/videos/barad-dur-totem/` as H.264 MP4, with poster images and native playback controls. They load on demand, never autoplay, and pause when the project closes. The web clips are now encoded directly from the original MP4 recordings at up to 1280px and 30fps, replacing the earlier GIF-derived versions; they total approximately 22.5 MB instead of 103 MB of source MP4s. Original MP4s are retained locally in `docs/assets/barad-dur-totem/source-videos/`. Earlier source GIFs remain in `docs/assets/barad-dur-totem/source-animations/`. Both source-video directories are excluded from Git.
- Barad-dûr's build details explain the power-bank-powered ESP8266 in the tower, the 18650-powered ESP32-C3 pole controls, ESP-NOW packet communication, and the `LED_MODE` / `SERVO_MODE` control states.
- Kolohe / Lithophane lamp is Michael's first commissioned maker project. Its five-image presentation includes the digital model, 3D printing, assembly, and personalized details. Optimized WebP images are in `public/images/kolohe-litho-lamp/`, with the originals preserved in `docs/assets/kolohe-litho-lamp/`.
- Mocha / Lithophane lamp & plant holder is Michael's first lithophane lamp, a personal gift for a friend in memory of Mocha. Its two images show the original hand-drawn sketch and the completed lamp. WebP images are in `public/images/mocha-litho-lamp/`, with originals preserved in `docs/assets/mocha-litho-lamp/`. Mocha is distinguished from Kolohe, which was the first commission.
- The shared maker tools in `app/content.ts` are Fusion 360, Blender, 3D printing, soldering, sewing, electronics engineering, and animatronics; they also appear in the about section and skill astrolabe.
- The current resume PDF is stored at `public/resume/michael-justice-resume.pdf` and linked for download from the navigation and about section. An editable Markdown copy is in `docs/resume/michael-justice-resume.md`; changes to that file must also be reflected in the PDF. The original supplied PDF is archived in `docs/resume/archive/`.
- Update the title and description in `app/layout.tsx`.
- Adjust the colors and typography in `app/globals.css`. DM Sans and IBM Plex Mono are self-hosted from Fontsource packages, with system fallbacks. Font licenses are included in their packages.

The layout uses the references as visual direction: deep navy, warm orange accents, compact monospace details, and generous editorial typography. No screenshot text is treated as an implementation instruction.

- Luna / Moon lithophane lamp is a memorial gift for a friend after the unexpected loss of her cat. Twenty-two images follow the sketches, CAD, fabrication, electronics, and completed lamp; eight silent videos show lighting and touch control. An ESP32-C3 runs the programmed lighting, with a capacitive touch sensor for control. Optimized WebP images are in `public/images/luna-moon-litho-lamp/`; H.264 clips are in `public/videos/luna-moon-litho-lamp/`. Original stills are archived in `docs/assets/luna-moon-litho-lamp/`; original videos are archived in its Git-ignored `source-videos/` folder, outside the public site.
- All published project videos have their audio tracks physically removed, including direct video downloads. Players also default to muted, load on demand, and pause on dialog close. `npm run check:video-audio` inspects every published MP4 track and rejects audio tracks; it also runs as part of `npm run check`.

- Grizzly Gauge uses sixteen screenshots with its updated theme of the internal Den Defenders tool: sign-in, dashboard, project cart, security door inspection forms, company settings, and mobile layouts. WebP images are in `public/images/grizzly-gauge/`; original PNGs are archived in `docs/assets/grizzly-gauge/`. Descriptive image names can be retained when replacing screenshots after a theme update. Sample internal (two-page) and vendor (one-page) proposals are in `public/documents/grizzly-gauge/`, with first-page WebP previews, view links, and downloads in the project dialog.

Grizzly Gauge settings images are privacy-edited to blur other users’ email addresses, preserving Michael’s Justice account and all organization information. Unedited settings screenshots and superseded settings images are stored only in the Git-ignored `docs/assets/grizzly-gauge/private-originals/` directory, outside the public site.

- Rosie / Lithophane lamp is a memorial gift for a friend after the loss of her senior dog. Seven images follow design, print iteration, model revisions, and the finished illuminated lamp. Optimized WebP images are in `public/images/rosie-litho-lamp/`; original stills are in `docs/assets/rosie-litho-lamp/`. The modeling video is served from `public/videos/rosie-litho-lamp/` with its audio track removed. Its original is preserved outside the public site in the Git-ignored `docs/assets/rosie-litho-lamp/source-videos/` folder.
