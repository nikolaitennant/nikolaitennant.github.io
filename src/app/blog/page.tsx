import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Rss } from "lucide-react";
import { blogDescription, feedPath, posts } from "@/data/blog";
import { pageMetadata } from "@/lib/pageMetadata";
import styles from "./blog.module.css";

const blog = pageMetadata("/blog/", "Blog | Nikolai Tennant", blogDescription, "Nikolai Tennant’s blog");

export const metadata = {
  ...blog,
  alternates: { ...blog.alternates, types: { "application/rss+xml": feedPath } },
};

export default function Blog() {
  return (
    <section className="research-mast mx-auto max-w-6xl px-5 pb-20 sm:px-8" aria-labelledby="blog-heading">
      <header className={styles.mast}>
        <h1 id="blog-heading">Blog</h1>
        <a className="work-link" href={feedPath}><Rss size={15} aria-hidden="true" /> RSS feed</a>
      </header>
      <p className="page-intro">{blogDescription}</p>
      <ul className={styles.posts}>
        {posts.map(({ path, project, slug, date, dateLabel, minutes, title, description, image }) => (
          <li key={slug} data-pip-view={slug}>
            <Link href={path} className={styles.preview} aria-labelledby={slug}>
              <Image src={image.url} alt="" width={image.width} height={image.height} />
              <div>
                <p className={styles.details}>
                  <strong>{project}</strong><time dateTime={date}>{dateLabel}</time><span>{minutes} min read</span>
                </p>
                <h2 id={slug}>{title}</h2>
                <p className={styles.summary}>{description}</p>
                <span className="work-link">Read post <ArrowRight size={16} aria-hidden="true" /></span>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
