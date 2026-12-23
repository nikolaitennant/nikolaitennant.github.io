const test = require("node:test");
const assert = require("node:assert/strict");
const store = require("../src/data/windowsStore.json");

test("Windows buttons can only switch to the corresponding Microsoft Store product", () => {
  const products = { quota: "9PFDG672F020", livingLandscapes: "9MTPG0GLTL12" };
  assert.deepEqual(Object.keys(store).sort(), Object.keys(products).sort());
  for (const [app, id] of Object.entries(products)) {
    if (store[app] === "") continue; // The existing file download remains active until the listing is public.
    assert.equal(store[app], "https://apps.microsoft.com/detail/" + id, app);
  }
});
