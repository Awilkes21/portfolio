export type Screenshot = {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
  mobile?: { src: string; width: number; height: number };
};

type ProjectLink = { url: string; label: string };

export type EngineeringSection = {
  heading: string;
  body: string;
  evidence?: ProjectLink;
  figure?: Screenshot | "engine" | "bot-results" | "queue-results";
};

export type ProjectStudy = {
  slug: string;
  name: string;
  title: string;
  metaDescription: string;
  preview: string;
  summary: string;
  stack: string;
  source?: string;
  download?: string;
  demo?: ProjectLink;
  cover?: Screenshot | "gameplay";
  sections: EngineeringSection[];
};

const axiom: ProjectStudy = {
  slug: "axiom",
  name: "Axiom",
  title: "Practice bookings for esports teams",
  metaDescription: "How Andrew Wilkes built an esports booking app with PostgreSQL conflict checks, live schedule updates and an integration test for simultaneous requests.",
  preview: "Esports captains find opponents and book practice matches. I used PostgreSQL to prevent double bookings when two opponents accept at the same time.",
  summary:
    "I built Axiom so esports captains can manage their rosters, find opponents and negotiate practice matches. A captain can see who’s free for the whole practice before sending an invitation. Once both sides agree, the match appears on both teams’ schedules.",
  stack: "Next.js, TypeScript, Express, PostgreSQL, Socket.IO",
  source: "https://github.com/Awilkes21/axiom/tree/MVP",
  demo: { url: "https://axiom.awilkes.dev/", label: "Try the read-only demo" },
  cover: {
    src: "/projects/axiom.webp",
    width: 1344,
    height: 778,
    alt: "Weekly practice calendar with a roster grid, a confirmed match against Meridian and an invitation from High Water.",
    caption: "Daybreak has one confirmed practice and one invitation for Friday. This read-only example uses fictional teams and players."
  },
  sections: [
    {
      heading: "A lineup for the whole practice",
      body: "Five players might be free at 7 PM and a different five at 8 PM. For a two-hour practice, Axiom checks which players can make all four half-hour slots. Captains can see where a substitute would fill a gap and which opponents have a matching opening.",
      figure: {
        src: "/projects/axiom-blocks.webp",
        width: 1344,
        height: 515,
        mobile: { src: "/projects/axiom-blocks-mobile.webp", width: 390, height: 476 },
        alt: "Practice recommendations for a two-hour block. Sunday has five starters, one substitute and one available opponent.",
        caption: "Sunday’s 7–9 PM slot has a full lineup and a pending invitation."
      }
    },
    {
      heading: "Preventing double bookings",
      body: "Two opponents can accept overlapping offers from the same team at once. I put the conflict check in a PostgreSQL trigger so it covers both invitations and counteroffers. Each transaction locks the teams in ID order. The second request waits for the first to finish, then checks the updated schedule for overlaps.",
      evidence: {
        url: "https://github.com/Awilkes21/axiom/blob/MVP/backend/migrations/027_lobby_participants.sql",
        label: "View the booking trigger"
      }
    },
    {
      heading: "Testing simultaneous requests",
      body: "Two requests sent together can still reach the database one at a time. To force a collision, my integration test locks the shared team and sends both requests to the Express API. It waits until PostgreSQL shows both transactions blocked, then releases the lock. One request succeeds. The other returns HTTP 409 Conflict, and its proposal stays pending.",
      evidence: {
        url: "https://github.com/Awilkes21/axiom/blob/MVP/backend/integration/booking-race.mjs",
        label: "Read the concurrency test"
      }
    },
    {
      heading: "Live schedule updates",
      body: "After the API commits a booking, a Socket.IO service notifies both teams. I use the notification to trigger a fresh schedule request. That costs an extra round trip, but a player who missed an update while offline can load the same schedule as everyone else."
    }
  ]
};

const relay: ProjectStudy = {
  slug: "relay",
  name: "Relay",
  title: "Baseball analytics across six seasons",
  metaDescription: "Andrew Wilkes built Relay with React, FastAPI and DuckDB to compare pitch movement, speed and location across 2.6 million pitches.",
  preview: "Baseball fans can compare pitch speed, movement and location across six seasons. The charts draw on 2.6 million pitches from 466 pitchers.",
  summary:
    "I wanted to know how Kevin Gausman changed his pitching after moving to Chicago. His splitter went from 36.9% of his pitches in Toronto to 44.8% in Chicago. In Relay, I can compare where he threw each pitch and share a link that opens the same two date ranges.",
  stack: "React, TypeScript, Python, FastAPI, DuckDB",
  source: "https://github.com/Awilkes21/Relay",
  demo: {
    url: "https://relay.awilkes.dev/?view=compare&pitcher_id=592332&a_start=2026-03-27&a_end=2026-08-01&b_start=2026-08-07&b_end=2026-09-23&section=location_delta",
    label: "Compare pitch locations"
  },
  cover: {
    src: "/projects/relay-profile.webp",
    width: 2432,
    height: 1718,
    mobile: { src: "/projects/relay-profile-mobile.webp", width: 780, height: 1808 },
    alt: "Kevin Gausman’s 2026 profile with the splitter selected. It accounted for 39.2% of his pitches across both teams.",
    caption: "Gausman threw 1,177 splitters in 3,003 pitches across 23 games with Toronto and nine with Chicago."
  },
  sections: [
    {
      heading: "From pitch records to charts",
      body: "I used 2,605,479 regular-season pitches from 466 pitchers. For a player profile, DuckDB filters the Parquet data once and reuses that sample for several summaries. FastAPI sends React the totals by pitch type and game. I include the filters and file metadata in the cache key so a data refresh invalidates old results.",
      evidence: {
        url: "https://github.com/Awilkes21/Relay/blob/demo/data/demo/README.md",
        label: "See how I chose the sample"
      }
    },
    {
      heading: "Switching seasons",
      body: "If I switch from 2025 to 2026 while a profile is loading, the 2025 response can arrive last. I cancel the previous request and check each response against the latest request ID before updating the chart. That keeps late responses from overwriting the selected season.",
      figure: {
        src: "/projects/relay-pitch-mix.webp",
        width: 1420,
        height: 754,
        mobile: { src: "/projects/relay-pitch-mix-mobile.webp", width: 780, height: 828 },
        alt: "Game-by-game pitch usage from March through September. The splitter and four-seam fastball lines cross several times late in the season.",
        caption: "On September 23, Gausman threw his splitter (FS) more often than his four-seam fastball (FF), 49.5% to 44.6%."
      }
    },
    {
      heading: "Comparing unequal samples",
      body: "Gausman pitched in 23 games for Toronto and nine for Chicago. Raw counts would favor Toronto. To compare locations, I divided each cell’s count by the total pitches on that map. The highlighted spot went from 15 of 2,101 pitches to 20 of 848, a gain of 1.64 percentage points.",
      figure: {
        src: "/projects/relay-compare.webp",
        width: 2472,
        height: 1504,
        mobile: { src: "/projects/relay-compare-mobile.webp", width: 780, height: 1456 },
        alt: "Pitch location comparison with the largest increase highlighted low on Gausman’s throwing-arm side. Its share rose from 0.71% to 2.36%.",
        caption: "Toronto, March 27 to August 1, versus Chicago, August 7 to September 23. Orange marks a higher share in Chicago and blue a lower share."
      }
    },
    {
      heading: "Testing the heatmaps",
      body: "Relay also shows the two periods side by side. In a Playwright test, I give both heatmaps the same distribution and double the pitch counts in one. The test checks that the labels show different totals while the maps match pixel for pixel.",
      evidence: {
        url: "https://github.com/Awilkes21/Relay/blob/main/frontend/e2e/research.spec.ts",
        label: "Read the browser test"
      }
    }
  ]
};

const matchmaking: ProjectStudy = {
  slug: "matchmaking-platform",
  name: "Matchmaking Platform",
  title: "Balancing teams and wait times",
  metaDescription: "Andrew Wilkes tested a matchmaking algorithm in simulated queues and used Redis and PostgreSQL to prevent duplicate assignments and rating updates.",
  preview: "My service finds ten players of similar skill and splits them into teams. In a 1,000-player simulation, rotating through the queue raised the match count from 0 to 90.",
  summary:
    "I built a service that groups players by skill, splits them into two teams and asks all ten to accept. Once they agree, it simulates a game and updates their ratings. I wanted to see what would happen if the first people in line couldn’t play together.",
  stack: "TypeScript, Node.js, Redis, RabbitMQ, PostgreSQL",
  cover: {
    src: "/projects/matchmaking.webp",
    width: 1500,
    height: 923,
    mobile: { src: "/projects/matchmaking-mobile.webp", width: 716, height: 1020 },
    alt: "Two proposed teams of five with nine players ready and one deciding whether to accept the match.",
    caption: "Players have 20 seconds to accept. This React screen shows a test match with one response outstanding."
  },
  sections: [
    {
      heading: "Why the queue stalled",
      body: "In one simulation, the first 100 players had skill ratings too far apart to form a match. The next 900 had identical ratings. Each second the matchmaker checked the same 100 people at the front, so the others never got a chance to play."
    },
    {
      heading: "Rotating through the queue",
      body: "I reserved ten spots in each check for the players who had waited longest. I rotated the other 90 spots through the queue. That change produced 90 matches in the same simulation. In a smaller queue, both versions matched 90 of 100 players, but the 95th percentile wait rose from 12 to 39 seconds.",
      figure: "queue-results"
    },
    {
      heading: "Choosing two teams",
      body: "The longer a player waits, the wider the range of ratings they can play against. I sort candidates by rating once and track queue order as the search moves through the list. For each group of ten, the matchmaker checks all 126 distinct ways to split the players into teams of five and picks the smallest gap in average rating."
    },
    {
      heading: "Measuring the search",
      body: "I ran each version 40 times on the same 500 candidates. After I removed repeated sorting and fixed how the search prioritized waiting players, the 95th percentile time to select and balance teams fell from 11.0 to 4.7 milliseconds. This local benchmark excludes network and database calls."
    },
    {
      heading: "Reserving all ten players",
      body: "Two workers can pick the same player before either sends a proposal. A Lua script in Redis checks the version of each queue entry and reserves all ten players in one atomic operation. If someone leaves and rejoins, the old request fails without reserving anyone. My integration test gives two workers the same group and checks that only one succeeds."
    },
    {
      heading: "Counting a result once",
      body: "RabbitMQ can deliver a game result more than once. The ratings service records the message ID, match ID and rating changes in one PostgreSQL transaction. The message ID catches repeat deliveries. The match ID prevents a second update if the same result arrives in a new message."
    }
  ]
};

const chainReaction: ProjectStudy = {
  slug: "chain-reaction",
  name: "Chain Reaction",
  title: "Testing a puzzle game with bots",
  metaDescription: "Andrew Wilkes used a shared C# engine to test a puzzle game with 70,000 simulated runs and compare native and WebAssembly builds.",
  preview: "I tested the difficulty of my circuit puzzle game with 70,000 simulated runs. The game and the bots share one C# engine.",
  summary:
    "Players build circuits to reach a target score in three shots. An early bot won all 1,000 games I ran on Classic difficulty. When I tested the first move on its own, the same bot missed all 56 chances to clear the opening round in one shot.",
  stack: "C#, .NET, Godot, WebAssembly",
  source: "https://github.com/Awilkes21/chain-reaction/tree/demo",
  demo: { url: "/projects/chain-reaction/play/index.html", label: "Play in browser" },
  download: "/projects/chain-reaction/ChainReaction-win-x64.zip",
  cover: "gameplay",
  sections: [
    {
      heading: "One engine for play and tests",
      body: "I separated the scoring rules from the Godot interface so I could run the same C# simulation from the command line. On each shot, the test runner compares the bot’s preview with the actual score, energy, board and sequence of events. If they disagree, it reports the random seed and shot number so I can replay the failure.",
      figure: "engine"
    },
    {
      heading: "Finding the moves the bot missed",
      body: "I wrote a separate search that tried 7,203 starting layouts across all 252 opening hands, with no redraws. It found ways to cross tracks and recombine signals that the bot never tried. After I added those moves, the bot matched the best first-shot score on all 252 hands."
    },
    {
      heading: "Comparing strategies",
      body: "I gave seven bots the same 2,500 starting seeds on each of four difficulties. Planner and Expert both won every Classic game. On Redline, the hardest setting, Expert explored more layouts and follow-up shots and won 317 more games than Planner.",
      figure: "bot-results"
    },
    {
      heading: "The browser version",
      body: "I reused the C# engine through .NET WebAssembly for three browser challenges. To check that the rules match, I replay the same moves in the native and browser builds and compare their responses, including the order of events. The full nine-round game runs on Windows.",
      evidence: {
        url: "https://github.com/Awilkes21/chain-reaction/tree/main/Web",
        label: "View the browser code and tests"
      }
    }
  ]
};

export const capstone: ProjectStudy = {
  slug: "leftovers",
  name: "Leftovers",
  title: "Accounts and saved recipes",
  metaDescription: "For his Ohio State team capstone, Andrew Wilkes implemented authentication, user profiles and recipe favorites with Flask and SQLite.",
  preview: "I built sign-in, user profiles and recipe favorites for our cooking app.",
  summary:
    "My Ohio State capstone team built Leftovers to suggest recipes from ingredients people have on hand. I built registration, sign-in and profiles so people could save recipes and find them again on their next visit.",
  stack: "Python, Flask, SQLAlchemy, SQLite",
  source: "https://github.com/ArnaudCabello/CSE5914Leftovers",
  cover: {
    src: "/projects/leftovers-profile.webp",
    width: 1590,
    height: 1062,
    mobile: { src: "/projects/leftovers-profile-mobile.webp", width: 780, height: 1360 },
    alt: "Leftovers profile with four saved recipes, including Lemon Garlic Pasta and Roasted Tomato Soup.",
    caption: "A sample account with four favorites. Each recipe name links to its ingredients and instructions."
  },
  sections: [
    {
      heading: "From sign-up to profile",
      body: "I stored password hashes and used Flask-Login to start a session when someone registered. The profile route takes the account ID from that session to load the right list of favorites. Visitors can read recipes before signing in."
    },
    {
      heading: "Preventing duplicate favorites",
      body: "Two people can save the same recipe, but neither should see it twice. I made the combination of user ID and recipe ID unique in SQLite. The delete query checks both IDs so removing a recipe from one profile leaves the other person’s list intact."
    },
    {
      heading: "Keeping titles on the profile",
      body: "I stored the recipe name alongside its ID so the profile could display favorites without a search request for each title. A saved name can fall out of date if someone renames the recipe.",
      figure: {
        src: "/projects/leftovers-recipe.webp",
        width: 1272,
        height: 962,
        mobile: { src: "/projects/leftovers-recipe-mobile.webp", width: 780, height: 904 },
        alt: "Lemon Garlic Pasta recipe with the Unfavorite button visible.",
        caption: "Opening Lemon Garlic Pasta from the sample profile shows the option to remove it."
      }
    }
  ]
};

export const featuredProjects = [axiom, matchmaking, relay, chainReaction];
export const projectStudies = [...featuredProjects, capstone];
