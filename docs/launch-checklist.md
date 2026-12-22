# Portfolio launch

Canonical address: **https://michaeljustice.dev**

## Current status

Deployment checked on 2026-12-22 at approximately 05:50 UTC (2026-12-21 Pacific), after commit `a520ae0`.

- **Verified live:** HTTPS, HTTP/www redirects, path/query preservation, canonical and sharing metadata, robots, sitemap, icons, social image, updated résumé, project ownership copy, and sample video playback in desktop/mobile Chromium emulation.
- **Search Console:** connected through Cloudflare. The live URL test passed with crawling and indexing allowed and the correct declared canonical; the owner confirmed requesting indexing. Sitemap submission status is not yet confirmed.
- **Still manual:** physical iPhone/Android review, previews in the social apps you use, and the Vercel Analytics dashboard.
- **Distribution:** GitHub profile already has the domain; repository website field, LinkedIn Featured/contact website, and email signature still need account-side edits. Copy is provided below.

See [the audit](live-site-audit.md) for the checks and their limits.

## Ready in the code

- Canonical link, Open Graph URL, and large social-image card use the production origin.
- `/sitemap.xml` contains the single public page. Section hashes and project dialogs are not separate URLs.
- `/robots.txt` allows crawling and links to the sitemap.
- Requests on `www.michaeljustice.dev` redirect permanently to the preferred host, preserving paths and query strings.
- A 1200 × 630 social card, SVG icon, ICO favicon, and Apple touch icon use the site's existing branding.
- The first three software projects describe ownership, implementation decisions, and supported outcomes.
- The downloadable résumé and its Markdown companion include a clickable portfolio link. The supplied `docs/resume/v24_MichaelJustice.pdf` remains the original source.

## Search Console — connected by the owner

The owner confirmed that the Cloudflare-managed domain is connected to Google Search Console and that homepage indexing was requested. The supplied live-test screenshot shows a successful fetch, crawling/indexing allowed, and `https://michaeljustice.dev/` as the declared canonical. This confirms eligibility, not actual inclusion in Google's index. Sitemap submission status and Google's eventual indexing decision remain to be checked. The setup steps below are retained for reference.

1. Sign in to [Google Search Console](https://search.google.com/search-console) with the Google account that should own the site.
2. Add a **Domain** property for `michaeljustice.dev` (no protocol or path).
3. Copy the exact Google-provided TXT value, starting with `google-site-verification=`.
4. At the domain's DNS provider, add that TXT record at the root (`@`, or the provider's equivalent). Keep existing TXT records.
5. Return to Search Console and select **Verify** after the record propagates. Keep the record in DNS after verification.
6. After this code is deployed, submit `https://michaeljustice.dev/sitemap.xml` in **Sitemaps**.
7. Inspect `https://michaeljustice.dev/` with **URL Inspection**, test the live URL, and request indexing if available.
8. Review indexing status and the Google-selected canonical after Google has crawled the deployment. A request does not guarantee indexing or a particular timeline.

Account/DNS setup was completed by the owner, outside this code change. A Domain property uses DNS verification; an HTML verification meta tag is not required for that method.

Reference: [Google's Search Console setup guide](https://developers.google.com/search/docs/monitor-debug/search-console-start/).

## Analytics decision

Keep existing Vercel page-view analytics on Hobby, including traffic-source reporting.
Custom project-open, résumé-click, and contact-click tracking is deferred at the owner's request.
Vercel currently restricts custom events to Pro/Enterprise; this change adds no paid plan or additional analytics provider.

Reference: [Vercel custom events](https://vercel.com/docs/analytics/custom-events).

## Checks after deployment

- Open the canonical URL and confirm HTTPS works.
- Check HTTP redirects to HTTPS and `https://www.michaeljustice.dev` redirects to `https://michaeljustice.dev`.
- Check `https://www.michaeljustice.dev/resume/michael-justice-resume.pdf?source=check` redirects with the path and query intact.
- Inspect rendered HTML for one canonical link and absolute Open Graph/Twitter image URLs using the production domain.
- Open `/robots.txt`, `/sitemap.xml`, `/favicon.ico`, `/icon.svg`, `/apple-icon.png`, and `/images/social-preview.png`.
- Check the shared-link preview in the actual messaging/social apps you use; cached previews may need refreshing.
- Download the résumé from the header and About section; open the PDF and follow its portfolio link.
- Check email links and Copy email feedback on desktop and phones.
- Open all project dialogs; inspect gallery images and play at least one maker video.
- Confirm the website is present in the Vercel Analytics dashboard after a visit.

## Physical phone review still required

Browser emulation supplements a physical-device check. On an iPhone/Safari and an Android/Chrome if available, review the menu, free scrolling, project filters, dialog scrolling and closing, keyboard focus, orientation changes, video controls, copy-email behavior, and résumé downloading. Browser permission settings and PDF handling can differ from desktop emulation.

## Distribution copy ready to use

These are prepared edits, not published profile updates or sent messages.

### LinkedIn

Add `https://michaeljustice.dev` to your contact website and Featured section.

Featured title: **Michael Justice — Engineer & Maker**

Featured description:

> Full stack engineering from React interfaces to APIs and AWS infrastructure, alongside hands-on builds in 3D printing, electronics, and animatronics. Explore selected projects, technical decisions, and outcomes.

### GitHub

Use `https://michaeljustice.dev` as your profile website and this portfolio repository's website URL.
The public GitHub profile already lists this URL (checked 2026-12-21). The portfolio repository's website field is currently empty.
For a profile README:

```md
[Portfolio — Engineer & Maker](https://michaeljustice.dev)
```

### Résumé and email signature

The public PDF and Markdown résumé now include the portfolio address. For an email signature:

Open [the formatted email signature](email-signature.html) in a browser and copy its rendered text into your mail app's signature editor. A plain-text version is also available in [email-signature.txt](email-signature.txt).

```text
Michael Justice
Full Stack Software Engineer
https://michaeljustice.dev
```

### Reviewer message

> I just launched my portfolio: https://michaeljustice.dev. After a minute, what would you hire me to do? I'd also appreciate knowing if anything was confusing or difficult to use.

Send this to a few people whose judgment you trust. No reviewer messages have been sent automatically.

## Content evidence

The existing résumé supports the Bear Hands Pro figures of a 95% reduction in backend retrieval time and 98% crash-free production sessions. These are retained as owner-supplied claims; monitoring data and benchmark artifacts were not independently audited. Crash-free sessions should not be described as uptime.

Grizzly Gauge's reduction in mistakes and waste is an intended benefit, so the portfolio uses qualitative wording rather than claiming measured savings. The Configurator describes implemented lead generation and delivery automation without inventing conversion or revenue figures.
