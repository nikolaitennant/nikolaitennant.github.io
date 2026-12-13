import { ArrowRight } from "lucide-react";
import { programmingLanguages, skillAreas } from "@/data/portfolio";

export default function Skills() {
  return (
    <section data-pip-view="skills" id="skills" aria-labelledby="skills-heading" className="career-skills mx-auto max-w-6xl px-5 sm:px-8">
      <header className="skills-intro">
        <h2 id="skills-heading">Technical toolkit</h2>
        <dl className="skill-languages"><dt>Languages</dt><dd>{programmingLanguages.join(" · ")}</dd></dl>
      </header>
      <div className="skill-examples">
        {skillAreas.map(({ area, tools, work }) => <section key={area} aria-label={area}>
          <header>
            <h3>{area}</h3>
            <ul className="skill-tools" aria-label="Tools and methods">
              {tools.map(tool => <li key={tool}>{tool}</li>)}
            </ul>
          </header>
          <ul className="skill-work">{work.map(item => <li key={item.place}>
            <a href={item.href}>{item.place} <ArrowRight size={14} aria-hidden="true" /></a>
            <span>{item.text}</span>
          </li>)}</ul>
        </section>)}
      </div>
    </section>
  );
}
