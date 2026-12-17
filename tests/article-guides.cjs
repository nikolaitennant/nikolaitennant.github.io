const { test } = require("node:test");
const assert = require("node:assert/strict");
const { existsSync } = require("node:fs");
const { guides } = require("../src/app/blog/guides.ts");
const { posts } = require("../src/data/blog.ts");

test("each Pip guide belongs to one article with narration and a distinct summary", () => {
  const takeaways = new Set();
  for (const [slug, guide] of Object.entries(guides)) {
    const post = posts.find(p => p.slug === slug);
    assert.ok(post, slug);
    assert.ok(existsSync("public/blog/audio/" + slug + ".mp3"), slug);
    assert.ok(guide.takeaway && guide.summary && guide.steps.length, slug);
    assert.notEqual(guide.takeaway, post.title);
    assert.notEqual(guide.summary, post.description);
    assert.ok(!takeaways.has(guide.takeaway), slug);
    takeaways.add(guide.takeaway);
    for (const [question, explanation, link] of guide.steps) {
      assert.ok(question && explanation);
      if (link) {
        assert.ok(link[0].trim());
        assert.match(link[1], /^(?:#[a-z0-9-]+$|\/(?!\/)|https:\/\/)/);
      }
    }
  }
});
