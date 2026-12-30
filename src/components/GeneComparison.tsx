"use client";

import { useState } from "react";
import styles from "./GeneComparison.module.css";

import { geneComparison, inputs, models, trends } from "@/data/geneComparison";

function Choices<T extends string>({ label, options, value, select }: {
  label: string; options: readonly T[]; value: T; select: (option: T) => void;
}) {
  return <fieldset className={styles.choices}>
    <legend>{label}</legend>
    <div>{options.map(option => <button key={option} type="button" aria-pressed={value === option}
      onClick={() => select(option)}>{option}</button>)}</div>
  </fieldset>;
}

export default function GeneComparison() {
  const [model, setModel] = useState<typeof models[number]>(models[0]);
  const [input, setInput] = useState<typeof inputs[number]>(inputs[0]);
  const { correct, ranking, repeated, accuracy } = geneComparison(model, input);

  return <figure aria-labelledby="comparison-title" className={styles.demo}>
    <figcaption id="comparison-title">A worked example <span>Simulated data</span></figcaption>
    <div className={styles.controls}>
      <Choices label="Clock" options={models} value={model} select={setModel} />
      <Choices label="RNA input" options={inputs} value={input} select={setInput} />
    </div>
    <div className={styles.metrics} role="status" aria-atomic="true">
      <div><strong>{accuracy}%</strong> accuracy<span>{correct} of 20 predictions correct</span></div>
      <div><strong>{repeated} / 4</strong> genes<span>Same trend in both groups</span></div>
      <span className="sr-only">Genes ranked {ranking.join(", ")}</span>
    </div>
    <table aria-label="Age-related changes in expression for the top four genes">
      <thead><tr><th scope="col">Rank</th><th scope="col">Gene</th><th scope="col">Group 1</th><th scope="col">Group 2</th><th scope="col">Match</th></tr></thead>
      <tbody>{ranking.map((gene, i) => {
        const [first, second] = trends[gene];
        return <tr key={gene}>
          <td>{i + 1}</td><th scope="row">{gene}</th>
          {[first, second].map((trend, index) => <td key={index}><span aria-hidden="true" className={styles.arrow}>{trend > 0 ? "↗" : "↘"}</span>
            <span className="sr-only">{trend > 0 ? "Higher" : "Lower"} with age</span></td>)}
          <td><span className={first === second ? styles.match : undefined}>{first === second ? "Yes" : "No"}</span></td>
        </tr>;
      })}</tbody>
    </table>
    <p>Arrows show whether expression rises ↗ or falls ↘ with age in two groups of animals. The genes are ranked by their influence on the clock trained in group 1.</p>
    <p>Compare both clocks with raw counts. Which would you choose for predicting age? Which list would you take to the lab?</p>
    <small>These four invented scenarios illustrate the question. They contain no experimental results or fitted models.</small>
  </figure>;
}
