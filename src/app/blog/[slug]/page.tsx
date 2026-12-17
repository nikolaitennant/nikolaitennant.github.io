import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { marked } from "marked";
import { feedPath, posts } from "@/data/blog";
import { personalInfo } from "@/data/portfolio";
import { pageMetadata, siteOrigin } from "@/lib/pageMetadata";
import BertBody from "../bert-figures/BertBody";
import ArticleTools from "../ArticleTools";
import { guides } from "../guides";
import styles from "../blog.module.css";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return posts.map(({ slug }) => ({ slug }));
}

async function getPost({ params }: Props) {
  const { slug } = await params;
  return posts.find(post => post.slug === slug) ?? notFound();
}

const authorUrl = new URL("/about/", siteOrigin).href;

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { path, title, description, project, date, image } = await getPost(props);
  const label = title.includes(project) ? title : `${project} · ${title}`;
  const meta = pageMetadata(path, `${label} | Nikolai Tennant`, description, title, image);
  return {
    ...meta,
    alternates: { ...meta.alternates, types: { "application/rss+xml": feedPath } },
    authors: [{ name: personalInfo.name, url: authorUrl }],
    openGraph: { ...meta.openGraph, type: "article", publishedTime: date, authors: [authorUrl] },
  };
}

export default async function Article(props: Props) {
  const post = await getPost(props);
  const section = posts.filter(item => item.note === post.note);
  const next = section[(section.indexOf(post) + 1) % section.length];
  const { title, path, slug, project, description, date, dateLabel, minutes, image, caption, intro, body } = post;
  const article = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: title,
    description,
    mainEntityOfPage: new URL(path, siteOrigin).href,
    datePublished: date,
    inLanguage: "en-GB",
    image: image && new URL(image.url, siteOrigin).href,
    author: { "@type": "Person", "@id": authorUrl + "#nikolai-tennant", name: personalInfo.name, url: authorUrl },
  };
  return (
    <div className={styles.reader} data-pip-view={slug}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(article).replace(/</g, "\\u003c") }} />
      <Link href={post.note ? "/blog/#notes" : "/blog/#articles"} className="work-link">
        <ArrowLeft size={16} aria-hidden="true" /> Writing · {post.note ? "Notes" : "Articles"}
      </Link>
      <article>
        <header className={styles.headline}>
          <p className="work-credit">{project}</p>
          <h1>{title}</h1>
          <p className={styles.details}>
            <Link href="/about/" rel="author">{personalInfo.name}</Link>
            <time dateTime={date}>{dateLabel}</time><span>{minutes} min read</span>
          </p>
          {guides[slug] && <ArticleTools key={slug} slug={slug} guide={guides[slug]} />}
        </header>
        <div className={styles.copy} dangerouslySetInnerHTML={{ __html: await marked.parse(intro) }} />
        {image && <figure className={styles.figure}>
          <Image src={image.url} width={image.width} height={image.height} alt={image.alt} />
          <figcaption>{slug === "bert" && <strong>01 · </strong>}{caption}</figcaption>
        </figure>}
        {body && (slug === "bert" ? <BertBody body={body} /> : (
          <div className={styles.copy} dangerouslySetInnerHTML={{ __html: await marked.parse(body) }} />
        ))}
      </article>
      {next !== post && (
        <aside className={styles.next}>
          <p className="work-credit">Read next · {next.project}</p>
          <Link href={next.path}>{next.title} <ArrowRight size={19} aria-hidden="true" /></Link>
        </aside>
      )}
    </div>
  );
}
