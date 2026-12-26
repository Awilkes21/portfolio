const bots = ["Rookie", "Standard", "Adaptive", "Deep", "Builder", "Planner", "Expert"];
const difficulties = ["Classic", "Standard", "Overtime", "Redline"];

// The published Lab export pairs seeds 410001–412500 for each bot and difficulty.
export const runsPerPair = 2500;

// The Lab writes unquoted names followed by integer measurements.
export function parseBotResults(csv: string) {
  const [header, ...rows] = csv.trim().split(/\r?\n/);
  if (header.split(",").slice(0, 3).join(",") !== "bot,mode,wins") {
    throw new Error("Expected the Lab results export with bot,mode,wins columns");
  }

  const results = new Map<string, number>();
  for (const row of rows) {
    const [bot, mode, count] = row.split(",");
    const key = bot + "," + mode;
    if (results.has(key) || !/^\d+$/.test(count) || Number(count) > runsPerPair) {
      throw new Error(`Invalid or duplicate win count for ${key}`);
    }
    results.set(key, Number(count));
  }
  if (results.size !== bots.length * difficulties.length) {
    throw new Error("Expected one result for each bot and difficulty");
  }

  return difficulties.map((mode) => ({
    mode,
    results: bots.map((bot) => {
      const wins = results.get(bot.toLowerCase() + "," + mode);
      if (wins === undefined) throw new Error(`Missing results for ${bot} on ${mode}`);
      return { bot, wins };
    })
  }));
}

export type BotStudy = ReturnType<typeof parseBotResults>;
