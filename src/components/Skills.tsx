import { ArrowRight } from "lucide-react";
import { skillExamples, skills } from "@/data/portfolio";

export default function Skills() {
  const { Languages, ...methods } = skills;
  return (
    <section data-pip-view="skills" id="skills" aria-labelledby="skills-heading" className="career-skills mx-auto max-w-6xl px-5 sm:px-8">
      <header className="skills-intro">
        <h2 id="skills-heading">Technical toolkit</h2>
        <p>I build AI systems, train and evaluate models, and engineer the data pipelines and software that put them to work.</p>
      </header>
      <div className="skill-examples">
        {skillExamples.map(({ area, detail, work }) => <section key={area} aria-label={area}>
          <h3>{area}</h3>
          <p>{detail}</p>
          <ul>{work.map(item => <li key={item.place}>
            <a href={item.href}>{item.place} <ArrowRight size={13} aria-hidden="true" /></a>
            <span>{item.text}</span>
          </li>)}</ul>
        </section>)}
      </div>
      <div className="skills-reference">
        <dl className="skill-languages"><dt>Languages</dt><dd>{Languages.join(" · ")}</dd></dl>
        <details className="skills-inventory">
          <summary>Methods and tools</summary>
          <dl>{Object.entries(methods).map(([area, items]) => <div key={area}>
            <dt>{area}</dt><dd>{items.join(" · ")}</dd>
          </div>)}</dl>
        </details>
      </div>
    </section>
  );
}
