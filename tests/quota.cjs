const assert = require("node:assert/strict");
const test = require("node:test");
const { readFileSync } = require("node:fs");
const { createHash } = require("node:crypto");
const path = require("node:path");
const release = require("../src/data/quotaRelease.json");

test("Both direct Quota downloads match the checked release files", () => {
  assert.match(release.version, /^\d+\.\d+\.\d+$/);
  for (const platform of ["mac", "windows"]) {
    const asset = release[platform];
    assert.equal(asset.file, platform === "mac" ? "Quota-Mac.zip" : "Quota-Windows.zip");
    const zip = readFileSync(path.join(__dirname,"../public/downloads/quota",release.version,asset.file));
    assert.equal(zip.length, asset.bytes);
    assert.equal(zip.readUInt32LE(0), 0x04034b50);
    assert.equal(createHash("sha256").update(zip).digest("hex"), asset.sha256);
  }
});

test("Quota has distinct native previews in all four views", () => {
  for (const view of ["compact","standard","expanded","detail"]) {
    const images = new Set();
    for (const style of ["dark","light","glass","glass-light","solid"]) {
      const card = readFileSync(path.join(__dirname, "../public/projects/quota/widget/" + style + "-" + view + ".png"));
      assert.equal(card.readUInt32BE(0), 0x89504e47);
      assert.equal(card[25], 6, "native RGBA screenshot");
      images.add(createHash("sha256").update(card).digest("hex"));
    }
    assert.equal(images.size, 5);
  }
});
