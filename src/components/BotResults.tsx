"use client";

import { useState } from "react";
import { runsPerPair, type BotStudy } from "@/lib/bot-results";
import styles from "./ChainReaction.module.css";

export function BotResults({ study }: { study: BotStudy }) {
  const [mode, setMode] = useState("Redline");
  const { results } = study.find((row) => row.mode === mode)!;
  const total = runsPerPair * study.length * results.length;

  return (
    <figure className={styles.results}>
      <fieldset>
        <legend>Bot win rates by difficulty</legend>
        {study.map(({ mode: name }) => (
          <label key={name}>
            <input type="radio" name="difficulty" value={name} checked={mode === name} onChange={() => setMode(name)} />
            <span>{name}</span>
          </label>
        ))}
      </fieldset>
      <ul aria-label={mode + " bot win rates"} aria-live="polite" aria-atomic="true">
        {results.map(({ bot, wins }) => {
          const rate = (wins * 100 / runsPerPair).toFixed(2) + "%";
          return (
            <li key={bot}>
              <span>{bot}</span>
              <span aria-hidden="true" className={styles.track}><span style={{ width: rate }} /></span>
              <span>{rate}</span>
            </li>
          );
        })}
      </ul>
      <figcaption>
        {total.toLocaleString("en-US")} simulated runs · {runsPerPair.toLocaleString("en-US")} per bot and difficulty ·{" "}
        <a href="/projects/chain-reaction/results.csv" download>Download results (CSV)</a>
      </figcaption>
    </figure>
  );
}
