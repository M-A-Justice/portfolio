# Live-site acceptance audit

Baseline checked **2026-12-21**, against **https://michaeljustice.dev** before deploying the search/sharing changes. Post-deployment results are recorded below.

## Post-deployment verification

Checked **2026-12-22 at approximately 05:50 UTC** (2026-12-21 Pacific), after commit `a520ae0` was pushed.

- HTTPS returns 200 with HSTS. HTTP and HTTPS www requests return 308 to the preferred HTTPS host.
- The www redirect preserves `/resume/michael-justice-resume.pdf?source=check` exactly.
- The production browser metadata test passed against the live domain: one canonical link, production Open Graph URL, absolute social-image URLs, large Twitter card, working icons, 1200 × 630 image, sitemap, and robots file.
- The deployed résumé is byte-for-byte identical to the updated local PDF containing the portfolio link.
- The first software project's new ownership details are visible in its live dialog.
- The first Luna maker video played beyond 0.2 seconds with no playback error in desktop Chromium and Pixel 7 Chromium emulation; both dialogs closed normally. No page errors were recorded in either session.
- Google Search Console is connected by the owner. The supplied live-test screenshot confirms a successful fetch, crawling/indexing allowed, and the correct declared canonical. The owner confirmed requesting indexing. Sitemap submission status and actual indexing/Google-selected canonical remain unconfirmed.
- Physical phone checks, previews in actual social apps, and verification in the Vercel Analytics dashboard remain manual checks.

The functional and loading tables below retain the **pre-deployment baseline**, including issues that the verified deployment has now resolved.

## Search Console screenshot follow-up

The owner reported a Search Console screenshot showing the header above an apparently blank hero. A 412 × 12000 mobile viewport reproduced that appearance on the live site: the viewport-height hero positioned the headline at approximately y=5790. This demonstrates a matching layout failure; the exact viewport used by Google's capture has not been independently confirmed.

The local fix caps the hero's minimum height at 1100px. In the same tall viewport the headline moves to approximately y=378, and the ordinary 412 × 915 mobile layout is unchanged. Both cases were checked with JavaScript enabled and disabled. The production build, repository checks, 44 unit tests, and ten browser tests (the tall-view regression plus existing portrait/landscape layouts) passed. The fix is not yet deployed; rerun Search Console's live URL test and inspect a fresh screenshot after deployment.

## Functional results

| Check                                      | Result on baseline deployment                                              |
| ------------------------------------------ | -------------------------------------------------------------------------- |
| HTTPS, normal certificate validation       | 200; HSTS present                                                          |
| HTTP → HTTPS                               | 308 to `https://michaeljustice.dev/`                                       |
| HTTPS www → preferred host                 | Both hosts return 200; redirect added locally, pending deployment          |
| Canonical link / social image              | Missing; added locally, pending deployment                                 |
| Robots / sitemap / favicon                 | All 404; added locally, pending deployment                                 |
| Page errors / failing page asset responses | None in either viewport                                                    |
| Horizontal page or dialog overflow         | None in either viewport                                                    |
| Project filters and dialogs                | All ten projects open on desktop and mobile emulation                      |
| Desktop dialog images                      | All 110 images loaded and decoded, including document previews             |
| Mobile dialog covers                       | All ten loaded and decoded                                                 |
| Résumé response                            | 200, `application/pdf`, valid `%PDF-` header                               |
| Résumé links                               | Header and About links point to the PDF with `download`                    |
| Email links                                | Both mailto links use the configured contact address                       |
| Copy email                                 | Browser permission granted; “Copied!” feedback and matching clipboard text |
| Maker video delivery                       | All 15 respond 206 to a byte-range request with `video/mp4`                |
| Initial video requests                     | Zero on both viewports; all 15 use `preload="none"`                        |
| Automated accessibility                    | Zero axe WCAG 2/2.1/2.2 A/AA violations on the page in either viewport     |

Desktop was Chromium at 1440 × 900. Mobile was Chromium with Pixel 7 emulation, device pixel ratio and mobile user agent, reduced motion, 150 ms network latency, 1.6 Mbps download, 0.75 Mbps upload, and a 4× CPU slowdown. Browser emulation does not verify physical Android or iOS behavior. Mail links were inspected; no email was sent. Video range checks verify delivery, not complete playback on every device. Automated accessibility checks do not establish complete WCAG conformance.

## Loading measurements

Three repeat navigations per mode, each with a fresh browser context and normal motion. The deployment/CDN was already warm from the functional audit. Times are browser Performance API lab samples, not Lighthouse scores or field Core Web Vitals.

| Mode                               | FCP/LCP samples       | Median LCP | Median TTFB |
| ---------------------------------- | --------------------- | ---------- | ----------- |
| Desktop, unthrottled               | 332 / 360 / 244 ms    | 332 ms     | 84 ms       |
| Mobile, throttling described above | 1052 / 1156 / 1084 ms | 1084 ms    | 211 ms      |

FCP and LCP were equal in these samples because the initial hero text was the largest painted content. An earlier first desktop navigation recorded 2883 ms TTFB and 3152 ms LCP. The repeat samples show that this slow initial response was not reproduced; it remains worth watching real visitor performance rather than relying on warmed lab samples.

The initial functional pass transferred approximately 544 KiB on desktop and 364 KiB on mobile before interaction. That pass recorded CLS of 0.017 desktop and 0 mobile before interaction, using reduced motion. Resource transfer sizes include browser-reported responses only. INP was not measured, and there is no field performance dataset in this audit.

## Follow-up

Local validation of the prepared change passed the production build, repository checks, all 44 unit tests, and two production browser tests for metadata/assets and host redirects. The updated résumé was checked to retain all original text and links, with one additional portfolio link. These local results do not mean the change has been deployed.

1. Deployment and public metadata/redirect checks are complete. Keep [the launch checklist](launch-checklist.md) for future changes.
2. The owner has connected the Cloudflare-managed domain to Google Search Console. Submit the sitemap, inspect the live URL, and review indexing after Google's crawl.
3. Review on physical iPhone/Safari and Android/Chrome. Confirm native PDF download handling, video playback, touch interactions, and clipboard behavior.
4. Keep videos on demand. The largest current clip is about 29.2 MB; mobile playback on a slow connection may benefit from a smaller rendition if real use reveals buffering.
5. Leave custom click tracking deferred as requested; existing Vercel page views and traffic-source reporting remain the available measurement.
