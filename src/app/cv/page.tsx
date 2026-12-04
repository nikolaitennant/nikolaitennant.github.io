import { pageMetadata } from "@/lib/pageMetadata";
import Link from "next/link";
import { Download } from "lucide-react";
import { education, experience, personalInfo, publication, skills } from "@/data/portfolio";

export const metadata = pageMetadata(
  "/cv/",
  "CV · Nikolai Tennant | AI Engineer",
  "Nikolai Tennant’s AI engineering experience, research publication and education, with a downloadable one-page CV.",
  "Nikolai Tennant’s CV",
);

export default function CVPage() {
  return (
    <article data-pip-view="cv" className="web-cv mx-auto max-w-5xl px-5 sm:px-8">
      <header>
        <div><p className="work-credit">Curriculum vitae</p><h1>Nikolai Tennant</h1><p className="cv-role">AI Engineer · London, UK</p></div>
        <a className="hero-primary cv-download" href="/resume.pdf" download="Nikolai-Tennant-CV.pdf"><Download size={16} aria-hidden="true" /> Download CV (PDF)</a>
      </header>
      <p className="cv-links"><a href={`mailto:${personalInfo.email}`}>{personalInfo.email}</a><a href={personalInfo.linkedin}>LinkedIn</a><a href={personalInfo.github}>GitHub</a></p>
      <section><h2>Experience</h2>
        {experience.map(role => <div className="cv-entry" key={role.id} data-pip-view={role.id}>
          <p className="cv-date">{role.period}</p>
          <div><h3>{role.title} · {role.company}</h3><p>{role.description}</p>
            <ul>{role.highlights.slice(0, 2).map(item => <li key={item.label}>{item.text}</li>)}</ul>
          </div>
        </div>)}
      </section>
      <section data-pip-view="timeflies"><h2>Publication</h2><div className="cv-entry"><p className="cv-date">2026</p><div><h3>{publication.title}</h3><p>Co-first author with Ananya Pavuluri. <i>Scientific Reports</i>, volume 16, article 17434.</p><Link href="/research/">Read the research and manuscript</Link></div></div></section>
      <section data-pip-view="education"><h2>Education</h2>{education.map((degree, i) => <div key={degree.degree} className="cv-entry"><p className="cv-date">{degree.period}</p><div><h3>{degree.degree}</h3><p>{degree.school} · Awarded {degree.awarded}</p>{i === 0 && <p>{degree.academicRecord}</p>}</div></div>)}</section>
      <section><h2>Selected projects</h2><p>I built <Link href="/projects/#rag-scholar">RAG Scholar</Link> for students to reduce AI hallucinations. Its Python service retrieves evidence from uploaded documents, and the SwiftUI app lets the reader check the passage behind a claim. <Link href="/research/#senid">SenID</Link> is our unpublished study of cellular senescence using microscopy and computer vision.</p></section>
      <section data-pip-view="skills"><h2>Technical skills</h2><dl>{Object.entries(skills).map(([area, tools]) => <div className="cv-entry" key={area}><dt>{area}</dt><dd>{tools.join(" · ")}</dd></div>)}</dl></section>
    </article>
  );
}
