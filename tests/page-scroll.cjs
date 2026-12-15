const { test } = require("node:test");
const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const { join } = require("node:path");

// The site uses smooth scrolling. Without this attribute Next scrolls smoothly on a page change too,
// and the new page lands just under the header instead of at the top (seen on About me, 8 Dec 2026).
test("a page change jumps to the top instead of scrolling smoothly", () => {
  const layout = readFileSync(join(__dirname, "../src/app/layout.tsx"), "utf8");
  const css = readFileSync(join(__dirname, "../src/app/globals.css"), "utf8");
  assert.match(css, /html\s*\{\s*scroll-behavior:\s*smooth;/);
  assert.match(layout, /<html[^>]*data-scroll-behavior="smooth"/);
});

// Safari can drop the entire launcher once the flight ends if the sticky box has zero height.
test("Pip has room to land without adding space above the footer", () => {
  const css = readFileSync(join(__dirname, "../src/app/globals.css"), "utf8");
  const dock = css.match(/\.companion-position\s*\{([^}]+)\}/)?.[1] ?? "";
  assert.match(dock, /height:\s*100dvh;/);
  assert.match(dock, /margin-top:\s*-100dvh;/);
});
