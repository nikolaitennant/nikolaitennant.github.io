const test = require("node:test");
const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const { join } = require("node:path");
const { verify } = require("node:crypto");
const { release } = require("../src/data/landscapesRelease.json");

test("the three daylight studies and sample Settings views have local WebP renders", () => {
  const base = join(__dirname, "../public/projects/living-landscapes");
  const check = path => {
    const bytes = readFileSync(join(base, path));
    assert.equal(bytes.toString("ascii", 8, 12), "WEBP", path);
    assert.equal(bytes.readUInt32LE(4) + 8, bytes.length, path);
  };
  for (const time of ["0330", "0400", "0430", "0500", "0600", "1200", "1930", "2030", "2100", "2130", "2200", "2300"]) {
    check(`preview/tahoe/${time}.webp`);
    check(`preview/skye/${time}.webp`);
  }
  for (const time of ["0330", "0400", "0430", "0500", "0900", "1200", "1500", "2105", "2115", "2130", "2200", "2300"]) {
    check(`dunes/${time}.webp`);
  }
  for (const scene of ["tahoe", "dunes"]) check(`preview/${scene}-alphax.webp`);
  for (const style of ["glass", "light", "dark"]) check(`preview/settings-${style}.webp`);
});

test("each day has a poster, thumbnail and complete 60 and 120 fps films", () => {
  const week = join(__dirname, "../public/projects/living-landscapes/week");
  for (const id of ["tuscany", "iceland", "forest", "skye", "acadia", "tahoe", "namib"]) {
    for (const name of [id + ".jpg", id + "-small.jpg"]) {
      assert.equal(readFileSync(join(week, name)).readUInt16BE(), 0xffd8, name);
    }
    for (const fps of [60, 120]) {
      const name = id + (fps === 120 ? "-120" : "") + ".mp4";
      const clip = readFileSync(join(week, name));
      assert.equal(clip.toString("ascii", 4, 8), "ftyp", name);
      assert(clip.indexOf("moov") > 0 && clip.indexOf("moov") < clip.indexOf("mdat"), name);
      // Single silent H.264 track, version 0 media header and sample sizes.
      const mdhd = clip.indexOf("mdhd"), stsz = clip.indexOf("stsz");
      assert(mdhd > 0 && stsz > 0 && clip[mdhd + 4] === 0, name);
      // Use decode time. The media header can include a frame of composition offset.
      const stts = clip.indexOf("stts");
      assert(stts > 0 && clip.readUInt32BE(stts + 8) === 1, name);
      const seconds = clip.readUInt32BE(stts + 12) * clip.readUInt32BE(stts + 16) / clip.readUInt32BE(mdhd + 16);
      assert.equal(seconds, ["skye", "tahoe"].includes(id) ? 24 : 20, name);
      assert.equal(clip.readUInt32BE(stsz + 12), seconds * fps, name);
    }
  }
});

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
  if (release.windows) {
    assert.equal(release.windows.file, "LivingLandscapesSetup.exe");
    assert(Number.isSafeInteger(release.windows.bytes) && release.windows.bytes > 0);
    assert.match(release.windows.sha256, /^[a-f0-9]{64}$/);
    // 7.7.1's Windows installer was added separately. Build 88 introduced the shared feed.
    if (release.build >= 88) {
      const entries = content.match(/<item>[\s\S]*?<\/item>/g) || [];
      assert.equal(entries.length, 2);
      for (const [asset, windows] of [[release, false], [release.windows, true]]) {
        const item = entries.find(entry => entry.includes('url="' + root + "v" + release.version + "/" + asset.file + '"'));
        assert(item, asset.file);
        assert.equal(item.includes('sparkle:os="windows"'), windows);
        assert(item.includes("<sparkle:version>" + release.build + "</sparkle:version>"));
        assert(item.includes("<sparkle:shortVersionString>" + release.version + "</sparkle:shortVersionString>"));
        assert(item.includes('length="' + asset.bytes + '"'));
        assert.match(item, /sparkle:edSignature="[A-Za-z0-9+/]{86}=="/);
      }
    }
  }
});
