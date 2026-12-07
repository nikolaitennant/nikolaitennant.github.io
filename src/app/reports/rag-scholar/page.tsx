import { readFile } from "node:fs/promises";
import path from "node:path";
import Link from "next/link";
import { ArrowDownToLine, ArrowLeft, ArrowUpRight } from "lucide-react";
import { Marked } from "marked";
import { ragScholar } from "@/data/portfolio";
import { pageMetadata, ragScholarImage } from "@/lib/pageMetadata";
import "../[slug]/report.css";
import "./evaluation.css";

const markdownFile = "/reports/originals/rag-scholar-evaluation.md";
const revision = "6e8d303ce13e6dc6f072fc3f809dc3df3a9387ec";
const repository = "https://github.com/nikolaitennant/rag_scholar/blob/";
const description = "How I tested the answers, citations and retrieval in RAG Scholar across course readings and published papers.";

export const metadata = pageMetadata(ragScholar.evaluation, "RAG Scholar reader evaluation | Nikolai Tennant", description, "Checking RAG Scholar’s answers", ragScholarImage);

async function readReport() {
  const source = await readFile(path.join(process.cwd(), "public", markdownFile), "utf8");
  const markdown = new Marked({
    renderer: { html: () => "" },
    walkTokens(token) {
      if (token.type === "link") {
        const url = new URL(token.href, repository + revision + "/");
        token.href = url.protocol === "https:" ? url.href : "#";
      }
    },
  });
  let title = "";
  const sections: { title: string; id: string; body: string }[] = [];
  for (const token of markdown.lexer(source)) {
    if (token.type === "heading" && token.depth === 1) {
      title = token.text;
    } else if (token.type === "heading" && token.depth === 2) {
      const id = token.text.toLowerCase().replace(/[^a-z0-9 -]/g, "").trim().replace(/ +/g, "-");
      sections.push({ title: token.text, id, body: "" });
    } else if (sections.length) {
      sections[sections.length - 1].body += token.raw;
    }
  }
  return { title, sections: await Promise.all(sections.map(async section => ({ ...section, html: await markdown.parse(section.body) }))) };
}

export default async function ReaderEvaluation() {
  const { title, sections } = await readReport();
  return (
    <article className="project-report reader-eval" data-pip-view="rag-scholar">
      <Link className="report-back" href="/projects/#rag-scholar"><ArrowLeft size={16} /> RAG Scholar</Link>
      <header>
        <p className="work-credit">RAG Scholar · Reader evaluation</p>
        <h1>{title}</h1>
        <p className="report-deck">On 12 held-out questions about two MIT courses, the reader gave ten correct answers with supporting pages and declined the two the readings couldn’t answer. The tests below show how it handled missing evidence, competing sources and longer conversations.</p>
        <p className="report-byline">Nikolai Tennant · 7 December 2026</p>
      </header>
      <div className="report-layout">
        <aside>
          <details className="evaluation-contents"><summary>Report sections</summary>
            <nav aria-label="Report sections">{sections.map(s => <a key={s.id} href={"#" + s.id}>{s.title}</a>)}</nav>
          </details>
          <div className="report-originals">
            <a href={ragScholar.reader}>Open RAG Scholar <ArrowUpRight size={15} /></a>
            <a href={markdownFile} download><ArrowDownToLine size={15} /> Download Markdown</a>
            <a href={repository + "main/READER_EVALUATION.md"}>Latest on GitHub <ArrowUpRight size={14} /></a>
          </div>
        </aside>
        <div className="report-reading">
          {sections.map(section => <section key={section.id} id={section.id}>
            <h2>{section.title}</h2>
            <div className="evaluation-markdown" dangerouslySetInnerHTML={{ __html: section.html }} />
          </section>)}
          <Link className="report-back" href="/projects/#rag-scholar"><ArrowLeft size={16} /> Back to RAG Scholar</Link>
        </div>
      </div>
    </article>
  );
}
