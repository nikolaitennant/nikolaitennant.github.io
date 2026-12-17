import { posts } from "../data/blog";
import { guides } from "../app/blog/guides";

export function articleForPage(page: string) {
  const path = page.split("#")[0];
  return posts.find(post => path === post.path || path + "/" === post.path);
}

const words = (text: string) => new Set(text.toLowerCase().match(/[a-z]{3,}|\d+(?:[.,]\d+)*/g) ?? []);

// Keep the central claim and retrieve whole passages within the Worker input budget.
export function articleFacts(post: typeof posts[number], question: string) {
  const guide = guides[post.slug];
  const terms = words(question);
  const passages = [post.caption, post.intro, post.body, ...(guide?.steps ?? []).map(([q, a]) => q + " " + a)]
    .join("\n\n").replace(/\[([^\]]+)\]\(https?:\/\/[^)]+\)/g, "$1")
    .split(/\n\n+/).filter(p => p && !p.startsWith("##"))
    .map((text, index) => {
      let score = 0;
      for (const term of words(text)) if (terms.has(term)) score += /^\d/.test(term) ? 5 : 1;
      return { text, index, score };
    });
  const facts = [guide ? guide.takeaway + " " + guide.summary : post.description];
  let remaining = 3600 - facts[0].length;
  const selected = [];
  for (const passage of passages.sort((a, b) => b.score - a.score)) {
    if (passage.text.length > remaining) continue;
    selected.push(passage);
    remaining -= passage.text.length + 1;
  }
  for (const { text } of selected.sort((a, b) => a.index - b.index)) facts.push(text);
  return facts.join("\n");
}
