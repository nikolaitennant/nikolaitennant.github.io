import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Download } from "lucide-react";
import { pageMetadata, reportImages } from "@/lib/pageMetadata";
import { premierLeague } from "@/data/portfolio";
import { chelsea, fixtures, scores } from "./forecasts";
import Explorer from "./Explorer";
import styles from "./football.module.css";

export const metadata = pageMetadata(
  premierLeague.explorer, "Premier League forecasts | Nikolai Tennant",
  "Explore 300 historical Premier League matches and compare my LightGBM model’s probabilities with those implied by the odds.",
  "What did my model see in Chelsea against Liverpool?", reportImages["premier-league"],
);

const forecasts = [
  ["Odds alone", scores("market")],
  ["Model without ratings", scores("fixed")],
  ["Full model", scores("model")],
] as const;

export default function Football() {
  return <article data-pip-view="football" className={styles.page}>
    <Link href="/projects/#premier-league" className={styles.back}><ArrowLeft size={15} /> Projects</Link>
    <header className={styles.intro}>
      <p className="work-credit">Premier League · Brown, 2022 · Revisited in 2026</p>
      <h1>What did my model see in Chelsea against Liverpool?</h1>
      <p>I’m a Chelsea fan, so I was rather pleased to discover that one of the two draws my model called correctly in its first test was our 2–2 with Liverpool.</p>
      <p>The odds favoured Liverpool. When I ran my old model again, it gave a draw a 36% chance. That was just enough to put a draw first. I wanted to see what happened across the whole test.</p>
    </header>
    <Explorer games={fixtures} start={chelsea.id} />
    <section className={styles.study}>
      <h2>Did the extra information help?</h2>
      <p>At Brown, I combined odds with team ratings built from FIFA and Fantasy Premier League data. I went back to the same fixtures and tested the model with and without those ratings. I also converted the odds directly into probabilities.</p>
      <table>
        <caption>Forecast errors across 300 matches. Lower is better in both columns.</caption>
        <thead><tr><th scope="col">Forecast</th><th scope="col">Draw error ↓</th><th scope="col">All outcomes ↓</th></tr></thead>
        <tbody>{forecasts.map(([label, metrics]) =>
          <tr key={label}><th scope="row">{label}</th><td>{metrics.brier}</td><td>{metrics.loss}</td></tr>)}</tbody>
      </table>
      <p className={styles.explain}>The first score measures the average squared error in the probability of a draw (Brier score). The second measures how much probability each forecast gave the actual result (log loss).</p>
      <p>My model estimated draw probabilities a little better in the first 150 games and worse in the next 150. Across all three outcomes, the odds did better in both periods. I wouldn’t claim an edge on that evidence.</p>
      <p>My next question is whether knowing the starting line-ups changes the answer. I’d compare forecasts with and without that information against odds recorded at the same time, then score them on a season the model has never seen.</p>
      <details>
        <summary>How I checked the forecasts</summary>
        <p>I started with 457 fixtures. The first seven provided history for the lagged columns in the original data. I trained on the first 150 usable rows and tested on the next 150. I then trained on the first 300 and tested on the final 150. The original inputs included the referee, decimal odds and team ratings. The lags refer to previous rows in the list of matches, which can involve other clubs.</p>
        <p>For each game I took the reciprocal of each Bet365 price and divided it by the sum of all three reciprocals. That gives probabilities that add up to one. I also refitted the model with all team ratings and their differences held constant. This comparison can’t separate the contributions of FIFA and Fantasy Premier League.</p>
        <p>This is a retrospective refit using LightGBM 4.6.0 and the settings in the original notebook. It reproduces the first confusion matrix. Some fixtures on either side of each split share a date. I chose the original settings using these data, and I can’t verify when each price became available. This exercise can’t establish performance on future fixtures.</p>
        <p><a href={premierLeague.github + "/tree/beee21fe58a448070755475fccb4478b2e9fcddb"}>Archived code and data <ArrowUpRight size={14}/></a> · <a href="https://github.com/nikolaitennant/nikolaitennant.github.io/blob/main/scripts/football/refit.py">Refit script <ArrowUpRight size={14}/></a></p>
      </details>
      <div className={styles.sources}>
        <a href="/projects/football/match-forecasts.csv" download><Download size={15} /> Download forecasts (CSV)</a>
        <Link href={premierLeague.report}>Original study</Link>
        <Link href="/blog/predicting-draws/">Why the favourite missed every draw</Link>
      </div>
    </section>
  </article>;
}
