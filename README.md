# Andrew Wilkes Portfolio

Live site: https://awilkes.dev

A personal site for Andrew Wilkes with selected engineering work, case studies,
employment history, and contact links. Projects and their case studies live in
`src/data/projects.ts`. Roles and profile details are in `src/data/experience.ts`
and `src/data/profile.ts`. The design and review log is in [REDESIGN.md](REDESIGN.md).

## Tech Stack

- Next.js App Router
- TypeScript
- CSS
- ESLint
- npm

## Local Setup

Install dependencies:

```bash
npm install
```

Start the local development server:

```bash
npm run dev
```

Run lint checks:

```bash
npm run lint
```

Create a production build:

```bash
npm run build
```

## Deployment

This project is ready for Vercel. Push the repository to GitHub, import it in
Vercel, and use the default Next.js framework settings. Vercel will install
dependencies with `npm install` and build the site with `npm run build`.

Web Analytics is integrated with `@vercel/analytics`. Enable Web Analytics from
the Vercel project dashboard so visits and page views appear in Vercel.
Speed Insights is integrated with `@vercel/speed-insights`. Enable Speed
Insights from the Vercel project dashboard to monitor Core Web Vitals and
real-user performance metrics.

The site uses `https://awilkes.dev` for canonical URLs, social metadata, and the
sitemap. Set this variable if the canonical domain changes:

```bash
NEXT_PUBLIC_SITE_URL=https://your-deployed-domain.com
```
