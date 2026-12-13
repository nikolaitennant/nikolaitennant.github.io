const test = require("node:test");
const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const { join } = require("node:path");
const { verify } = require("node:crypto");
const { release } = require("../src/data/landscapesRelease.json");

// Use the same public Ed25519 key as the Mac app. Check the actual bytes, including
// line endings, before Pages can deploy a new update feed or download button.
test("the signed Living Landscapes feed agrees with the website and Pip", () => {
  const xml = readFileSync(join(__dirname, "../public/updates/living-landscapes/appcast.xml"));
  const footer = xml.indexOf("<!-- sparkle-signatures:");
  assert(footer > 0);
  const fields = xml.subarray(footer).toString("utf8");
  const signature = Buffer.from(fields.match(/edSignature: ([A-Za-z0-9+/=]+)/)[1], "base64");
  assert.equal(Number(fields.match(/length: (\d+)/)[1]), footer);
  const key = { format: "der", type: "spki", key: Buffer.concat([
    Buffer.from("302a300506032b6570032100", "hex"),
    Buffer.from("Sb2mvAgIM6bKUVUsTeVUMYpR1ZKXFyIHUfhZnYBZ3J8=", "base64"),
  ]) };
  assert(verify(null, xml.subarray(0, footer), key, signature));
  const content = xml.subarray(0, footer).toString("utf8");
  if (!release) return assert.doesNotMatch(content, /<item>/);
  const root = "https://github.com/nikolaitennant/living-landscapes-releases/releases/download/";
  assert(content.includes('url="' + root + "v" + release.version + "/" + release.file + '"'));
  assert(content.includes("<sparkle:version>" + release.build + "</sparkle:version>"));
  assert(content.includes("<sparkle:shortVersionString>" + release.version + "</sparkle:shortVersionString>"));
  assert(content.includes('length="' + release.bytes + '"'));
  assert.match(content, /sparkle:edSignature="[A-Za-z0-9+/]{86}=="/);
  assert.match(release.sha256, /^[a-f0-9]{64}$/);
});
