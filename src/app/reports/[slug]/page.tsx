import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowDownToLine, ArrowLeft, ArrowUpRight } from "lucide-react";
import CityReportMaps from "@/components/CityReportMaps";
import { projectReports } from "@/data/reports";
import { pageMetadata, senidImage } from "@/lib/pageMetadata";
import "./report.css";

export const dynamicParams = false;
export const generateStaticParams = () => projectReports.map(({ slug }) => ({ slug }));
type Props = { params: Promise<{ slug: string }> };

async function getReport({ params }: Props) {
  const { slug } = await params;
  return projectReports.find(report => report.slug === slug) ?? notFound();
}

export async function generateMetadata(props: Props) {
  const report = await getReport(props);
  const figure = report.sections.find(section => section.figure)?.figure;
  const image = report.view === "senid" ? senidImage : figure && { url: figure.src, width: figure.width, height: figure.height, type: figure.src.endsWith(".png") ? "image/png" : "image/webp", alt: figure.alt };
  return pageMetadata(report.href, report.title + " | Nikolai Tennant", report.intro, report.title, image);
}

export default async function ReportPage(props: Props) {
  const report = await getReport(props);
  // Native fragment navigation reveals the report inside the closed Previous work disclosure.
  const BackLink = report.view === "city-study" ? "a" : Link;
  return (
    <article className="project-report" data-pip-view={"report-" + report.slug}>
      <BackLink className="report-back" href={report.back}><ArrowLeft size={16} aria-hidden="true" /> {report.backLabel}</BackLink>
      <header>
        <p className="work-credit">{report.subject}</p>
        <h1>{report.title}</h1>
        <p className="report-deck">{report.intro}</p>
        <p className="report-byline">{report.authors}</p>
      </header>
      <div className="report-layout">
        <aside>
          <nav aria-label="Report sections">
            {report.sections.map(({ title }, index) => <a key={title} href={"#section-" + (index + 1)}>{title}</a>)}
          </nav>
          <div className="report-originals">
            <a href={report.pdf}><ArrowDownToLine size={15} aria-hidden="true" />{report.pdfLabel}</a>
            <a href={report.code}>Source code <ArrowUpRight size={14} aria-hidden="true" /></a>
          </div>
        </aside>
        <div className="report-reading">
          {report.sections.map(({ title, paragraphs, table, figure }, index) => (
            <section id={"section-" + (index + 1)} key={title}>
              <h2>{title}</h2>
              {paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
              {report.view === "city-study" && index === 0 && <CityReportMaps />}
              {figure && <figure className="report-figure">
                <a href={figure.src} aria-label={"Open full-size figure. " + figure.alt}><Image src={figure.src} width={figure.width} height={figure.height} sizes="(max-width: 767px) 92vw, 45rem" alt={figure.alt} /></a>
                <figcaption>{figure.caption}</figcaption>
              </figure>}
              {table && <table className="report-table">
                <caption>{table.caption}</caption>
                <thead><tr>{table.headings.map(heading => <th scope="col" key={heading}>{heading}</th>)}</tr></thead>
                <tbody>{table.rows.map(([label, ...values]) => <tr key={label}><th scope="row">{label}</th>{values.map((value, i) => <td key={i}>{value}</td>)}</tr>)}</tbody>
              </table>}
            </section>
          ))}
          <BackLink className="report-back" href={report.back}><ArrowLeft size={16} aria-hidden="true" /> Back to {report.backLabel}</BackLink>
        </div>
      </div>
    </article>
  );
}
