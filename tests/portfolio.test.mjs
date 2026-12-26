import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { test } from "node:test";
import { featuredProjects, projectStudies } from "../src/data/projects.ts";
import { parseBotResults, runsPerPair } from "../src/lib/bot-results.ts";

const csv = readFileSync("public/projects/chain-reaction/results.csv", "utf8");

test("every study has a unique route and its local assets exist", () => {
  const slugs = new Set(projectStudies.map(({ slug }) => slug));
  assert.equal(slugs.size, projectStudies.length);
  function check(path) {
    assert.ok(existsSync("public" + path), path);
  }
  for (const { slug } of featuredProjects) {
    assert.ok(slugs.has(slug));
    check(`/projects/${slug}-preview.webp`);
  }
  for (const { cover, sections, download } of projectStudies) {
    if (download) check(download);
    for (const figure of [cover, ...sections.map(({ figure }) => figure)]) {
      if (typeof figure !== "object") continue;
      check(figure.src);
      if (figure.mobile) check(figure.mobile.src);
    }
  }
});

test("the chart joins results by bot and mode independently of CSV order", () => {
  const [header, ...rows] = csv.trim().split(/\r?\n/);
  const study = parseBotResults(csv);
  assert.deepEqual(parseBotResults([header, ...rows.reverse()].join("\r\n")), study);
  const { results } = study.find(({ mode }) => mode === "Redline");
  const wins = Object.fromEntries(results.map(({ bot, wins }) => [bot, wins]));
  assert.equal(wins.Expert - wins.Planner, 317);
  assert.equal(wins.Expert / runsPerPair, 0.9004);
});

test("missing, duplicate, unknown and invalid results fail the build", () => {
  const rows = csv.trim().split(/\r?\n/);
  assert.throws(() => parseBotResults(rows.slice(0, -1).join("\n")));
  assert.throws(() => parseBotResults(csv.trim() + "\n" + rows[1]));
  assert.throws(() => parseBotResults(csv.replace("rookie", "unknown")));
  for (const bad of ["", "-1", "1.5", "2501", "12x"]) {
    assert.throws(() => parseBotResults(csv.replace("rookie,Classic,770,", `rookie,Classic,${bad},`)));
  }
});
