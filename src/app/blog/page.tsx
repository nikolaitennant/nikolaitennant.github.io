import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, Rss } from "lucide-react";
import { blogDescription, feedPath, posts } from "@/data/blog";
import { ragScholar } from "@/data/portfolio";
import { projectReports } from "@/data/reports";
import { pageMetadata } from "@/lib/pageMetadata";
import styles from "./blog.module.css";

const writing = pageMetadata("/blog/", "Writing | Nikolai Tennant", blogDescription, "Writing by Nikolai Tennant");

export const metadata = {
  ...writing,
  alternates: { ...writing.alternates, types: { "application/rss+xml": feedPath } },
};

const articles = posts.filter(post => !post.note);
const notes = posts.filter(post => post.note);

function report(slug: string, topic: string, year: number) {
  const entry = projectReports.find(item => item.slug === slug);
  if (!entry) throw new Error("Missing report " + slug);
  return { href: entry.href, title: entry.title, topic, year };
}

const reports = [
  { href: ragScholar.evaluation, title: "Checking RAG Scholar’s answers", topic: "Retrieval evaluation", year: 2026 },
  report("senid", "SenID · Computer vision", 2023),
  report("airbnb", "Airbnb · Statistical modelling", 2023),
  report("premier-league", "Football forecasting", 2022),
];

export default function Writing() {
  return (
    <div className="mx-auto max-w-6xl px-5 pb-20 sm:px-8">
      <header className="research-mast">
        <div className={styles.mast}>
          <h1>Writing</h1>
          <a className="work-link" href={feedPath}><Rss size={15} aria-hidden="true" /> RSS feed</a>
        </div>
        <p className="page-intro">{blogDescription}</p>
        <nav aria-label="Writing contents" className={"page-contents " + styles.contents}>
          <a href="#articles"><strong>Articles <ArrowDown size={13} aria-hidden="true" /></strong></a>
          <a href="#notes"><strong>Notes <ArrowDown size={13} aria-hidden="true" /></strong></a>
          <a href="#reports"><strong>Reports &amp; studies <ArrowDown size={13} aria-hidden="true" /></strong></a>
        </nav>
      </header>
      <section id="articles" aria-labelledby="articles-heading" className={styles.section}>
        <h2 id="articles-heading">Articles</h2>
        <ul>
          {articles.map(({ path, project, slug, date, dateLabel, minutes, title, description, image }) => (
            <li key={slug} data-pip-view={slug}>
              <Link href={path} className={styles.preview} aria-labelledby={slug}>
                {image && <Image src={image.url} alt="" width={image.width} height={image.height} />}
                <div>
                  <p className={styles.details}>
                    <strong>{project}</strong><time dateTime={date}>{dateLabel}</time><span>{minutes} min read</span>
                  </p>
                  <h3 id={slug}>{title}</h3>
                  <p className={styles.summary}>{description}</p>
                  <span className="work-link">Read article <ArrowRight size={16} aria-hidden="true" /></span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <section id="notes" aria-labelledby="notes-heading" className={styles.section}>
        <h2 id="notes-heading">Notes</h2>
        <ul>
          {notes.map(({ path, slug, date, dateLabel, title, description }) => (
            <li key={slug} data-pip-view={slug}>
              <Link href={path} className={styles.note} aria-labelledby={slug}>
                <time dateTime={date}>{dateLabel}</time>
                <div>
                  <h3 id={slug}>{title}</h3>
                  <p>{description}</p>
                </div>
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <section id="reports" aria-labelledby="reports-heading" className={styles.section}>
        <h2 id="reports-heading">Reports &amp; studies</h2>
        <ul>
          {reports.map(({ href, title, topic, year }) => (
            <li key={href}>
              <Link href={href} className={styles.report}>
                <time>{year}</time>
                <h3>{title}</h3>
                <span>{topic}</span>
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
        <Link href="/research/#timeflies" className={styles.paper + " work-link"}>
          TimeFlies paper and code <ArrowRight size={15} aria-hidden="true" />
        </Link>
      </section>
    </div>
  );
}
