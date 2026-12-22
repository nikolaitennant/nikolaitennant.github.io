"use client";

import { useState } from "react";

// An illustration with 12 nuclei per sample. Both splits reserve 12 nuclei.
const samples = [
  { letter: "A", held: [0, 5, 10] },
  { letter: "B", held: [2, 7, 11] },
  { letter: "C", held: [1, 4, 9] },
  { letter: "D", held: [3, 8, 11] },
];
const options = ["Individual nuclei", "Whole samples"] as const;
const nuclei = [
  [32, 21], [53, 17], [73, 27], [83, 46], [79, 67], [61, 80],
  [39, 81], [21, 67], [17, 45], [40, 43], [61, 43], [50, 61],
];

export default function ResearchSplit() {
  const [unit, setUnit] = useState<typeof options[number]>("Individual nuclei");
  const whole = unit === "Whole samples";

  return (
    <figure className="research-split" id="split-example" data-pip-view="clocksmith" data-no-swipe="" aria-labelledby="split-heading">
      <div className="split-heading">
        <h4 id="split-heading">Four samples, 48 nuclei</h4>
        <span>Synthetic example</span>
      </div>
      <fieldset>
        <legend className="sr-only">Choose what to hold out for testing</legend>
        {options.map((label) => (
          <label key={label}>
            <input type="radio" name="holdout" value={label} checked={unit === label}
              onChange={() => setUnit(label)} className="sr-only" />
            <span>{label}</span>
          </label>
        ))}
      </fieldset>
      <div className="split-samples" aria-hidden="true">
        {samples.map(({ letter, held }, sample) => (
          <div key={letter}>
            <svg viewBox="0 0 100 100" focusable="false">
              <circle className="split-boundary" cx="50" cy="50" r="48" />
              <g transform={`rotate(${sample * 65} 50 50)`}>
                {nuclei.map(([x, y], i) => (
                  <circle key={i} cx={x} cy={y} r="6.2"
                    className={(whole ? letter === "D" : held.includes(i)) ? "split-test" : "split-train"} />
                ))}
              </g>
            </svg>
            <span>Sample {letter}</span>
          </div>
        ))}
      </div>
      <div className="split-key">
        <span>36 training nuclei</span>
        <span>12 test nuclei</span>
      </div>
      <figcaption aria-live="polite" aria-atomic="true">
        {whole ? <>
          <strong>Sample D is new to the model.</strong>
          All 12 test nuclei come from D. The clock has to use patterns it learnt from A, B and C to predict the age group for D.
        </> : <>
          <strong>All four samples appear in both sets.</strong>
          The clock trains on nine nuclei per sample and tests on the other three. It could recognise a sample by how it was prepared.
        </>}
        <noscript>
          <span className="block mt-2">If we hold out a whole sample instead, all 12 test nuclei come from sample D. The model trains only on A, B and C.</span>
        </noscript>
      </figcaption>
    </figure>
  );
}
