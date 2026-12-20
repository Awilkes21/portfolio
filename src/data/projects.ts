type EngineeringSection = {
  heading: string;
  body: string;
};

export type ProjectStudy = {
  slug: string;
  name: string;
  title: string;
  preview: string;
  summary: string;
  stack: string;
  source: string;
  demo?: string;
  sections: EngineeringSection[];
};

const relay: ProjectStudy = {
  slug: "relay",
  name: "Relay",
  title: "A workspace for baseball analysis",
  preview: "Compare pitchers and track changes in pitch movement and location across seasons.",
  summary:
    "I built Relay to compare pitchers across seasons. When you change a filter, the API queries a local cache of pitch data instead of fetching it again from Statcast.",
  stack: "React, TypeScript, FastAPI, DuckDB",
  source: "https://github.com/Awilkes21/Relay",
  demo: "https://relay-pfvu.onrender.com/",
  sections: [
    {
      heading: "Comparing two pitchers",
      body: "Enter “Compare Kevin Gausman and Dylan Cease in 2025” and Relay opens Compare with the pitchers and season selected. A narrower query like “Gausman pitch mix 2025” opens the Pitcher Profile, where you can see how his pitch usage changed game by game."
    },
    {
      heading: "Querying a local copy of Statcast",
      body: "I cache pitch data in local Parquet files. When you change a filter in React, the FastAPI backend queries those files with DuckDB. You can switch between seasons without waiting on another Statcast request. The hosted demo uses a curated dataset."
    },
    {
      heading: "Turning a question into query parameters",
      body: "I used rules to extract the pitcher, season, and type of comparison from a question. An optional local language model handles more flexible phrasing. In both cases, Relay validates the parameters and passes them to a predefined query."
    },
    {
      heading: "Small samples",
      body: "The Compare view puts pitch counts alongside movement, location, and usage changes. It flags low counts by pitch type. That matters for a pitch like a splitter that only appeared a few times in either window."
    }
  ]
};

const axiom: ProjectStudy = {
  slug: "axiom",
  name: "Axiom",
  title: "Scheduling for esports teams",
  preview: "Esports teams schedule practice matches and get live updates when invitations change.",
  summary:
    "Esports teams can find practice opponents, manage rosters, and schedule matches in Axiom. I designed the invitation flow so teams can see a match on their calendar even if they miss the live update.",
  stack: "Next.js, Express, PostgreSQL, WebSockets",
  source: "https://github.com/Awilkes21/axiom",
  sections: [
    {
      heading: "Scheduling a practice match",
      body: "A practice match starts as a pending invitation tied to two teams and a time. The Express API handles the workflow and stores its state in PostgreSQL. Players can browse open practice requests or work from their team's calendar."
    },
    {
      heading: "If a notification fails",
      body: "I separated the database write from the live notification. After PostgreSQL saves the invitation, the API publishes an event to a WebSocket service. If that step fails, the client still gets the invitation the next time it fetches the schedule."
    },
    {
      heading: "Testing the full stack",
      body: "Docker Compose runs the Next.js frontend, Express API, WebSocket service, and PostgreSQL. Nginx routes browser traffic to the right service under one origin. CI builds the stack, checks service health, and runs backend tests."
    }
  ]
};

const leftovers: ProjectStudy = {
  slug: "leftovers",
  name: "Leftovers",
  title: "Recipe search by ingredient",
  preview: "Search by ingredient and rank recipes by the share of ingredients you have on hand.",
  summary:
    "For our senior capstone, my team built a recipe search engine that ranks recipes by the share of ingredients you have on hand.",
  stack: "Python, Flask, Elasticsearch, SQLite",
  source: "https://github.com/ArnaudCabello/CSE5914Leftovers",
  sections: [
    {
      heading: "Ranking partial matches",
      body: "A recipe can be useful even if you’re missing ingredients. Flask sends ingredient terms and optional tag filters to Elasticsearch, which returns up to 100 candidate recipes. The app then ranks those candidates by the share of each recipe’s ingredients that appear in the search."
    },
    {
      heading: "Two matches, different scores",
      body: "Suppose you have eggs and flour. Two recipes call for both ingredients, but one needs two more ingredients and the other needs six. We show the shorter recipe first because you have a larger share of what it calls for."
    }
  ]
};

export const projectStudies = [relay, axiom, leftovers];
