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

The homepage and case studies share demo links from `src/data/projects.ts`.
The Axiom demo uses a read-only schedule. Relay opens a specific comparison,
so preserve the pitcher, date ranges and chart parameters when changing its URL.

The playable Chain Reaction demo is a static .NET 10 WebAssembly release from
[`Web/` at 35ddc23](https://github.com/Awilkes21/chain-reaction/tree/35ddc23ca12e561e2a57df7e02af0d0d5695c3dc/Web).
To refresh it, run these commands in the game's `Web` directory in a clean checkout.

```sh
npm ci
dotnet publish Console.csproj -c Release -p:DebugType=None -p:DebugSymbols=false -p:TrimmerRemoveSymbols=true
npm test
```

The publish flags keep local debug paths out of the browser modules.
Replace `public/projects/chain-reaction/play/` with the contents of
`Web/bin/Release/net10.0/publish/wwwroot/`, including `_framework`. Skip the
`.br` and `.gz` sidecars. Include the browser runtime package's license and
third-party notices in `_framework`. Keep the Windows link pointed at the portfolio ZIP.
Verify a cold load, reload and the three solutions at
`/projects/chain-reaction/play/index.html`. The game loads only on request.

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
