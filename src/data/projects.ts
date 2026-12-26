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
  preview: string;
  summary: string;
  stack: string;
  source?: string;
  sourceLabel?: string;
  download?: string;
  demo?: ProjectLink;
  cover?: Screenshot | "gameplay";
  sections: EngineeringSection[];
};

const axiom: ProjectStudy = {
  slug: "axiom",
  name: "Axiom",
  title: "Booking practice matches for esports teams",
  preview: "Esports teams can book practice matches, find opponents and manage their rosters.",
  summary:
    "I built Axiom to help esports captains arrange practice matches, known as scrims. Captains can see when their players are free, browse other teams’ openings and negotiate a time. Once both teams agree, the match appears on both schedules.",
  stack: "Next.js, TypeScript, Express, PostgreSQL, Socket.IO",
  source: "https://github.com/Awilkes21/axiom/tree/MVP",
  sourceLabel: "Source on GitHub (MVP)",
  cover: {
    src: "/projects/axiom.webp",
    width: 1344,
    height: 778,
    alt: "Weekly practice calendar with a roster grid, a confirmed match against Meridian and an invitation from High Water.",
    caption: "Daybreak’s Friday schedule in the read-only demo. The teams and players are fictional."
  },
  sections: [
    {
      heading: "Finding a full lineup",
      body: "Five players may be free at 7 PM and a different five at 8 PM. For a two-hour practice, Axiom checks which players can make all four half-hour slots. Captains see the available starters and substitutes separately, along with any invitations that overlap that time.",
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
      body: "Two opponents might accept overlapping offers from the same team at the same time. I put the booking rule in PostgreSQL so it applies to direct invitations and negotiated offers alike. A trigger locks the teams in order of team ID and checks for conflicts. Back-to-back practices are allowed, but overlapping ones are rejected."
    },
    {
      heading: "Testing simultaneous bookings",
      body: "My integration test locks the team that both opponents want to play. It sends two booking requests to the Express API and releases the lock only once PostgreSQL shows both requests waiting. One succeeds and the other gets an HTTP 409 conflict. The test also checks that only one match was confirmed and the other proposal is still pending.",
      evidence: {
        url: "https://github.com/Awilkes21/axiom/blob/MVP/backend/integration/booking-race.mjs",
        label: "Read the test"
      }
    },
    {
      heading: "Schedule updates",
      body: "After the API saves a change, a Socket.IO service notifies the affected teams. Their browsers fetch the latest schedule. A player who was offline can catch up by loading the calendar, even if they missed every notification."
    }
  ]
};

const relay: ProjectStudy = {
  slug: "relay",
  name: "Relay",
  title: "How did Kevin Gausman’s pitch mix change in Chicago?",
  preview: "Compare pitch movement, location and usage across six seasons of Statcast data for 466 pitchers.",
  summary:
    "I built Relay to answer questions I had while watching baseball. In 2026, Kevin Gausman threw fewer splitters for the Cubs than for the Blue Jays. But he chose the pitch more often in Chicago, even as its average speed held at 84.0 mph.",
  stack: "React, TypeScript, Python, FastAPI, DuckDB",
  source: "https://github.com/Awilkes21/Relay",
  demo: {
    url: "https://relay-pfvu.onrender.com/?view=compare&pitcher_id=592332&a_start=2026-03-27&a_end=2026-08-01&b_start=2026-08-07&b_end=2026-09-23&section=location_delta",
    label: "Live demo (earlier build)"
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
      heading: "One season, two teams",
      body: "Clicking a club’s pitch count on Gausman’s profile opens those pitches in the explorer. I compared his 790 splitters in 2,140 pitches for Toronto with 387 in 863 for Chicago. His usage rose from 36.9% to 44.8%, a difference of 7.9 percentage points.",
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
      heading: "Comparing locations",
      body: "A map of raw pitch counts would favor Toronto because Gausman pitched there longer. I divided each cell’s count by the number of pitches inside that period’s map. The highlighted spot low in the zone went from 15 of 2,101 pitches to 20 of 848. That’s an increase of 1.64 percentage points across all pitch types.",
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
      heading: "Testing the maps",
      body: "I wrote a browser test that doubles every cell count and the total for one of two identical heatmaps. It checks that the sample labels show different totals while the two canvases still render identical pixels.",
      evidence: {
        url: "https://github.com/Awilkes21/Relay/blob/main/frontend/e2e/research.spec.ts",
        label: "Read the browser test"
      }
    },
    {
      heading: "Choosing the dataset",
      body: "I wanted enough history to compare seasons without losing short stints like Gausman’s nine games in Chicago. I selected pitchers who threw at least 100 classified pitches in 2026 and in at least two other seasons since 2021. Keeping their full history over those six seasons gave me 2,605,630 regular-season pitches from 466 pitchers. All 30 clubs are represented, but team totals cover only those pitchers."
    },
    {
      heading: "From a question to a link",
      body: "Ask Relay turns a question like “Kevin Gausman’s 2026 splitter profile” into the same filters as the React controls. FastAPI validates the filters and DuckDB reads the matching columns from Parquet. The browser gets the season summary without downloading every pitch. A shared URL reopens the selected pitcher, year and pitch type."
    }
  ]
};

const matchmaking: ProjectStudy = {
  slug: "matchmaking-platform",
  name: "Matchmaking Platform",
  title: "Finding a fair match in a crowded queue",
  preview: "The matchmaker finds ten players with similar skill ratings and splits them into two balanced teams of five.",
  summary:
    "I built a service that matches players by skill, checks that all ten are ready and updates their ratings after a game. In one simulation, 900 players had identical ratings, yet the service couldn’t start a single match.",
  stack: "TypeScript, Node.js, Redis, RabbitMQ, PostgreSQL",
  cover: {
    src: "/projects/matchmaking.webp",
    width: 1500,
    height: 923,
    mobile: { src: "/projects/matchmaking-mobile.webp", width: 716, height: 1020 },
    alt: "Two proposed teams of five with nine players ready and one deciding whether to accept the match.",
    caption: "The 20-second ready check in the React client, using simulated players."
  },
  sections: [
    {
      heading: "Why the queue stalled",
      body: "The matchmaker checked only the first 100 people in line. In my test, their ratings were 2,000 points apart, so they couldn’t play together. Every second the service checked those same 100 people again. It never reached the 900 players behind them."
    },
    {
      heading: "Looking farther down the queue",
      body: "I changed the matchmaker to keep checking the ten people who had waited longest and use the other 90 spots to look farther down the line. It formed 90 matches for the 900 players it had missed. The change came at a cost in a smaller queue. Both approaches matched 90 of 100 players, but the 95th percentile wait rose from 12 to 39 seconds.",
      figure: "queue-results"
    },
    {
      heading: "Balancing two teams",
      body: "The longer players wait, the wider the range of ratings the matchmaker will accept. Once it finds ten players, it puts one on Team A and tries every choice of four teammates from the remaining nine. That covers all 126 ways to split the group without counting the same teams twice. It chooses the two teams with the closest average ratings."
    },
    {
      heading: "Reserving players for one match",
      body: "Two matchmaking workers can pick the same player before either one sends a match proposal. A Lua script in Redis checks and reserves all ten players in one operation. If anyone has left the queue or joined another match, the script cancels the proposal without reserving anyone."
    },
    {
      heading: "Counting a result once",
      body: "Once all ten players accept, the service simulates a game and sends the result through RabbitMQ. The ratings service saves the match ID, message ID and Elo changes in one PostgreSQL transaction. If the same result arrives again, the service recognizes it and skips the update."
    }
  ]
};

const chainReaction: ProjectStudy = {
  slug: "chain-reaction",
  name: "Chain Reaction",
  title: "Testing game difficulty with bots",
  preview: "Players build circuits to reach a target score in three shots. I tested the game’s difficulty with 70,000 simulated runs.",
  summary:
    "Players connect parts that split, store and amplify signals. One of my early bots won all 1,000 games I ran on Classic difficulty. When I tested the opening move separately, it missed all 56 chances to clear the first round in one shot.",
  stack: "C#, .NET 10, Godot 4, xUnit",
  source: "https://github.com/Awilkes21/chain-reaction/tree/demo",
  download: "/projects/chain-reaction/ChainReaction-win-x64.zip",
  cover: "gameplay",
  sections: [
    {
      heading: "One simulator for players and bots",
      body: "As a player drags a part into place, the game previews the score. The C# engine takes the layout, inputs and current state and returns a sequence of events. Godot animates each pulse. My command-line lab uses those same events to test moves without waiting for an animation.",
      figure: "engine"
    },
    {
      heading: "Checking every opening",
      body: "I wanted to know the best possible first shot without a redraw. I enumerated 7,203 starter layouts and reused their scores across all 252 opening hands. In 56 hands, one shot was enough. The original planner found none of those clears. I taught it to cross the lower track and bring split signals back together. The revised planner matched the best score on all 252 hands."
    },
    {
      heading: "Comparing bot strategies",
      body: "I ran seven bots through the same 2,500 seeds on four difficulties. On Classic, both planning bots won every run. On Redline the final target rises to 23,500. Expert looked at more layouts and follow-up shots, winning 317 more runs than Planner.",
      figure: "bot-results"
    },
    {
      heading: "Rewiring between shots",
      body: "In the recording, a Vault stores a signal worth 320. Moving it to the front lets the amplifiers work on that energy a second time. When I locked Expert’s wiring after the first shot of each round, its Redline wins fell from 2,251 to 1,263 on the same 2,500 seeds. I kept rewiring free. The experiment showed how much the bot relied on that move. Whether players enjoy rebuilding between shots is still an open question."
    }
  ]
};

export const capstone: ProjectStudy = {
  slug: "leftovers",
  name: "Leftovers",
  title: "User profiles and saved recipes",
  preview: "For our Ohio State capstone, I built user accounts, profiles and saved recipes for a cooking app.",
  summary:
    "For our senior capstone at Ohio State, my team built Leftovers to suggest recipes based on ingredients people have at home. I handled authentication, user profiles and recipe favorites.",
  stack: "Python, Flask, Flask-Login, SQLAlchemy, SQLite",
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
      heading: "Registration and sign-in",
      body: "I used Flask-Login to sign people in as soon as they registered. The profile page uses the account ID from the session to load that person’s favorites. Signed-out visitors go to the login page first."
    },
    {
      heading: "Preventing duplicate favorites",
      body: "I stored each favorite as a user ID and a recipe ID in SQLite. A unique constraint on that pair prevents duplicate entries on the same profile. Two people can save the same recipe, and removing it from one profile leaves the other person’s list intact."
    },
    {
      heading: "Recipe controls",
      body: "The recipe page checks whether the signed-in user has already saved the recipe. It shows a Favorite or Unfavorite button based on that lookup. Signed-out visitors can still read the recipe.",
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

export const featuredProjects = [axiom, relay, matchmaking, chainReaction];
export const projectStudies = [...featuredProjects, capstone];
