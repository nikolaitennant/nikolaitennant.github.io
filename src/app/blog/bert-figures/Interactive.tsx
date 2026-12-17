"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { answer, attention, queries, questions, tokens } from "./example";
import s from "./figures.module.css";

function Choices({ label, options, selected, choose }: {
  label: string; options: string[]; selected: number; choose: (index: number) => void;
}) {
  return <div className={s.choices} role="group" aria-label={label}>
    {options.map((option, i) => (
      <button type="button" key={option} aria-pressed={i === selected} onClick={() => choose(i)}>{option}</button>
    ))}
  </div>;
}

const steps = ["1. Scale", "2. Softmax", "3. Mix"];
const explanations = [
  "Divide each query–key dot product by the square root of 64.",
  "Exponentiate each score, then divide by the sum of all three exponentials.",
  "Multiply each weight by the first component of its value vector (V₁). Add the three contributions.",
];

export function Attention() {
  const [query, setQuery] = useState(0);
  const [step, setStep] = useState(0);
  const { rows, total, denominator } = attention(query);
  return (
    <>
      <div className={s.query}>
        <strong>Query (Q)</strong>
        <Choices label="Query token" options={queries.map(q => q.label)} selected={query} choose={setQuery} />
      </div>
      <Choices label="Attention calculation" options={steps} selected={step} choose={setStep} />
      <div aria-live="polite" aria-atomic="true">
        <p className={s.hint}>{explanations[step]}</p>
        <table className={s.attention}>
          <thead><tr>
            <th scope="col">Key (K)</th>
            <th scope="col">{["Dot ÷ 8", "Share of total", "Weight × V₁"][step]}</th>
            <th scope="col">{["Score", "Weight", "Product"][step]}</th>
          </tr></thead>
          <tbody>
            {rows.map(row => {
              const amount = [row.score, row.weight, row.contribution][step];
              const maximum = [2, 1, total][step];
              return <tr key={row.key}>
                <th scope="row">{row.key}</th>
                <td>
                  {step === 0 && <>{row.dot} ÷ 8</>}
                  {step === 1 && <>e<sup>{row.score}</sup> ÷ {denominator.toFixed(3)}</>}
                  {step === 2 && <>{row.weight.toFixed(3)} × <b>{row.value}</b></>}
                </td>
                <td>{step === 0 ? amount : amount.toFixed(3)}
                  <span className={s.track} aria-hidden="true"><i style={{ width: (100 * amount / maximum) + "%" }} /></span>
                </td>
              </tr>;
            })}
          </tbody>
        </table>
        <div className={s.result}>
          {step === 0 && <span>Highest score for “{queries[query].label}”</span>}
          {step === 1 && <span>Sum of the weights</span>}
          {step === 2 && <span>First output component</span>}
          <b>{step === 0 ? rows.reduce((best,r) => r.score > best.score ? r : best).key :
            step === 1 ? rows.reduce((sum,r) => sum+r.weight, 0).toFixed(3) : total.toFixed(3)}</b>
        </div>
      </div>
      <button type="button" className={s.next} onClick={() => setStep((step+1)%3)}>
        {["Calculate weights", "Apply values", "Back to scores"][step]} <ArrowRight size={16} aria-hidden="true" />
      </button>
    </>
  );
}

export function Spans() {
  const [question, setQuestion] = useState(0);
  const { prompt, start, end } = questions[question];
  const span = answer(question);
  return <>
    <Choices label="Question about the passage" options={questions.map(q => q.label)} selected={question} choose={setQuestion} />
    <div aria-live="polite" aria-atomic="true">
      <p className={s.prompt}>{prompt}</p>
      <p className={s.passage}>The flies were <mark data-selected={span.from === 1 && span.to === 2}>30 days</mark> old. We collected <mark data-selected={span.from === 3 && span.to === 3}>50</mark> samples.</p>
      <table className={s.spans}>
        <thead><tr><th scope="col">Token</th><th scope="col">Start</th><th scope="col">End</th></tr></thead>
        <tbody>{tokens.map((token,i) => (
          <tr key={token}>
            <th scope="row">{token}</th>
            {[start[i], end[i]].map((value, column) => (
              <td key={column} data-peak={(column ? span.to : span.from) === i}>
                <span className={s.track} aria-hidden="true"><i style={{width: value+"%"}} /></span>
                {value}%
              </td>
            ))}
          </tr>
        ))}</tbody>
      </table>
      <div className={s.result}><span>{span.from === 0 ? "Both point to [CLS]" : "Answer span"}</span><b>{span.text}</b></div>
    </div>
  </>;
}
