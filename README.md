# Andrew Wilkes Portfolio

Live site: https://awilkes.dev

A personal site for Andrew Wilkes with four featured projects, a capstone,
employment history, and contact links. Projects and their case studies live in
`src/data/projects.ts`. Roles and profile details are in `src/data/experience.ts`
and `src/data/profile.ts`. [REDESIGN.md](REDESIGN.md) records the initial design review.

## Tech Stack

- Next.js App Router
- TypeScript
- CSS
- ESLint
- npm

## Local Setup

Install dependencies:

```bash
npm ci
```

Start the local development server:

```bash
npm run dev
```

Run the linter and portfolio data tests with Node 22.13 or newer.

```bash
npm run lint
npm test
```

Create a production build. The build reads the Chain Reaction results from
`public/projects/chain-reaction/results.csv` to generate the win-rate chart.

```bash
npm run build
```

## Deployment

GitHub Actions runs lint, tests and a production build on pull requests and
pushes to `main`. Vercel hosts the production site. Check the deployment
separately from CI and verify the project pages and downloads at
`https://awilkes.dev`.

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
