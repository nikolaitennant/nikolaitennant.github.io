"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { Fixture } from "./forecasts";
import MatchGraphic from "./MatchGraphic";
import styles from "./football.module.css";

export default function Explorer({ games, start }: { games: Fixture[]; start: number }) {
  const [club, setClub] = useState("");
  const [chosen, setChosen] = useState(start);
  const clubs = Array.from(new Set(games.flatMap(g => [g.home, g.away]))).sort();
  const options = club ? games.filter(g => g.home === club || g.away === club) : games;
  const position = Math.max(0, options.findIndex(g => g.id === chosen));
  const game = options[position];
  return <section className={styles.explorer} aria-label="Match forecasts" data-pip-clear>
    <div className={styles.fields}>
      <label>Filter by club
        <select id="club" value={club} onChange={event => {
          const team = event.target.value;
          setClub(team);
          const selected = team && game.home !== team && game.away !== team
            ? games.find(g => g.home === team || g.away === team) : game;
          setChosen(selected?.id ?? start);
        }}>
          <option value="">All clubs · {games.length} matches</option>
          {clubs.map(name => <option key={name}>{name}</option>)}
        </select>
      </label>
      <div className={styles.picker}>
        <label htmlFor="fixture">Choose a fixture</label>
        <button type="button" disabled={!position} aria-label="Previous match" onClick={() => setChosen(options[position - 1].id)}><ChevronLeft size={19} /></button>
        <select id="fixture" value={game.id} onChange={event => setChosen(Number(event.target.value))}>
          {options.map(g => <option key={g.id} value={g.id}>{g.home} v {g.away} · {g.date}</option>)}
        </select>
        <button type="button" disabled={position === options.length - 1} aria-label="Next match" onClick={() => setChosen(options[position + 1].id)}><ChevronRight size={19} /></button>
      </div>
    </div>
    <div aria-live="polite" aria-atomic="true">
      <MatchGraphic game={game} />
      <p className={styles.odds}>Decimal odds · {game.home} {game.prices[0].toFixed(2)} / Draw {game.prices[1].toFixed(2)} / {game.away} {game.prices[2].toFixed(2)}</p>
    </div>
  </section>;
}
