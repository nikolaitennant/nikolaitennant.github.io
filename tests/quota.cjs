const assert = require("node:assert/strict");
const test = require("node:test");
const { readFileSync } = require("node:fs");
const { createHash, verify } = require("node:crypto");
const path = require("node:path");
const release = require("../src/data/quotaRelease.json");

const downloads = path.join(__dirname, "../public/downloads/quota");
const key = { format: "der", type: "spki", key: Buffer.concat([
  Buffer.from("302a300506032b6570032100", "hex"),
  Buffer.from("531+pnl6P/fFeHH6Ew7hEb+Ic3nmY4up1lIscbvNHPs=", "base64"),
]) };

test("Quota's signed feed and both downloads match the release shown on the site", () => {
  assert.match(release.version, /^\d+\.\d+\.\d+$/);
  assert(Number.isSafeInteger(release.build) && release.build > 1);
  const feed = readFileSync(path.join(downloads, "appcast.xml"));
  const offset = feed.indexOf("<!-- sparkle-signatures:");
  assert(offset > 0);
  const footer = feed.subarray(offset).toString("utf8");
  const fields = footer.match(/^<!-- sparkle-signatures:\s+edSignature: (\S+)\s+length: (\d+)\s+-->\s*$/);
  assert(fields);
  assert.equal(Number(fields[2]), offset);
  const body = feed.subarray(0, offset);
  assert(verify(null, body, key, Buffer.from(fields[1],"base64")), "Invalid Quota feed signature");
  const items = body.toString("utf8").match(/<item>[\s\S]*?<\/item>/g) || [];
  assert.equal(items.length, 2);
  for (const platform of ["mac", "windows"]) {
    const asset = release[platform];
    assert.equal(asset.file, platform === "mac" ? "Quota-Mac.zip" : "QuotaSetup.exe");
    const file = readFileSync(path.join(downloads, release.version, asset.file));
    assert.equal(file.length, asset.bytes);
    if (platform === "mac") assert.equal(file.readUInt32LE(0), 0x04034b50);
    else assert.equal(file.subarray(0,2).toString("ascii"), "MZ");
    assert.equal(createHash("sha256").update(file).digest("hex"), asset.sha256);
    const url = "https://nikolaitennant.com/downloads/quota/" + release.version + "/" + asset.file;
    const item = items.find(text => text.includes('url="' + url + '"'));
    assert(item, "Missing enclosure for " + platform);
    assert.equal(item.includes('sparkle:os="windows"'), platform === "windows");
    assert(item.includes('length="' + asset.bytes + '"'));
    assert(item.includes("<sparkle:version>" + release.build + "</sparkle:version>"));
    assert(item.includes("<sparkle:shortVersionString>" + release.version + "</sparkle:shortVersionString>"));
    const signature = item.match(/sparkle:edSignature="([^"]+)"/)[1];
    assert(verify(null, file, key, Buffer.from(signature, "base64")), asset.file);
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
