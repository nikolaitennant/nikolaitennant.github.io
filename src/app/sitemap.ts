import type { MetadataRoute } from "next";
import { posts } from "@/data/blog";
import { premierLeague, ragScholar } from "@/data/portfolio";
import { chapters } from "@/data/navigation";
import { projectReports } from "@/data/reports";
import { siteOrigin } from "@/lib/pageMetadata";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    ...chapters.map(chapter => chapter.href), ...posts.map(post => post.path),
    "/cv/", "/guide/", "/projects/living-landscapes/", "/projects/quota/", "/projects/quota/privacy/", premierLeague.explorer, "/projects/living-landscapes/privacy/", ragScholar.evaluation,
    ...projectReports.map(report => report.href),
  ];
  return paths.map(path => ({ url: new URL(path, siteOrigin).href }));
}
