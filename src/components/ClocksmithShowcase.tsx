"use client";

import { Fragment, useEffect, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, ChevronRight } from "lucide-react";
import { clocks, modelCount, modelGroups, species, type Clock } from "@/data/clocksmith";
import { clocksmithPurpose, clocksmithRelease as release } from "@/data/portfolio";
import ResearchSplit from "./ResearchSplit";
import styles from "./ClocksmithShowcase.module.css";

const clockId = (clock: Clock) => "clocksmith-" + clock.name.toLowerCase();
const guide = release.manual + "guide/";

function Source({ href, children }: { href: string; children: string }) {
  return <a className={styles.source} href={href}>{children} <ArrowUpRight size={15} aria-hidden="true" /></a>;
}

function ClockProfile({ clock }: { clock: Clock }) {
  return (
    <article className={styles.profile} aria-label={clock.name}>
      <div>
        <div className={styles.identity}>
          <strong>{clock.name}</strong>
          <i>{species[clock.species].scientific}</i>
        </div>
        <h4>{clock.question}</h4>
        <p>{clock.explanation}</p>
      </div>
      <dl className={styles.facts}>
        <div><dt>Data</dt><dd>{clock.tissue} · <Source href={clock.source}>{clock.dataset}</Source></dd></div>
        <div><dt>Predicts</dt><dd>{clock.target}</dd></div>
        <div><dt>Model</dt><dd>{clock.model}</dd></div>
        <div><dt>Held out</dt><dd>{clock.heldOut}</dd></div>
        <div><dt>Code</dt><dd><Source href={release.repository + "/blob/main/examples/" + clock.script}>Training script</Source></dd></div>
      </dl>
    </article>
  );
}

function Collection() {
  const [selected, select] = useState<Clock>(clocks[0]);
  const designs = clocks.filter(clock => clock.species === selected.species);

  useEffect(() => {
    function readClock() {
      const target = clocks.find(clock => clockId(clock) === location.hash.slice(1));
      if (target) select(target);
      if (!target && location.hash !== "#clocksmith") return;
      // Font loading can change the height of the paper above a direct link.
      const fragment = location.hash;
      void document.fonts.ready.then(() => requestAnimationFrame(() => {
        if (location.hash === fragment) {
          document.getElementById(fragment.slice(1))?.scrollIntoView({ block: "start", behavior: "instant" });
        }
      }));
    }
    readClock();
    window.addEventListener("hashchange", readClock);
    window.addEventListener("popstate", readClock);
    return () => {
      window.removeEventListener("hashchange", readClock);
      window.removeEventListener("popstate", readClock);
    };
  }, []);

  function choose(clock: Clock) {
    select(clock);
    // Keep the other choices within reach when someone switches clocks.
    window.history.replaceState(null, "", "#" + clockId(clock));
    requestAnimationFrame(() => {
      const question = document.querySelector("#clock-profile h4");
      if (question && question.getBoundingClientRect().bottom > window.innerHeight - 40) {
        question.scrollIntoView({ block: "nearest", behavior: "instant" });
      }
    });
  }

  return (
    <div className={styles.collection}>
      {clocks.map(clock => <span className={styles.anchor} id={clockId(clock)} key={clock.name} />)}
      <div className={styles.row}>
        <h3>{clocks.length} clock designs <span>·</span> {Object.keys(species).length}&nbsp;species <span>·</span> {modelCount}&nbsp;model&nbsp;types</h3>
        <Source href={guide + "collection.html"}>Study design guide</Source>
      </div>
      <p className={styles.note}><span className={styles.prompt}>Choose a species to explore the clocks I’ve built. </span>Each design includes code and a test plan. You train the model on the source data.</p>
      <div className={styles.animals} role="group" aria-label="Choose a species" data-no-swipe="">
        {Object.entries(species).map(([id, animal]) => {
          const options = clocks.filter(clock => clock.species === id);
          const current = selected.species === id;
          return (
            <button key={id} type="button" onClick={() => choose(current ? selected : options[0])}
              aria-pressed={current} aria-controls="clock-profile">
              <Image src={"/research/clocksmith/" + id + ".svg"} alt="" width={220} height={122} unoptimized />
              <strong>{animal.name}</strong>
              <span>{options.length > 1 ? options.length + " designs" : options[0].name}</span>
            </button>
          );
        })}
      </div>
      {designs.length > 1 && (
        <div className={styles.variants} role="group" aria-label="Choose a fruit fly clock" data-no-swipe="">
          {designs.map(clock => (
            <button type="button" key={clock.name} onClick={() => choose(clock)}
              aria-pressed={clock === selected} aria-controls="clock-profile">{clock.name}</button>
          ))}
        </div>
      )}
      <div id="clock-profile" aria-live="polite" aria-atomic="true">
        <ClockProfile clock={selected} />
      </div>
      <noscript>{clocks.slice(1).map(clock => <ClockProfile key={clock.name} clock={clock} />)}</noscript>
    </div>
  );
}

const stages = [
  {
    id: "data", title: "Check the data", description: "Could the sequencing run give away the age?",
    body: <>
      <h4>Is age tangled up with the experiment?</h4>
      <p>Imagine that all the young flies were sequenced on Monday and all the old flies on Tuesday. A clock could learn to recognise the day of the experiment.</p>
      <p>Clocksmith checks the RNA counts and flags possible links between age, batch and sequencing depth. A separate baseline tests how well total counts and the number of genes detected can predict age on their own.</p>
      <Source href={guide + "checks.html"}>Data checks</Source>
    </>,
  },
  {
    id: "models", title: "Train a clock", description: "Predict an age group or estimate age as a number.",
    body: <>
      <h4>{modelCount} ways to model age</h4>
      <p>Compare models on the same training and test samples. For instance, can a simple linear model match the neural network we used for TimeFlies?</p>
      <dl>{modelGroups.map(group => <div key={group.label}><dt>{group.label}</dt><dd>{group.models.join(", ")}</dd></div>)}</dl>
      <Source href={guide + "models.html"}>Model guide</Source>
    </>,
  },
  {
    id: "split", title: "What did we hold out?", description: "Switch between holding out individual nuclei and an entire sample.",
    body: <ResearchSplit />,
  },
  {
    id: "genes", title: "Interpret predictions", description: "Which genes keep appearing when you train again?",
    body: <>
      <h4>Do the same genes matter each time?</h4>
      <p>Clocksmith uses SHAP values to estimate how much each gene contributes to a prediction. Train the clock several times and compare the gene rankings across runs.</p>
      <p>A gene that helps predict age is a lead for an experiment. Establishing a role in ageing takes further evidence, as in <a href="#clamp-result">our work on CLAMP</a>.</p>
      <Source href={guide + "evaluation.html"}>Gene rankings and stability</Source>
    </>,
  },
  {
    id: "transfer", title: "Try another study", description: "Does the clock still work on independently collected data?",
    body: <>
      <h4>Take a trained clock to a new dataset</h4>
      <p>Clocksmith checks which required genes are present in the new dataset. If you supply a list of important genes, it flags any that are missing. For compatible data, it reuses the fitted model and preprocessing.</p>
      <p>Compare predictions with known ages in the controls. For each sample, check how often the clock gets the age group right or how far its age estimate is off.</p>
      <Source href={guide + "studies.html"}>Testing on another study</Source>
    </>,
  },
];

function Walkthrough() {
  const [active, setActive] = useState("split");
  useEffect(() => {
    function revealSplit() {
      if (location.hash !== "#split-example") return;
      setActive("split");
      requestAnimationFrame(() => document.getElementById("split-example")?.scrollIntoView({ block: "start", behavior: "instant" }));
    }
    revealSplit();
    window.addEventListener("hashchange", revealSplit);
    return () => window.removeEventListener("hashchange", revealSplit);
  }, []);
  return (
    <div className={styles.walkthrough}>
      <div className={styles.row}>
        <h3>How Clocksmith works</h3>
        <Source href={release.manual + "notebooks.html"}>Jupyter notebooks</Source>
      </div>
      <div className={styles.steps} data-no-swipe="">
        {stages.map(({ id, title, description, body }, i) => {
          const open = active === id;
          const panel = "clock-panel-" + id;
          return (
            <Fragment key={id}>
              <button type="button" className={styles.step} id={"clock-step-" + id}
                aria-expanded={open} aria-disabled={open} aria-controls={panel}
                onClick={event => {
                  if (open) return;
                  const button = event.currentTarget;
                  setActive(id);
                  // On a phone, the previous panel may have collapsed above the button.
                  if (window.matchMedia("(max-width: 879px)").matches) {
                    requestAnimationFrame(() => button.scrollIntoView({ block: "start", behavior: "instant" }));
                  }
                }}>
                <span aria-hidden="true">0{i + 1}</span>
                <span><strong>{title}</strong><small>{description}</small></span>
                <ChevronRight size={18} aria-hidden="true" />
              </button>
              <div id={panel} role="region" aria-labelledby={"clock-step-" + id} hidden={!open}
                className={styles.panel + (id === "split" ? "" : " " + styles.textPanel)}>{body}</div>
            </Fragment>
          );
        })}
      </div>
    </div>
  );
}

export default function ClocksmithShowcase() {
  return (
    <section data-pip-view="clocksmith" id="clocksmith" className="research-toolkit mx-auto max-w-6xl px-5 sm:px-8" aria-labelledby="clocksmith-heading">
      <div className={styles.inner}>
        <div className="toolkit-copy">
          <p className="work-credit">Research software</p>
          <div className={styles.row}>
            <h2 id="clocksmith-heading">Clocksmith</h2>
            <div className="toolkit-links">
              <Source href={release.pypi}>Install from PyPI</Source>
              <Source href={release.manual}>Manual</Source>
              <Source href={release.repository}>GitHub</Source>
            </div>
          </div>
          <p className="work-description">Packaging our TimeFlies research code gave me the idea for Clocksmith. I released it as {clocksmithPurpose}.</p>
          <p className="work-description">I wanted to be able to change the model while keeping the test animals the same. With Clocksmith, researchers can compare a neural network with a simpler model, vary how they process RNA counts and see which genes keep appearing across runs.</p>
        </div>
        <Collection />
        <Walkthrough />
      </div>
    </section>
  );
}
