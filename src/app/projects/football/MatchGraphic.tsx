import type { Fixture } from "./forecasts";
import styles from "./football.module.css";

export default function MatchGraphic({ game }: { game: Fixture }) {
  return <figure className={styles.chart}>
    <figcaption>
      <span>{game.date} · Test {game.fold}</span>
      <strong>{game.home} {game.score} {game.away}</strong>
    </figcaption>
    <div className={styles.legend} aria-hidden="true">
      <span>My model</span><span>Implied by the odds</span>
    </div>
    {[game.home, "Draw", game.away].map((label, i) =>
      <div key={label} className={styles.outcome}>
        <span>{label}{i === game.actual && <small>Result</small>}</span>
        <div>
          {[game.model[i], game.market[i]].map((p, n) =>
            <div key={n} className={styles.bar}>
              <span className="sr-only">{n === 0 ? "My model" : "Implied by the odds"}</span>
              <div><span style={{ width: (100 * p) + "%" }} /></div>
              {(100 * p).toFixed(1)}%
            </div>
          )}
        </div>
      </div>
    )}
  </figure>;
}
