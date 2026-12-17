import { blogDescription, feedPath, posts } from "@/data/blog";
import { siteOrigin } from "@/lib/pageMetadata";

export const dynamic = "force-static";

function xml(value: string) {
  return value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}

export function GET() {
  const items = posts.map(post => {
    const url = xml(new URL(post.path, siteOrigin).href);
    return `<item>
      <title>${xml(post.title)}</title>
      <link>${url}</link>
      <guid>${url}</guid>
      <pubDate>${new Date(post.date).toUTCString()}</pubDate>
      <description>${xml(post.description)}</description>
    </item>`;
  });
  const feed = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Writing by Nikolai Tennant</title>
    <link>${new URL("/blog/", siteOrigin)}</link>
    <atom:link href="${new URL(feedPath, siteOrigin)}" rel="self" type="application/rss+xml"/>
    <description>${xml(blogDescription)}</description>
    <language>en-GB</language>
    ${items.join("\n    ")}
  </channel>
</rss>`;
  return new Response(feed, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
