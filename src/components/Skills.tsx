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
        {skillAreas.map(({ area, detail, tools, work }) => <section key={area} aria-label={area}>
          <h3>{area}</h3>
          {detail && <p>{detail}</p>}
          <ul>{work.map(item => <li key={item.place}>
            <a href={item.href}>{item.place} <ArrowRight size={13} aria-hidden="true" /></a>
            <span>{item.text}</span>
          </li>)}</ul>
          <p className="skill-tools"><span className="sr-only">Tools used in this area. </span>{tools.join(" · ")}</p>
        </section>)}
      </div>
    </section>
  );
}
