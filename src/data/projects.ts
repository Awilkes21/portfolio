type EngineeringSection = {
  heading: string;
  body: string;
};

export type ProjectStudy = {
  slug: string;
  name: string;
  title: string;
  summary: string;
  stack: string;
  source: string;
  demo?: string;
  sections: EngineeringSection[];
};

export const relay: ProjectStudy = {
  slug: "relay",
  name: "Relay",
  title: "A workspace for baseball analysis",
  summary:
    "Explore pitch-level Statcast data, compare a pitcher across seasons, or see how two pitchers differ in movement and location.",
  stack: "React, TypeScript, FastAPI, DuckDB",
  source: "https://github.com/Awilkes21/Relay",
  demo: "https://relay-pfvu.onrender.com/",
  sections: [
    {
      heading: "From a question to a comparison",
      body: "Enter “Compare Kevin Gausman and Dylan Cease in 2025” and Relay opens Compare with the pitchers and season selected. A narrower query like “Gausman pitch mix 2025” opens the Pitcher Profile, where you can see how his pitch usage changed game by game."
    },
    {
      heading: "Keep ingestion out of the request path",
      body: "Ingestion writes pitch-level Statcast data to a local Parquet cache. FastAPI uses DuckDB to query that cache, so moving between filters in the React interface doesn’t require another request to Statcast. The hosted demo ships with a curated dataset."
    },
    {
      heading: "Validate the action before querying",
      body: "The query entry turns a question into a structured research action. Built-in rules work on their own, with an optional local language model for more flexible phrasing. Both paths use the same validation and query code. The action supplies parameters to existing queries."
    },
    {
      heading: "Show the sample behind the change",
      body: "The Compare view puts pitch counts alongside movement, location, and usage changes. It flags low counts by pitch type. That matters for a pitch like a splitter that only appeared a few times in either window."
    }
  ]
};

const axiom: ProjectStudy = {
  slug: "axiom",
  name: "Axiom",
  title: "Scheduling for esports teams",
  summary:
    "Teams find practice opponents, schedule scrims, manage rosters, and see changes to invites and calendars as they happen.",
  stack: "Next.js, Express, PostgreSQL, WebSockets",
  source: "https://github.com/Awilkes21/axiom",
  sections: [
    {
      heading: "A scrim has a state",
      body: "A practice match starts as a pending invitation tied to two teams and a time. The Express API handles the workflow and stores its state in PostgreSQL. Players can browse open practice requests or work from their team's calendar."
    },
    {
      heading: "Save the change, then tell the other team",
      body: "The API writes the scrim before publishing an event to a separate WebSocket service. The live notification is best-effort. If publication fails, the saved invitation is still available the next time the client fetches the schedule."
    },
    {
      heading: "Run the services together",
      body: "Docker Compose runs the Next.js frontend, Express API, WebSocket service, and PostgreSQL. Nginx routes browser traffic to the right service under one origin. CI builds the stack, checks service health, and runs backend tests."
    }
  ]
};

const leftovers: ProjectStudy = {
  slug: "leftovers",
  name: "Leftovers",
  title: "Recipe search by ingredient",
  summary:
    "A senior capstone team project for finding recipes with ingredients you have and saving your preferences.",
  stack: "Python, Flask, Elasticsearch, SQLite",
  source: "https://github.com/ArnaudCabello/CSE5914Leftovers",
  sections: [
    {
      heading: "Search with a partial pantry",
      body: "A recipe can be useful even if you’re missing ingredients. Flask sends ingredient terms and optional tag filters to Elasticsearch, which returns up to 100 candidate recipes. The app then ranks those candidates by the share of each recipe’s ingredients that appear in the search."
    },
    {
      heading: "Make the match visible",
      body: "The results show the match as a percentage. Two matching ingredients cover half of a four-ingredient recipe, but only a quarter of an eight-ingredient recipe. That keeps the ranking focused on how much of a recipe you already have. The team built account and preference features around the search."
    }
  ]
};

export const projectStudies = [relay, axiom, leftovers];

export const earlierProjects = [
  {
    name: "CSE3902 Zelda Game",
    description:
      "A five-person C# course project. I worked on the HUD and save/load support.",
    source: "https://github.com/Awilkes21/CSE3902-Zelda-Game"
  },
  {
    name: "Global Natural Stones",
    description:
      "An Electron desktop app that I built with a small team for a local business.",
    source: "https://github.com/Awilkes21/GlobalNaturalStones"
  }
];
