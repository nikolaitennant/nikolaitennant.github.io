import { ArrowUpRight } from "lucide-react";
import { skills } from "@/data/portfolio";

const examples: Record<string, { href: string; label: string }> = {
  "Agentic AI": { href: "#naturealpha", label: "At AlphaX" },
  "Model development": { href: "/research/#model-heading", label: "The TimeFlies model" },
  "Data & infrastructure": { href: "#dunnhumby", label: "At dunnhumby" },
  "Languages": { href: "/projects/#rag-scholar", label: "My iOS app" },
};

export default function Skills() {
  return (
    <section data-pip-view="skills" id="skills" aria-labelledby="skills-heading" className="career-skills mx-auto max-w-6xl px-5 sm:px-8">
      <h2 id="skills-heading">Technical toolkit</h2>
      <dl>
        {Object.entries(skills).map(([category, items]) => {
          const example = examples[category];
          return <div key={category}>
            <dt>{category}</dt>
            <dd>
              <p>{items.join(" · ")}</p>
              {example && <a href={example.href}>{example.label} <ArrowUpRight size={13} aria-hidden="true" /></a>}
            </dd>
          </div>;
        })}
      </dl>
    </section>
  );
}
