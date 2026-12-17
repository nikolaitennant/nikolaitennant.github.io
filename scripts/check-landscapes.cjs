// Optional UI check after npm run build. Provide Playwright, Chromium and WebKit locally.
// Serve just the export on loopback. External requests and app downloads stay blocked.
const assert = require("node:assert/strict");
const { createServer } = require("node:http");
const { resolve } = require("node:path");
const send = require("next/dist/compiled/send");
const pw = require("playwright");
const { release } = require("../src/data/landscapesRelease.json");

const server = createServer((req, res) => {
  const path = new URL(req.url, "http://localhost").pathname;
  send(req, path, { root: resolve(__dirname, "../out") }).on("error", () => {
    res.writeHead(404).end();
  }).pipe(res);
});

async function check(name, origin) {
  const browser = await pw[name].launch({ headless: true, executablePath: name === "webkit" ? process.env.WEBKIT_PATH : process.env.CHROMIUM_PATH });
  try {
    for (const width of [320, 360, 390, 820, 880, 1380]) {
      const js = width !== 360;
      const page = await browser.newPage({ viewport: { width, height: 910 }, reducedMotion: "reduce", javaScriptEnabled: js });
      const failures = [], videos = [];
      page.setDefaultTimeout(7000);
      page.on("pageerror", err => failures.push(String(err)));
      page.on("request", req => { if (req.url().endsWith(".mp4")) videos.push(req.url()); });
      await page.route("**/*", r => r.request().url().startsWith(origin) ? r.continue() : r.abort());
      await page.goto(origin + "/projects/living-landscapes/");
      const root = page.locator('article[data-pip-view="living-landscapes"]');
      const size = () => page.evaluate(() => Math.max(0, document.documentElement.scrollWidth - document.documentElement.clientWidth));
      assert.equal(await size(), 0, name + " overflow at " + width);
      if (release) {
        const links = await root.locator('a[download], a[href$=".zip"]').evaluateAll(nodes => nodes.map(n => n.href));
        assert.equal(links.length, 2);
        assert.equal(await page.locator('meta[property="og:title"]').getAttribute("content"), "Living Landscapes " + release.version + " · Download for Mac");
        assert.doesNotMatch(await root.innerText(), /private pilot|7\.0 preview|still in testing/i);
        assert(links.every(link => link.endsWith("/v" + release.version + "/" + release.file)));
      }
      const clips = ["tuscany", "iceland", "forest", "skye", "acadia", "tahoe", "namib"];
      assert.equal(await root.locator('#motion a[href$=".mp4"]').count(), js ? 1 : clips.length);
      const moonlight = root.locator('#moonlight a[href$="/acadia-moon.mp4"]');
      assert.equal(await moonlight.count(), 1);
      assert.match(await root.locator("#preview").textContent(), /Save changes.*schedule resumes tomorrow/s);
      assert.match(await root.locator("#preview").textContent(), /falling snow.*Patagonian Peaks.*Snow on slopes/s);
      assert.equal(videos.length, 0);
      const example = root.locator("#sync");
      const includePhoto = example.getByRole("checkbox", { name: "Include photo" });
      const includeLogo = example.getByRole("checkbox", { name: "Include logo" });
      assert.equal(await includePhoto.isVisible(), js);
      if (js) {
        assert.equal(await includePhoto.isChecked(), true);
        assert.equal(await includeLogo.isChecked(), false);
        await includeLogo.check();
        await page.waitForFunction(() => document.querySelector('img[src$="/tahoe-alphax.webp"]')?.naturalWidth === 1280);
        await includePhoto.uncheck();
        await example.getByAltText("Evening light on the Namib dunes").waitFor();
        assert.match(await example.locator("figcaption").innerText(), /keeps its dunes with the AlphaX logo/);
        await page.waitForFunction(() => document.querySelector('img[src$="/dunes-alphax.webp"]')?.naturalWidth === 1280);
        await includePhoto.check();
        await includeLogo.uncheck();
        await example.getByAltText("Lake Tahoe in evening light").waitFor();
        assert.equal(await size(), 0);
      }
      if (js) {
        const slider = root.locator('input[type="range"]');
        await root.getByRole("button", { name: "Play the day" }).waitFor();
        const speed = root.locator(".day-slider-controls select");
        assert.equal(await speed.inputValue(), "1");
        await speed.selectOption("0.5");
        assert.equal(await slider.inputValue(), "3");
        await slider.press("ArrowRight");
        await page.waitForFunction(() => document.querySelector(".day-slider-controls output").textContent.includes("06:00"));
        await slider.press("End");
        assert.equal(await slider.inputValue(), "11");
        await slider.press("Home");
        assert.equal(await slider.inputValue(), "0");
        await slider.press("ArrowRight");
        await slider.press("ArrowRight");
        await slider.press("ArrowRight");
        for (const [label, folder] of [["Namib dunes", "dunes"], ["Isle of Skye", "preview/skye"], ["Lake Tahoe", "preview/tahoe"]]) {
          const tab = root.getByRole("button", { name: label, exact: true });
          await tab.click();
          assert.equal(await tab.getAttribute("aria-pressed"), "true");
          await page.waitForFunction(folder => {
            const frames = [...document.querySelectorAll("article .day-slider-stage img")];
            return frames.length === 12 && frames.every(img => img.src.includes("/" + folder + "/") && img.naturalWidth > 0);
          }, folder);
          assert.equal(await size(), 0);
          if (folder !== "preview/tahoe") {
            await slider.press("End");
            assert.match(await slider.getAttribute("aria-valuetext"), /23:00/);
          }
        }
      }
      await root.locator("#technical summary").press("Enter");
      await root.locator("#technical[open]").waitFor();
      await root.locator("#technical").scrollIntoViewIfNeeded();
      await page.waitForFunction(() => [...document.querySelectorAll("#technical img")].every(img => img.naturalWidth > 0));
      assert.equal(await size(), 0);
      assert.equal(videos.length, 0);
      if (process.env.REVIEW_DIR && (width === 1380 || width === 390)) {
        await page.evaluate(() => window.scrollTo(0, 0));
        await page.screenshot({ path: resolve(process.env.REVIEW_DIR, name + "-" + width + ".png"), fullPage: true });
      }
      if (js) {
        const days = root.getByRole("group", { name: "Choose a day" }).getByRole("button");
        assert.equal(await days.count(), clips.length);
        const movieSpeed = root.locator("#motion select");
        assert.equal(await movieSpeed.inputValue(), "0.5");
        await movieSpeed.selectOption("1.5");
        await root.getByRole("button", { name: "Previous day" }).click();
        await root.locator('a[href$="namib.mp4"]').waitFor();
        await root.getByRole("button", { name: "Next day" }).click();
        await root.locator('a[href$="tuscany.mp4"]').waitFor();
        assert.equal(videos.length, 0, "Switching days should not fetch a movie");
        for (const [i, id] of clips.entries()) {
          await days.nth(i).click();
          const file = id + ".mp4";
          const play = root.locator('a[href$="' + file + '"]');
          await play.waitFor();
          assert.equal(await days.nth(i).getAttribute("aria-pressed"), "true");
          assert.equal(await root.locator("video").count(), 0);
          await page.waitForFunction(id => document.querySelector('a[href$="/' + id + '.mp4"] img')?.naturalWidth === 1280, id);
          assert.equal(await size(), 0);
          assert.match(await root.locator("#scenes [aria-live]").innerText(), /\d+ seconds/i);
          if (width === 1380 || (width === 390 && i === 0)) {
            await play.press("Enter");
            await page.waitForFunction(file => {
              const v = document.querySelector("#motion video");
              return v && (v.src.endsWith(file) || v.src.endsWith(file.replace(".mp4", "-120.mp4"))) && v.videoWidth === 1280 && v.currentTime > 0;
            }, file);
            assert.equal(await root.locator("video").count(), 1);
            assert.equal(await root.locator("video").evaluate(v => v.playbackRate), 1.5);
          }
        }
        await root.getByRole("button", { name: "Play the day" }).click();
        await page.waitForFunction(() => !document.querySelector("#motion video") && Number(document.querySelector('.day-slider-controls input').value) > 3);
        if (width === 390 || width === 1380) {
          await moonlight.press("Enter");
          await page.waitForFunction(() => {
            const v = document.querySelector("#moonlight video");
            return v && v.videoWidth === 1280 && v.currentTime > 0;
          });
          assert.equal(await size(), 0);
        }
      }
      const privacy = root.getByRole("link", { name: "privacy policy" });
      assert.equal(await privacy.getAttribute("href"), "/projects/living-landscapes/privacy/");
      // Let local Next prefetches settle before navigating away. WebKit otherwise
      // reports aborted requests from the previous document as access failures.
      // Chromium can keep a cancelled media range open after the player unmounts.
      if (name === "webkit") await page.waitForLoadState("networkidle");
      if (js && width === 390) {
        const before = videos.length;
        await page.goto(origin + "/projects/living-landscapes/?day=thursday#motion");
        await root.locator('a[href$="/skye.mp4"]').waitFor();
        assert.match(await root.locator("#scenes [aria-live]").innerText(), /Thursday.*Isle of Skye/is);
        await root.getByRole("button", { name: "Next day" }).click();
        await root.locator('a[href$="/acadia.mp4"]').waitFor();
        assert.equal(new URL(page.url()).searchParams.get("day"), "friday");
        assert.equal(videos.length, before, "A day link should load only the poster");
        await page.waitForLoadState("networkidle");
      }
      await page.goto(origin + "/projects/living-landscapes/privacy/");
      await page.getByRole("heading", { name: "Privacy policy", exact: true }).waitFor();
      assert.equal(await size(), 0, name + " privacy overflow at " + width);
      assert.equal(await page.locator('a[href="https://myaccount.google.com/connections"]').count(), 1);
      assert.match(await page.locator("article").innerText(), /Sign-in is optional/i);
      await page.waitForLoadState("networkidle");
      const beforePreview = videos.length;
      await page.goto(origin + "/projects/#living-landscapes");
      const project = page.locator("#living-landscapes");
      await project.scrollIntoViewIfNeeded();
      if (js) {
        const choose = name => project.getByRole("button", { name, exact: true }).click();
        const clock = project.getByRole("slider", { name: "Time of day" });
        await project.locator("canvas").waitFor({ state: "visible" });
        assert.equal(videos.length, beforePreview, "Reduced motion should load only the still");
        const multiplier = project.getByRole("combobox", { name: "Playback speed" });
        await multiplier.selectOption("0.5");
        await clock.press("End");
        assert.equal(await clock.getAttribute("aria-valuetext"), "23:59");
        if (width === 1380 || width === 390) {
          await choose("Play video");
          await page.waitForFunction(() => document.querySelector("#living-landscapes video").currentTime > 0.25);
          assert.equal(await project.locator("video").evaluate(v => v.playbackRate), 0.5);
          await multiplier.selectOption("2");
          await page.waitForFunction(() => document.querySelector("#living-landscapes video").playbackRate === 2);
          assert.equal(await clock.inputValue(), "1439", "Film playback must leave a fixed clock alone");
          await choose("Pause video");
          await choose("Redwood River");
          await project.locator("canvas").waitFor({ state: "visible" });
          await choose("Play video");
          await page.waitForFunction(() => document.querySelector("#living-landscapes video").currentTime > 0.25);
        }
        await choose("Animated photo");
        await project.locator("canvas").waitFor({ state: "visible" });
        assert.equal(await clock.inputValue(), "1439");
        await multiplier.selectOption("0.25");
        await choose("Play the day");
        await page.waitForFunction(() => {
          const t = Number(document.querySelector("#living-landscapes input").value);
          return t > 1 && t < 1439;
        });
        await choose("Pause the day");
        await choose("Pyrenees");
        assert.equal(await multiplier.inputValue(), "0.25");
        await page.waitForFunction(() => {
          const images = [...document.querySelectorAll("#living-landscapes .day-slider-stage img")];
          return images.length === 12 && images.every(img => img.src.includes("/week/forest/") && img.naturalWidth === 960);
        });
      } else {
        assert(await project.locator(".landscape-poster").isVisible());
      }
      assert.equal(await size(), 0, name + " project index overflow at " + width);
      if (process.env.REVIEW_DIR && (width === 1380 || width === 390)) {
        await project.screenshot({ path: resolve(process.env.REVIEW_DIR, name + "-projects-" + width + ".png") });
      }
      assert.deepEqual(failures, []);
      console.log(name, width, js ? "interactive" : "static", "OK");
      await page.close();
    }
  } finally {
    await browser.close();
  }
}

server.listen(0, "127.0.0.1", async () => {
  try {
    for (const name of process.argv.length > 2 ? process.argv.slice(2) : ["chromium","webkit"]) await check(name, "http://127.0.0.1:" + server.address().port);
  } catch (error) {
    console.error(error);
    process.exitCode = 1;
  } finally { server.close(); }
});
