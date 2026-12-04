import { education } from "@/data/portfolio";

export default function Education({ level }: { level: "bachelors" | "masters" }) {
  const masters = level === "masters";
  const degree = education[masters ? 0 : 1];
  return (
    <>
      <div className="timeline-entry-head">
        <div><p className="timeline-place">Brown University</p><h2>{masters ? "MSc in Data Science" : "BA in History"}</h2></div>
        <a href="https://www.brown.edu/" className="timeline-brown brown-wordmark" aria-label="Brown University">
          <svg className="brown-logo-light" viewBox="0 0 580 287" aria-hidden="true"><use href="/brown-university.svg#logo" /></svg>
          <svg className="brown-logo-dark" viewBox="0 0 576 288" aria-hidden="true"><use href="/brown-university.svg#logo_white" /></svg>
        </a>
      </div>
      <p className="timeline-degree">{degree.academicRecord} · Awarded {degree.awarded}</p>
      <p>{masters
        ? "I stayed at Brown to study statistical learning, machine learning and data engineering. I also worked on machine learning for the Earth and environment."
        : "I studied the history of law, colonial America and Stalinism in Providence. Alongside history, I became a Data Science Fellow and led a team in Brown’s Data Science Club."}</p>
      {masters && <p className="degree-research"><a className="work-link" href="/research/">My research at Brown ↗</a></p>}
      <details><summary>Selected coursework</summary><p>{degree.coursework.join(" · ")}</p></details>
    </>
  );
}
