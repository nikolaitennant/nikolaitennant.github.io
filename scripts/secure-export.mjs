import { createHash } from "node:crypto";
import { readdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";

const root = new URL("../out/", import.meta.url);
const files = await readdir(root, { withFileTypes: true, recursive: true });
for (const file of files.filter(entry => entry.isFile() && entry.name.endsWith(".html"))) {
  const path = join(file.parentPath, file.name);
  let html = await readFile(path, "utf8");
  // Hash the final HTML bytes after Next has serialised this particular route.
  const hashes = new Set();
  for (const [, attrs, script] of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)) {
    if (!/\bsrc\s*=/i.test(attrs) && script) hashes.add("'sha256-" + createHash("sha256").update(script).digest("base64") + "'");
  }
  const policy = [
    "default-src 'self'", "base-uri 'none'", "object-src 'none'", "form-action 'self'", "frame-src 'none'",
    "script-src 'self' 'wasm-unsafe-eval' " + [...hashes].join(" "), "script-src-attr 'none'", "worker-src 'self' blob:",
    "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com", "font-src 'self' data: https://fonts.gstatic.com",
    "img-src 'self' data: blob:", "connect-src 'self' data: blob: https://ghost-ai-proxy.nikolaitennant.workers.dev",
  ].join("; ");
  html = html.replace(/<meta http-equiv="Content-Security-Policy"[^>]*>/ig, "");
  if (!html.includes("<head>")) throw new Error("Missing HTML head in " + path);
  await writeFile(path, html.replace("<head>", '<head><meta http-equiv="Content-Security-Policy" content="' + policy + '">'));
}
