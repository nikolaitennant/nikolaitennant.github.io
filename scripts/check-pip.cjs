// Run after npm run build with Playwright, Chromium and WebKit available.
const assert = require("node:assert/strict");
const { createServer } = require("node:http");
const { resolve } = require("node:path");
const send = require("next/dist/compiled/send");
const pw = require("playwright");

const server = createServer((req, res) => {
  const path = new URL(req.url, "http://localhost").pathname;
  send(req, path, { root: resolve(__dirname, "../out") }).on("error", () => res.writeHead(404).end()).pipe(res);
});

async function check(browser, origin, width, hasTouch = false, reducedMotion = "no-preference") {
  const page = await browser.newPage({ viewport: { width, height: 850 }, hasTouch, reducedMotion });
  page.setDefaultTimeout(7000);
  const failures = [];
  page.on("pageerror", error => failures.push(error.message));
  await page.route("**/*", route => route.request().url().startsWith(origin) ? route.continue() : route.abort());
  await page.goto(origin + "/");
  const bird = page.locator(".pip-companion .pip-perch");
  const call = page.locator(".pip-call");
  const approaches = new Set();
  assert.equal(await bird.count(), 0, "Do not duplicate the large homepage bird");
  await page.evaluate(() => scrollTo({ top: document.querySelector("#hero").offsetHeight + 150, behavior: "instant" }));
  for (const path of ["/", "/about/", "/research/", "/projects/"]) {
    if (path !== "/") {
      await page.locator('nav a[href="' + path + '"]').first().click();
      await page.waitForURL(origin + path);
    }
    await bird.waitFor();
    if (!hasTouch && reducedMotion !== "reduce") {
      await page.waitForFunction(() => {
        const pip = document.querySelector('.pip-perch[data-motion="arrival"]');
        return pip && pip.getBoundingClientRect().top < pip.parentElement.getBoundingClientRect().top - 15;
      });
      const approach = await bird.getAttribute("data-approach");
      approaches.add(approach);
      if (approach === "bank" || approach === "far-left") {
        const { x, right } = await bird.evaluate(el => ({
          x: el.getAnimations()[0].effect.getKeyframes().map(frame => new DOMMatrix(frame.transform).m41),
          right: el.parentElement.getBoundingClientRect().right,
        }));
        assert(x.every((value, i) => !i || value >= x[i - 1]), "Pip doubled back during " + approach);
        assert(Math.abs(x.at(-1)) < 1, "Pip missed the perch");
        if (approach === "far-left") assert(x[0] + right <= 0, "Start beyond the left edge");
      }
      for (const control of [".pip-call-label", ".pip-dismiss"]) {
        assert(await page.locator(control).evaluate(el => getComputedStyle(el).opacity === "0" &&
          getComputedStyle(el).visibility === "hidden"), "Controls appeared before landing on " + path);
      }
      await page.locator('.pip-perch[data-motion="arrival"]').waitFor({ state: "detached" });
    } else {
      assert.equal(await bird.getAttribute("data-motion"), null);
    }
    if (!hasTouch) {
      await page.waitForFunction(() => getComputedStyle(document.querySelector(".pip-call-label")).opacity === "1");
      assert(await call.evaluate(el => el.checkVisibility({ opacityProperty: true }) &&
        el.getBoundingClientRect().bottom <= innerHeight), "Pip must stay on screen on " + path);
      assert(await call.locator(".pip-call-label").evaluate(label => {
        const text = document.createRange();
        text.selectNodeContents(label);
        return text.getClientRects().length === 1 && label.getBoundingClientRect().right - text.getBoundingClientRect().right >= 8;
      }), "Leave room between the last letter of Ask Pip and the tail of the bubble");
      const row = await page.evaluate(() => {
        const [close, label, perch] = [".pip-dismiss", ".pip-call-label", ".pip-flight-space"]
          .map(selector => document.querySelector(selector).getBoundingClientRect());
        const centre = r => r.top + r.height / 2;
        return close.right <= label.left && label.right <= perch.left &&
          Math.abs(centre(close) - centre(perch)) < 1 && Math.abs(centre(label) - centre(perch)) < 1;
      });
      assert.equal(row, width >= 1360 || (path === "/about/" && width >= 1120),
        "Use a single row where the margin allows on " + path);
    }
  }
  if (!hasTouch && reducedMotion !== "reduce") assert.deepEqual(approaches, new Set(["sweep", "bank", "edge", "far-left"]));
  await page.evaluate(() => scrollTo({ top: document.documentElement.scrollHeight, behavior: "instant" }));
  await page.waitForFunction(() => getComputedStyle(document.querySelector(".pip-companion")).opacity === "1");
  await call.click();
  const panel = page.locator(".pip-chat-panel");
  assert.equal(await panel.evaluate(el => getComputedStyle(el).animationName), reducedMotion === "reduce" ? "none" : "pip-open");
  await panel.locator("input").press("Escape");
  await call.waitFor();
  assert.equal(await bird.getAttribute("data-motion"), null, "Closing chat must not replay the flight");
  assert(await call.evaluate(el => document.activeElement === el));
  await page.locator(".pip-dismiss").click();
  await call.waitFor({ state: "detached" });
  // Old bookmarks should reach the same guide without a second, corner bird.
  const guidePath = reducedMotion === "reduce" ? "/projects/ghost/#ghost-guide" : "/guide/";
  await page.goto(origin + guidePath);
  if (guidePath.includes("#")) await page.locator("#pip #ghost-guide:target").waitFor({ state: "attached" });
  const guide = page.getByRole("button", { name: "Call Pip over" });
  await page.waitForFunction(() => document.querySelector(".pip-flight-body")?.style.getPropertyValue("--pip-idle-cycle"));
  assert.equal(await bird.count(), 0, "The guide must show only one Pip");
  if (hasTouch) await guide.tap();
  else await guide.click();
  const greeting = await guide.locator(".pip-flight-float").evaluate(el =>
    el.getAnimations().map(animation => animation.id).filter(id => id === "pip-hop" || id === "pip-flip"));
  assert.deepEqual(greeting, reducedMotion === "reduce" ? [] : ["pip-flip"], "Check the About Pip greeting");
  assert.deepEqual(failures, []);
  console.log(browser.browserType().name(), width, hasTouch ? "touch" : "mouse", reducedMotion, "OK");
  await page.close();
}

server.listen(0, "127.0.0.1", async () => {
  try {
    const origin = "http://127.0.0.1:" + server.address().port;
    for (const name of ["chromium", "webkit"]) {
      const browser = await pw[name].launch({ executablePath: process.env[name.toUpperCase() + "_PATH"] });
      try {
        await check(browser, origin, 1100);
        await check(browser, origin, 1440);
        await check(browser, origin, 1280, false, "reduce");
        await check(browser, origin, 1366, false, "reduce");
        await check(browser, origin, 390, true);
      } finally { await browser.close(); }
    }
  } catch (error) {
    console.error(error);
    process.exitCode = 1;
  } finally { server.close(); }
});
