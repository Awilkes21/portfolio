# Portfolio redesign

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

The editorial direction uses warm paper, a brick accent, serif headings, and thin rules. The Relay image comes from the project's own comparison capture. Axiom's material is an event sequence, and Leftovers is a short account of search and ranking. The three case studies have stable URLs. Two earlier projects keep their source links.

References for structure and tone include the direct introduction on [Julia Evans’s site](https://jvns.ca/) and the information density of [Simon Willison’s weblog](https://simonwillison.net/). The project material comes from [Relay](https://github.com/Awilkes21/Relay), [Axiom](https://github.com/Awilkes21/axiom), and [Leftovers](https://github.com/ArnaudCabello/CSE5914Leftovers).

## Working backlog

- [x] Audit the existing site and source material.
- [x] Compare three design directions.
- [ ] Implement the homepage, project pages, and shared site shell.
- [ ] Review the browser renders and tighten typography, navigation, and copy.
- [ ] Verify mobile layout, keyboard navigation, accessibility, production routes, and transfer sizes.
- [ ] Record remaining opportunities after verification.
