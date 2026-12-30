import Link from "next/link";
import { Download } from "lucide-react";
import { type CVBullet, cvEducation, cvExperience, cvLinkGroups, cvProfile, cvProjects, cvResearch, cvSenID, cvSkills } from "@/data/cv";
import { clocksmithDescription, clocksmithRelease, personalInfo } from "@/data/portfolio";
import { pageMetadata } from "@/lib/pageMetadata";

export const metadata = pageMetadata(
  "/cv/",
  "CV · Nikolai Tennant | AI Engineer",
  "Read Nikolai Tennant’s CV or download the AI engineering, research engineering or academic PDF. His work includes multi-agent orchestration at AlphaX and research on ageing at Brown University.",
  "Nikolai Tennant’s CV",
);

function Bullets({ items }: { items: CVBullet[] }) {
  return (
    <ul>
      {items.map(item => typeof item === "string" ? <li key={item}>{item}</li> : (
        <li key={item.text}>
          {item.text}
          <ul className="cv-stages">
            {item.stages.map(stage => (
              <li key={stage.name}><strong>{stage.name}</strong> {stage.description}</li>
            ))}
          </ul>
        </li>
      ))}
    </ul>
  );
}

function CVEntry({ entry }: { entry: (typeof cvProjects)[number] }) {
  return (
    <div className="cv-entry" data-pip-view={entry.id}>
      <p className="cv-date">{entry.credit}</p>
      <div>
        <h3>{entry.title} · {entry.description}</h3>
        <Bullets items={entry.bullets} />
        <a href={entry.href} className="cv-evidence">{entry.linkLabel}</a>
      </div>
    </div>
  );
}

export default function CVPage() {
  return (
    <article data-pip-view="cv" className="web-cv mx-auto max-w-5xl px-5 sm:px-8">
      <header>
        <div>
          <p className="work-credit">Curriculum vitae</p>
          <h1>{personalInfo.name}</h1>
          <p className="cv-role">{personalInfo.title} · {personalInfo.location}</p>
        </div>
        <div className="cv-download" role="group" aria-label="Download a CV">
          <a className="hero-primary" href="/resume.pdf" download="Nikolai-Tennant-AI-Engineer.pdf">
            <Download size={16} aria-hidden="true" /> AI Engineer CV · 1 page (PDF)
          </a>
          <p>Two-page PDFs</p>
          <div>
            <a href="/research-engineer.pdf" download="Nikolai-Tennant-Research-Engineer.pdf">Research Engineer</a>
            <a href="/academic-cv.pdf" download="Nikolai-Tennant-Academic-CV.pdf">Academic CV</a>
          </div>
        </div>
      </header>
      <p className="cv-profile">{cvProfile}</p>
      <div className="cv-links">
        <a href={`mailto:${personalInfo.email}`}>{personalInfo.email}</a>
        {cvLinkGroups.map(group => (
          <ul key={group.label} aria-label={group.label}>
            {group.links.map(({ label, href }) => (
              <li key={href}><a href={href} rel="me">{label}</a></li>
            ))}
          </ul>
        ))}
      </div>

      <section aria-labelledby="cv-experience">
        <h2 id="cv-experience">Professional experience</h2>
        {cvExperience.map(role => (
          <div className="cv-entry cv-job" key={role.id} data-pip-view={role.id}>
            <div>
              <h3>{role.title}</h3>
              <p>{role.company}</p>
              <p className="cv-date">{role.period}</p>
            </div>
            <div>
              <p>{role.lead}</p>
              <Bullets items={role.bullets} />
              {role.product && <a className="cv-evidence" href={role.product.href}>{role.product.name}</a>}
            </div>
          </div>
        ))}
      </section>

      <section aria-labelledby="cv-skills" data-pip-view="skills">
        <h2 id="cv-skills">Technical skills</h2>
        <dl>{cvSkills.map(group => (
          <div className="cv-entry" key={group.label}><dt>{group.label}</dt><dd>{group.items.join(", ")}</dd></div>
        ))}</dl>
      </section>

      <section aria-labelledby="cv-projects">
        <h2 id="cv-projects">Selected projects</h2>
        {cvProjects.map(project => (
          <CVEntry key={project.id} entry={project} />
        ))}
      </section>

      <section aria-labelledby="cv-research">
        <h2 id="cv-research">Publications &amp; Research</h2>
        <div className="cv-entry" data-pip-view="current-research">
          <p className="cv-date">2026 – Present</p>
          <div>
            <h3>Independent research · Computational biology of ageing</h3>
            <p>I’m investigating whether more accurate ageing clocks identify genes whose age-related changes recur in independent samples. I compare neural networks with simpler models and examine how preprocessing affects the genes they rank highest.</p>
            <p className="mt-2">In exploratory work with time-lapse microscopy, I’m asking whether a cell’s appearance helps predict whether it will divide again.</p>
            <Link className="cv-evidence" href="/research/#current-research">Research questions and interactive example</Link>
          </div>
        </div>
        <div className="cv-entry" data-pip-view="timeflies">
          <p className="cv-date">{cvResearch.dates}</p>
          <div>
            <h3>{cvResearch.role} · {cvResearch.lab}</h3>
            <p>{cvResearch.affiliation}</p>
            <p className="cv-citation"><strong>Co-first author with Ananya Pavuluri.</strong><br />{cvResearch.authors} <a href={cvResearch.doi}>{cvResearch.title}</a>. {cvResearch.reference}</p>
            <Bullets items={cvResearch.bullets} />
            <div className="flex flex-wrap gap-x-5">
              <a className="cv-evidence" href={cvResearch.repository}>TimeFlies source code</a>
              <Link className="cv-evidence" href="/research/#timeflies">Published study and figures</Link>
            </div>
          </div>
        </div>
        <div className="cv-entry" data-pip-view="clocksmith">
          <p className="cv-date">{clocksmithRelease.date}</p>
          <div>
            <h3>Clocksmith · Research software</h3>
            <p>{clocksmithDescription}</p>
            <p className="mt-2">The toolkit supports 11 model families. I included six training examples across four species and seven Jupyter notebooks. I set up automated tests on Linux, macOS and Windows.</p>
            <div className="flex flex-wrap gap-x-5">
              <a className="cv-evidence" href={clocksmithRelease.pypi}>Install from PyPI</a>
              <a className="cv-evidence" href={clocksmithRelease.repository}>GitHub</a>
              <a className="cv-evidence" href={clocksmithRelease.manual}>Manual</a>
              <Link className="cv-evidence" href="/research/#clocksmith">Try the example</Link>
            </div>
          </div>
        </div>
        <CVEntry entry={cvSenID} />
      </section>

      <section aria-labelledby="cv-education" data-pip-view="education">
        <h2 id="cv-education">Education and fellowship</h2>
        {cvEducation.map(entry => (
          <div className="cv-entry" key={entry.title}>
            <p className="cv-date">{entry.date}</p>
            <div>
              <h3>{entry.title} · Brown University</h3>
              <p>{entry.detail}</p>
              {entry.coursework && <p>Selected coursework · {entry.coursework.join(", ")}</p>}
            </div>
          </div>
        ))}
      </section>
    </article>
  );
}
