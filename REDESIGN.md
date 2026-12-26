# Portfolio redesign

This is the review of the first redesign. Its measurements apply to that
version. The current site supports light and dark themes and links to five
case studies. The Leftovers page covers my work on accounts, profiles and
saved recipes.

## Audit

- The original homepage opened with a full-height introduction, a second summary, and counts for projects and jobs. It took a scroll to see evidence of the work.
- Project cards followed the same format despite different kinds of work. The skill filter dimmed unrelated content and offered options that matched no project or job.
- The theme toggle changed the palette but left several hard-coded colors and produced a hydration issue on the first browser load.
- The existing project, employment, education, contact, and résumé information sets the editorial boundaries. Public project documentation and source code fill in implementation details. Employment descriptions stay at the existing public level.

## Design directions

| Direction | Composition | Assessment |
| --- | --- | --- |
| Developer index | A compact single-column page with a small nameplate and plain project rows | Quick to scan. Gives up the chance to show how the primary project works. |
| Project-led portfolio | A full-width Relay image just below a short introduction, with the remaining work in a two-column gallery | Shows the product immediately. Gives one side project too much weight before the visitor has read the professional context. |
| Editorial home and case studies | An asymmetrical introduction with current role alongside it, one illustrated story, compact project rows, and a chronological employment section | Gives the introduction and current role a shared first screen. Lets a reader follow individual projects into more detail. |

The editorial direction uses warm paper, serif headings, and thin rules. The brick accent picks up the red in Relay’s plot and marks links and the main project action. The Relay image comes from the project’s own comparison capture. Axiom shows how a saved scrim becomes a live event, and Leftovers explains how its search ranks recipes. The three case studies have stable URLs. Two earlier projects keep their source links.

The homepage places the current role, a description of the day-to-day work, and résumé access ahead of the first project. The role history carries the most relevant technologies in context. The skills filter and theme switch made the old homepage more complicated to scan and maintain, so the redesign uses a single palette and shows all work directly.

Personal developer sites provided examples of direct introductions and compact project lists. [Julia Evans](https://jvns.ca/) · [Simon Willison](https://simonwillison.net/)

The case studies draw on the project documentation and implementation. [Relay](https://github.com/Awilkes21/Relay) · [Axiom](https://github.com/Awilkes21/axiom) · [Leftovers](https://github.com/ArnaudCabello/CSE5914Leftovers)

## Review and backlog

- [x] Audit the existing site and source material.
- [x] Compare three design directions.
- [x] Implement the homepage, case studies, navigation, error page, favicon, and social preview.
- [x] Review desktop, tablet, and phone layouts. Tighten the introduction so the feature and its action appear earlier, relax the name’s letter spacing, and use documented examples for Relay’s query entry.
- [x] Check the first screen for a hiring review. The current job, specialty, résumé, and contact links are visible before any case study. The detail pages give readers direct access to the source and specific implementation decisions.
- [x] Verify the résumé path in production mode. The Windows checkout had an uppercase filename despite the lowercase Git path. Normalizing the local name restored the lowercase URL and kept the PDF byte-for-byte identical.
- [x] Check the final homepage at nine widths from 320 to 1440 px in Chromium, with a 390 px visual check in Firefox. Review each case study at 390 and 1440 px.
- [x] Run axe on the homepage, three case studies, and 404 page at mobile and desktop widths. No violations after removing a redundant landmark. Verify keyboard focus, the skip link, anchor navigation, project navigation without JavaScript, and the full-size WebP links.
- [x] Verify the production build, both missing-page URLs, résumé, sitemap, canonical URLs, robots file, favicon, and social preview. The Relay demo and GitHub destinations responded. LinkedIn rejected the automated request.
- [x] Measure a cold homepage load in the local production build under 150 ms latency and a 1.6 Mbps download limit. The mobile run also used 4× CPU throttling. The transfer measurements exclude Vercel-hosted telemetry and include route prefetches.

| Chromium viewport | Transferred | Largest contentful paint | Cumulative layout shift |
| --- | ---: | ---: | ---: |
| 390 px | 185 KiB | 0.92 s | 0 |
| 1440 px | 189 KiB | 0.57 s | 0 |

## Remaining opportunities

- If there are publishable details about a professional tool, an approved example would give the employment section the same specificity as the public projects.
- A release that fixes Next.js’s fallback logging would reduce production log noise for mistyped case-study addresses. The production server returns the expected 404 and renders the custom error page. [Next.js issue 90537](https://github.com/vercel/next.js/issues/90537)
