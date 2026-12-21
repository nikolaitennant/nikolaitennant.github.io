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
        for (const file of [release.file, release.windows?.file].filter(Boolean)) {
          assert.equal(await root.locator('a[href$="/v' + release.version + '/' + file + '"]').count(), 1);
        }
        assert.match(await root.locator("#installation").textContent(), new RegExp(release.sha256));
        if (release.windows) assert.match(await root.locator("#installation").textContent(), new RegExp(release.windows.sha256));
      }
      assert.doesNotMatch(await root.innerText(), /Claude|Codex|usage widget/i);
      assert.equal(await root.locator('#motion a[href$=".mp4"]').count(), 7);
      assert.equal(videos.length, 0, "comparison must not fetch video on load");
      assert(await root.locator('img[src$="tea-original.jpg"]').evaluate(el => el.naturalWidth === 1600));
      if (js) {
        const slider = root.getByRole("slider", { name: /Compare/ });
        assert.equal(await root.locator("#preview").getByText("Original", {exact:true}).isVisible(), true);
        assert.equal(await root.locator("#preview").getByText("My wallpaper", {exact:true}).isVisible(), true);
        await slider.press("Home");
        assert.equal(await slider.getAttribute("aria-valuetext"), "0% original, 100% my wallpaper");
        assert.equal(await slider.inputValue(), "0");
        await slider.press("End");
        assert.equal(await slider.inputValue(), "100");
        await slider.press("ArrowLeft");
        assert.equal(await slider.inputValue(), "99");
        const clock = root.getByRole("slider", { name: "Time of day" });
        await clock.press("Home");
        await page.waitForFunction(() => document.querySelector("#preview input[aria-label='Time of day']").getAttribute("aria-valuetext") === "05:00");
        assert.equal(await slider.inputValue(), "22");
        await clock.press("End");
        assert.equal(await slider.inputValue(), "78");
        await slider.press("ArrowLeft");
        assert.equal(await slider.inputValue(), "77");
        await clock.press("Home");
        await page.locator("#process img").scrollIntoViewIfNeeded();
        await page.waitForFunction(() => document.querySelector("#process img").naturalWidth === 256);
        await page.locator("#preview").scrollIntoViewIfNeeded();
        const play = async label => {
          await root.getByRole("button", { name: label }).click();
          await page.waitForFunction(() => document.querySelector("#preview video").currentTime > 0.15);
          await root.getByRole("button", { name: "Pause", exact: true }).click();
          assert(await root.locator("#preview video").evaluate(el => el.paused));
        };
        await play("Play the day");
        assert.equal(await root.locator("#preview video").evaluate(v=>v.duration), 8);
        assert.equal(await clock.getAttribute("max"), "8");
        for (const [name,file] of [["Sunset flight video over the tea gardens", "tea"], ["Kelp forest video", "kelp"], ["Acadia video", "acadia"]]) {
          const button = root.getByRole("button", { name, exact: true });
          await button.click();
          assert.equal(await button.getAttribute("aria-pressed"), "true");
          assert.equal(await root.locator("#preview video").getAttribute("src"), "/projects/living-landscapes/preview/" + file + "-pair.mp4");
          await play("Play video");
          assert.deepEqual(await root.locator("#preview video").evaluate(v => [v.videoWidth, v.videoHeight]), [1280,1440]);
        }
        assert.deepEqual(await root.locator("#preview video").evaluate(el => [el.videoWidth, el.videoHeight]), [1280, 1440]);
        const pixels = await root.locator("canvas").evaluateAll(els => els.map(el => [...el.getContext("2d").getImageData(50, 50, 1, 1).data]));
        assert.equal(pixels.length, 2);
        assert(pixels.every(rgba => rgba[3] === 255));
        assert(pixels[0][0] > pixels[1][0], "the original sky should be brighter than the relit sky");
        for (const [name, image] of [["Night","night"],["Mist","mist"],["January","winter"]]) {
          const choice = root.getByRole("button", {name, exact:true});
          await choice.click();
          assert.equal(await choice.getAttribute("aria-pressed"), "true");
          await page.waitForFunction(id => document.querySelector('img[src$="/' + id + '.jpg"]')?.naturalWidth === 800, image);
        }
        await page.goto(origin + "/projects/living-landscapes/#kelp");
        await page.waitForSelector('#preview video[src$="kelp-pair.mp4"]', { state: "attached" });
        await root.getByRole("link", { name: "Thursday in Skye" }).click();
        assert.match(await root.locator("#motion video").getAttribute("src"), /skye\.mp4$/);
        await root.getByRole("link", { name: /Install guide/ }).click();
        await page.waitForSelector("#installation[open]");
        assert.equal(await size(), 0);
        await page.goto(origin + "/projects/living-landscapes/?day=thursday#motion");
        await page.waitForSelector('#motion video[src$="skye.mp4"]');
      } else {
        assert.equal(await root.locator('a[href$="/acadia-pair.mp4"]').count(), 1);
      }
      await page.goto(origin + "/projects/quota/");
      assert.equal(await size(), 0);
      assert.match(await page.locator("article").innerText(), /In development.*Quota.*Claude Code and Codex/s);
      assert.equal(await page.locator('article a[href*="download"]').count(), 0);
      await page.goto(origin + "/projects/living-landscapes/privacy/");
      await page.getByRole("heading", { name: "Privacy policy", exact: true }).waitFor();
      assert.equal(await size(), 0, name + " privacy overflow at " + width);
      assert.equal(await page.locator('a[href="https://myaccount.google.com/connections"]').count(), 1);
      assert.match(await page.locator("article").innerText(), /Sign-in is optional/i);
      await page.waitForLoadState("networkidle");
      const beforePreview = videos.length;
      if (width === 820) await page.emulateMedia({ reducedMotion: "no-preference" });
      await page.goto(origin + "/projects/#living-landscapes");
      const order = ["rag-scholar", "living-landscapes", "quota", "premier-league", "airbnb", "earendil", "flow-studio"];
      assert.deepEqual(await page.locator("#projects > article").evaluateAll(items => items.map(item => item.id)), order);
      assert.deepEqual(await page.locator(".project-index a").evaluateAll(items => items.map(item => item.hash.slice(1))), order);
      const project = page.locator("#living-landscapes");
      await project.scrollIntoViewIfNeeded();
      const checkRow = async selector => {
        const rects = await project.locator(selector).evaluateAll(items => items.map(el => el.getBoundingClientRect().toJSON()));
        assert.equal(rects.length, 2, selector);
        const [a,b] = rects;
        assert(a.width > 0 && a.right < b.left && Math.abs(a.y-b.y) < 1 && Math.abs(a.height-b.height) < 1, selector + " should line up");
      };
      if (release?.windows) {
        await checkRow(".landscape-downloads .hero-primary");
        assert(await project.locator(".landscape-downloads a > span").evaluateAll(labels => labels.length === 2 && labels.every(label => {
          const style = getComputedStyle(label);
          return label.offsetHeight < 1.9 * parseFloat(style.fontSize) && label.scrollWidth <= label.clientWidth + 1;
        })), "Each download label should fit on one line");
      }
      await checkRow(".day-slider-stage");
      assert.equal(await project.locator("video").count(), 0);
      assert.equal(await project.locator(".landscape-source img").getAttribute("src"), "/projects/living-landscapes/preview/clock/original-23.jpg");
      if (js) {
        const choose = name => project.getByRole("button", { name, exact: true }).click();
        const clock = project.getByRole("slider", { name: "Time of day" });
        await project.locator("canvas").waitFor({ state: "visible" });
        assert.equal(videos.length, beforePreview, "Reduced motion should load only the still");
        assert.deepEqual(await project.locator(".landscape-step strong").allTextContents(), ["Original frame", "My wallpaper"]);
        if (width === 820) {
          await choose("Play video");
          await page.waitForFunction(() => [...document.querySelectorAll("#living-landscapes video")].every(v => !v.paused && v.currentTime > .2));
          assert.match(await project.locator(".landscape-stage video").getAttribute("src"), /-lit-avc\.mp4$/);
          await choose("Pause video");
          await choose("Animated photo");
          await project.locator("canvas").waitFor({ state: "visible" });
        }
        const multiplier = project.getByRole("combobox", { name: "Playback speed" });
        await multiplier.selectOption("0.5");
        await clock.press("End");
        assert.equal(await clock.getAttribute("aria-valuetext"), "23:59");
        await choose("Play video");
        await checkRow(".day-slider-stage");
        assert.deepEqual(await project.locator(".landscape-step strong").allTextContents(), ["Original video", "My wallpaper"]);
        assert.equal(await project.locator(".landscape-source video").getAttribute("src"), "/projects/living-landscapes/preview/clock/canyon-120-avc.mp4");
        if (width === 1380 || width === 390) {
          await page.waitForFunction(() => document.querySelector("#living-landscapes .landscape-stage video").currentTime > 0.25);
          assert.equal(await project.locator(".landscape-stage video").evaluate(v => v.playbackRate), 0.5);
          await page.waitForFunction(() => {
            const [a,b] = document.querySelectorAll("#living-landscapes video");
            return a.currentTime > 0 && Math.abs(a.currentTime - b.currentTime) < .15;
          });
          await multiplier.selectOption("2");
          await page.waitForFunction(() => document.querySelector("#living-landscapes .landscape-stage video").playbackRate === 2);
          assert.equal(await clock.inputValue(), "1439", "Film playback must leave a fixed clock alone");
          await choose("Pause video");
          await choose("Redwood River");
          await project.locator("canvas").waitFor({ state: "visible" });
          await choose("Play video");
          await page.waitForFunction(() => document.querySelector("#living-landscapes .landscape-stage video").currentTime > 0.25);
        }
        await choose("Isle of Skye");
        assert.match(await project.locator(".landscape-source video").getAttribute("src"), /skye-source.mp4$/);
        await choose("Animated photo");
        assert.match(await project.locator(".landscape-source img").getAttribute("src"), /original-90.jpg$/);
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
        assert.match(await project.locator(".landscape-source img").getAttribute("src"), /original-93.jpg$/);
        assert.equal(await multiplier.inputValue(), "0.25");
        await checkRow(".day-slider-stage");
        await page.waitForFunction(() => {
          const images = [...document.querySelectorAll("#living-landscapes .day-slider .day-slider-stage img")];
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
