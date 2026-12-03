import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { education } from "@/data/portfolio";

export default function Education() {
  return (
    <section data-pip-view="education" id="education" className="brown-education" aria-labelledby="education-heading">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <h2 id="education-heading">Education</h2>
        <div className="brown-layout">
          <div className="brown-identity">
            <a href="https://www.brown.edu/" aria-label="Brown University" className="brown-wordmark">
              <svg className="brown-logo-light" viewBox="0 0 580 287" aria-hidden="true"><use href="/brown-university.svg#logo" /></svg>
              <svg className="brown-logo-dark" viewBox="0 0 576 288" aria-hidden="true"><use href="/brown-university.svg#logo_white" /></svg>
            </a>
            <p>Providence, Rhode Island<br />2018–2023</p>
          </div>
          <div className="brown-degrees">
            {education.map((degree, index) => (
              <section key={degree.degree} data-pip-view={index === 0 ? "brown-masters" : "brown-history"}>
                <p className="brown-period">{degree.period.replace(" - ", " – ")}</p>
                <h3>{degree.degree}</h3>
                <p>GPA {degree.gpa}</p>
                <details><summary>Selected coursework</summary><p>{degree.coursework.join(" · ")}</p></details>
              </section>
            ))}
            <p className="brown-note">At Brown I led a team in the Data Science Club, worked on machine learning for the Earth and environment, and joined the Singh Lab to study ageing.</p>
            <Link className="work-link" href="/research/">Research from Brown <ArrowRight size={15} aria-hidden="true" /></Link>
          </div>
        </div>
      </div>
    </section>
  );
}
