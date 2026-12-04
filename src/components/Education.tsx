import { education } from "@/data/portfolio";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

export default function Education({ level }: { level: "bachelors" | "masters" }) {
  const masters = level === "masters";
  const degree = education[masters ? 0 : 1];
  return (
    <>
      <a href="https://www.brown.edu/" className="timeline-brown brown-wordmark" aria-label="Brown University">
          <svg className="brown-logo-light" viewBox="0 0 580 287" aria-hidden="true"><use href="/brown-university.svg#logo" /></svg>
          <svg className="brown-logo-dark" viewBox="0 0 576 288" aria-hidden="true"><use href="/brown-university.svg#logo_white" /></svg>
      </a>
      <p className="timeline-degree">{degree.academicRecord} · Awarded {degree.awarded}</p>
      <p>{masters
        ? "I stayed at Brown for statistical learning and data engineering. For our final statistical learning project, my teammates and I modelled nightly Airbnb prices in Los Angeles and studied which listings our predictions missed."
        : "My history coursework covered law, colonial America and Stalinism. Alongside it, I became a Data Science Fellow, led a team in Brown’s Data Science Club and worked on machine learning for the Earth and environment."}</p>
      {masters && <Link className="degree-project" href="/projects/#airbnb" data-pip-view="airbnb-results">
        <Image src="/projects/airbnb/regression.webp" width={988} height={557} sizes="92px" alt="Two plots comparing predicted and observed prices" />
        <span>Our Los Angeles pricing study <ArrowRight size={14} aria-hidden="true" /></span>
      </Link>}
      <details><summary>Selected coursework</summary><p>{degree.coursework.join(" · ")}</p></details>
    </>
  );
}
