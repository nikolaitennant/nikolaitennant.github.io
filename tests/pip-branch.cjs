const { test } = require("node:test");
const assert = require("node:assert/strict");
const { attachBranch, homeBranch, findBranch, photoEdgeVisible } = require("../src/components/ghost/branchPlacement.ts");
const { nextArrival } = require("../src/components/ghost/flightChoices.ts");

test("Every set of four arrivals includes all approaches without consecutive repeats", () => {
  let previous;
  for (let i = 0; i < 12; i++) {
    const routes = Array.from({ length: 4 }, () => nextArrival());
    assert.notEqual(routes[0], previous);
    assert.deepEqual([...routes].sort(), ["bank", "edge", "far-left", "sweep"]);
    previous = routes.at(-1);
  }
});

test("The homepage and corner birds cannot claim a second branch", () => {
  global.document = { querySelector: () => ({}) };
  assert.equal(homeBranch({}, {}), null);
  assert.equal(findBranch(55, false), null);
});

test("Pip's feet and the thick end of the branch match the requested positions on either side", () => {
  const properties = {};
  const host = {
    style: { setProperty: (key, value) => properties[key] = parseFloat(value) },
    getBoundingClientRect: () => ({ left: 540, top: 300 }),
  };
  for (const [root, right] of [[0, true], [390, false], [200, true], [800, false]]) {
    const left = attachBranch(host, root, 180, 100, right);
    const twig = properties["--twig-x"] + 540;
    const width = properties["--twig-width"];
    assert.equal(properties["--twig-direction"], right ? -1 : 1);
    assert.equal(twig + (right ? 0 : width), root);
    assert(Math.abs(left + (right ? 94 : 66) / 1.6 - (twig + width * (right ? .74 : .26))) < .01);
    assert(Math.abs(properties["--twig-y"] + 300 + width * .11 - (180 + 105 / 1.6)) < .01);
  }
});

test("The homepage bird avoids navigation arrows and skips a blocked edge", () => {
  const arrow = { left: 1381, right: 1425, top: 403, bottom: 447, width: 44, height: 44 };
  global.document = { documentElement: { clientWidth: 1440 }, querySelector: () => null, querySelectorAll: () => [{ getBoundingClientRect: () => arrow }] };
  global.innerHeight = 850;
  const field = { left: 774, right: 1264, top: 250, bottom: 466, height: 216 };
  const bird = { offsetWidth: 168, offsetHeight: 139 };
  const anchor = homeBranch(field, bird);
  assert.equal(anchor.edge, 1440);
  assert(anchor.top + bird.offsetWidth < arrow.top);
  arrow.top = 100;
  assert.equal(homeBranch(field, bird), null);
});

test("A photograph must have a visible side and space to land", () => {
  const rect = { left: 300, right: 600, top: 100, bottom: 440, width: 300, height: 340 };
  const photo = { getBoundingClientRect: () => rect, naturalWidth: 600 };
  global.innerHeight = 800;
  global.document = {
    documentElement: { clientWidth: 900 },
    querySelector: () => null,
    elementFromPoint: () => photo,
    querySelectorAll: query => query.includes("img") ? [photo] : [],
  };
  assert.equal(findBranch(55, true).root, 600);
  assert.equal(findBranch(55, false).root, 300);
  photo.checkVisibility = () => false;
  assert.equal(photoEdgeVisible(photo, 600, 200, true), false);
  assert.equal(findBranch(55, true).root, 0);
  photo.checkVisibility = () => true;
  document.elementFromPoint = () => null;
  assert.equal(photoEdgeVisible(photo, 300, 200, false), false);
  assert.equal(findBranch(55, true).root, 0);
  assert.equal(findBranch(55, false).root, 900);
  Object.assign(rect, { left: 0, right: 900, width: 900, bottom: 800 });
  assert.equal(findBranch(55, true), null);
});
