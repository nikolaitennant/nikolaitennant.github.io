// Optional UI check after npm run build. Provide Playwright, Chromium and WebKit locally.
// Serve just the export on loopback. External requests and app downloads stay blocked.
const assert = require("node:assert/strict");
const { createServer } = require("node:http");
const { resolve } = require("node:path");
const send = require("next/dist/compiled/send");
const pw = require("playwright");
const quotaRelease = require("../src/data/quotaRelease.json");
const store = require("../src/data/windowsStore.json");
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
        for (const file of [release.file, !store.livingLandscapes && release.windows?.file].filter(Boolean)) {
          assert.equal(await root.locator('a[href$="/v' + release.version + '/' + file + '"]').count(), 1);
        }
        assert.match(await root.locator("#installation").textContent(), new RegExp(release.sha256));
        if (store.livingLandscapes) {
          assert.equal(await root.locator('a[href="' + store.livingLandscapes + '"]').count(), 1);
          assert.match(await root.locator("#installation").textContent(), /Microsoft Store handles updates/);
        } else if (release.windows) assert.match(await root.locator("#installation").textContent(), new RegExp(release.windows.sha256));
      }
      assert.doesNotMatch(await root.innerText(), /Claude|Codex|usage widget/i);
      assert.equal(await root.locator('#motion a[href$=".mp4"]').count(), 7);
      assert.equal(videos.length, 0, "comparison must not fetch video on load");
      const preview = root.locator("#preview");
      assert.equal(await preview.getByRole("button", { name:"Pyrenees photo" }).getAttribute("aria-pressed"), "true");
      for (const file of ["pyrenees-original.jpg", "pyrenees-day.webp"]) {
        assert.deepEqual(await preview.locator('img[src$="' + file + '"]').evaluate(el => [el.naturalWidth, el.naturalHeight]), [1600,900]);
      }
      assert.match(await preview.locator("video").getAttribute("src"), /pyrenees-day\.mp4$/);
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
        assert.equal(await clock.getAttribute("aria-valuetext"), "21:00");
        await clock.press("Home");
        assert.equal(await clock.getAttribute("aria-valuetext"), "00:00");
        await page.waitForFunction(() => {
          const video = document.querySelector("#preview video");
          return video.readyState > 1 && !video.seeking && video.paused;
        });
        assert.equal(await slider.inputValue(), "99", "Choosing an hour must not move the divider");
        assert.equal(await preview.locator('img[src$="pyrenees-day.webp"]').isVisible(), false, "Hide the sunset poster once the day film is ready");
        for (const [name, stamp, seconds] of [["sunset","21:00",7],["moon and stars","23:00",23/3]]) {
          await preview.getByRole("button", { name, exact: true }).click();
          await page.waitForFunction(seconds => {
            const v = document.querySelector("#preview video");
            return !v.seeking && v.paused && Math.abs(v.currentTime - seconds) < .02;
          }, seconds);
          assert.equal(await clock.getAttribute("aria-valuetext"), stamp);
          assert.equal(await slider.inputValue(), "99");
        }
        await clock.press("End");
        assert.equal(await clock.getAttribute("aria-valuetext"), "23:59");
        await slider.press("ArrowLeft");
        assert.equal(await clock.inputValue(), "1439");
        const dragPicture = async fraction => {
          await slider.scrollIntoViewIfNeeded();
          const rect = await slider.boundingBox();
          const y = rect.y + rect.height * .55;
          await page.mouse.move(rect.x + rect.width * +await slider.inputValue() / 100, y);
          await page.mouse.down();
          await page.mouse.move(rect.x + rect.width * fraction, y, { steps: 7 });
          await page.mouse.up();
          assert(Math.abs(+await slider.inputValue() - fraction * 100) < 2);
        };
        await dragPicture(.38);
        const handle = await slider.boundingBox();
        await page.mouse.click(handle.x + handle.width * .38, handle.y + handle.height / 2);
        assert.equal(await clock.inputValue(), "1439");
        assert(await root.locator("#preview video").evaluate(el => el.paused));
        await preview.getByRole("button", { name:"moon and stars", exact:true }).click();
        await preview.getByRole("button", { name:"Play the day" }).click();
        await page.waitForFunction(() => {
          const v = document.querySelector("#preview video");
          return !v.paused && v.currentTime > .15 && v.currentTime < 4;
        });
        const pause = () => preview.getByRole("button", { name:"Pause", exact:true }).click();
        await pause();
        assert.equal(await preview.locator("video").evaluate(v=>v.duration),8);
        assert.equal(await slider.inputValue(),"38");
        assert.equal(await clock.getAttribute("max"), "1439");
        const movie = preview.locator("video");
        const colors = () => preview.locator("canvas").evaluateAll(els => els.map(el => {
          const {data} = el.getContext("2d").getImageData(0,0,el.width,el.height);
          let sum = 0;
          for(let k=0;k<data.length;k+=628) sum += data[k]+data[k+1]+data[k+2];
          return sum;
        }));
        for (const [name,file] of [["Sunset flight video over the tea gardens", "tea-light"], ["Kelp forest video", "kelp-light"], ["Acadia video", "acadia-pair"]]) {
          const button = preview.getByRole("button", { name, exact:true });
          await button.click();
          assert.equal(await button.getAttribute("aria-pressed"), "true");
          assert.equal(await movie.getAttribute("src"), "/projects/living-landscapes/preview/" + file + ".mp4");
          await page.waitForFunction(() => {
            const v = document.querySelector("#preview video");
            return v.currentTime > .15 && !v.paused;
          });
          await clock.press("Home");
          assert.equal(await slider.inputValue(),"38");
          assert(await movie.evaluate(v=>!v.paused), "Changing light must leave the camera running");
          await pause();
          await preview.getByRole("button",{name:"Play video",exact:true}).waitFor();
          assert.deepEqual(await movie.evaluate(v => [v.videoWidth,v.videoHeight]), file === "acadia-pair" ? [1280,1440] : [1920,1080]);
          const instant = await movie.evaluate(v => v.currentTime);
          await clock.press("Home");
          const dark = await colors();
          await clock.press("End");
          await clock.press("Home");
          const bar = await clock.boundingBox();
          await page.mouse.click(bar.x + bar.width / 2,bar.y + bar.height / 2);
          const light = await colors();
          assert(dark[0] > 0 && light[0] === dark[0], "The original must stay identical");
          assert(light[1] > dark[1] * 1.2, file + " should brighten at midday");
          assert.equal(await movie.evaluate(v=>v.currentTime),instant,"Clock must not seek the film");
          await clock.press("Home");
          await dragPicture(.72);
          assert.equal(await clock.inputValue(),"0");
          assert(await movie.evaluate(v=>v.paused));
          await dragPicture(.38);
          const box = await slider.boundingBox();
          await page.mouse.click(box.x + box.width * .7,box.y + box.height * .6);
          await page.waitForFunction(() => !document.querySelector("#preview video").paused);
          await pause();
          assert.equal(await slider.inputValue(),"38");
        }
        // Deep links and the secondary photo must still show the matching source and render.
        await preview.getByRole("button", { name:"Namib dunes photo" }).click();
        await page.waitForFunction(() => document.querySelector('#preview img[src$="namib-original.jpg"]')?.naturalWidth === 1600);
        assert.match(await movie.getAttribute("src"), /namib-day\.mp4$/);
        assert.equal(await slider.inputValue(), "38");
        await preview.getByRole("button", { name:"Pyrenees photo" }).click();
        await page.waitForFunction(() => document.querySelector('#preview img[src$="pyrenees-original.jpg"]')?.naturalWidth === 1600);
        assert.match(await movie.getAttribute("src"), /pyrenees-day\.mp4$/);
        const study = root.locator("#process");
        for (const [name, file] of [["Sky","sky.png"],["Water","water.png"],["Depth","depth.png"],["East light","east.png"],["West light","west.png"],["Sunset","2115.jpg"],["Night","2300.jpg"]]) {
          await study.getByRole("button", { name,exact:true }).click();
          await page.waitForFunction(f=>document.querySelector('#process img[src$="skye-'+f+'"]')?.naturalWidth>0,file);
        }
        await study.locator('img[src$="tea-sky.png"]').scrollIntoViewIfNeeded();
        await page.waitForFunction(() => document.querySelector('#process img[src$="tea-sky.png"]').naturalWidth === 256);
        for (const [name, image] of [["Night","tuscany-night"],["Morning","tuscany-sunrise"],["Mist","mist"],["January","winter"]]) {
          const choice = root.locator('[aria-label="Explore the effects"]').getByRole("button", {name, exact:true});
          await choice.click();
          assert.equal(await choice.getAttribute("aria-pressed"), "true");
          await page.waitForFunction(id => document.querySelector('img[src$="/' + id + '.jpg"]')?.naturalWidth === 800, image);
        }
        await page.goto(origin + "/projects/living-landscapes/#kelp");
        await page.waitForSelector('#preview video[src$="kelp-light.mp4"]', { state: "attached" });
        await root.getByRole("link", { name: "Thursday in Skye" }).click();
        assert.match(await root.locator("#motion video").getAttribute("src"), /skye\.mp4$/);
        await page.waitForFunction(()=>document.querySelector("#motion video").currentTime > .1);
        await root.getByRole("link", { name: /Install guide/ }).click();
        await page.waitForSelector("#installation[open]");
        assert.equal(await size(), 0);
        await page.goto(origin + "/projects/living-landscapes/#dunes");
        await page.waitForSelector('#dunes[aria-pressed="true"]');
        assert.match(await movie.getAttribute("src"), /namib-day\.mp4$/);
        await page.goto(origin + "/projects/living-landscapes/?day=thursday#motion");
        await page.waitForSelector('#motion video[src$="skye.mp4"]');
      } else {
        assert.equal(await root.locator('a[href$="/acadia-moon.mp4"]').count(), 1);
        for (const scene of ["pyrenees", "namib"]) {
          assert.equal(await preview.locator('a[href$="/' + scene + '-day.mp4"]').count(), 1);
        }
      }
      await page.goto(origin + "/projects/quota/");
      assert.equal(await size(), 0);
      const quota = page.locator('article[data-pip-view="quota"]');
      const quotaLinks = async q => {
        assert.doesNotMatch(await q.innerText(), /Living Landscapes|in development|coming soon/i);
        for (const [os,asset] of [["Mac",quotaRelease.mac],["Windows",quotaRelease.windows]]) {
          const fromStore = os === "Windows" && store.quota;
          const link = q.getByRole("link",{name:"Download Quota for " + os + (fromStore ? " from Microsoft Store" : ""),exact:true});
          assert.equal(await link.getAttribute("download"),fromStore ? null : asset.file);
          assert.equal(await link.getAttribute("href"),fromStore || "/downloads/quota/" + quotaRelease.version + "/" + asset.file);
        }
      };
      await quotaLinks(quota);
      assert.match(await quota.innerText(), /Quota.*Claude Code and Codex/s);
      if (store.quota) {
        assert.match(await quota.innerText(), /Microsoft Store.*Startup/s);
        assert.doesNotMatch(await quota.innerText(), /unsigned|QuotaSetup\.exe/);
      } else {
        assert.match(await quota.innerText(), /unsigned/);
        assert.match(await quota.innerText(), /QuotaSetup\.exe.*Installed apps/s);
      }
      assert.doesNotMatch(await quota.innerText(), /Free preview|Extract all four files|Quota-Windows\.zip/);
      const updates = quota.locator("details").filter({ hasText: "How do I update Quota?" });
      await updates.locator("summary").click();
      assert.match(await updates.innerText(), /checks for updates daily and asks before installing/);
      const verify = quota.locator("details").filter({ hasText: "Verify the downloads" });
      await verify.locator("summary").click();
      for (const asset of store.quota ? [quotaRelease.mac] : [quotaRelease.mac, quotaRelease.windows]) {
        assert((await verify.innerText()).includes(asset.sha256));
      }
      assert.equal(await size(), 0);
      if (js) {
        const show = async (name, file) => {
          await quota.getByRole("button", {name,exact:true}).click();
          await page.waitForFunction(f=>document.querySelector('article img[src$="/widget/'+f+'.png"]')?.naturalWidth>0,file);
        };
        await show("Dark","dark-compact");
        await show("Light","light-compact");
        await show("Liquid Glass","glass-compact");
        await show("Solid","solid-compact");
        await show("Automatic","dark-compact");
        await page.getByRole("button",{name:"Toggle theme"}).click();
        await page.waitForSelector('article img[src$="/widget/light-compact.png"]');
        await show("Liquid Glass","glass-light-compact");
        await page.getByRole("button",{name:"Toggle theme"}).click();
        for (const [name,file] of [["Expanded","expanded"],["Account","detail"],["Standard","standard"],["Compact","compact"]]) {
          await show(name, "glass-" + file);
          assert.equal(await size(),0);
          assert(await quota.locator('figure img').evaluate(img => {
            const box = img.getBoundingClientRect(), stage = img.parentElement.parentElement.getBoundingClientRect();
            return box.left>=stage.left-1 && box.right<=stage.right+1 && box.top>=stage.top-1 && box.bottom<=stage.bottom+1;
          }),"The entire Quota card should be visible at " + width + " in " + name);
        }
      }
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
      const articles = page.locator("#projects > article, #projects > details.early-projects > article");
      assert.deepEqual(await articles.evaluateAll(items => items.map(item => item.id)), order);
      assert.deepEqual(await page.locator(".project-index a").evaluateAll(items => items.map(item => item.hash.slice(1))), order);
      const project = page.locator("#living-landscapes");
      const more = project.locator(".landscape-links a");
      assert.equal(await more.count(), 1);
      assert.equal((await more.textContent()).trim(), "Learn more");
      assert.equal(await more.getAttribute("href"), "/projects/living-landscapes/");
      await quotaLinks(page.locator("#quota"));
      await project.scrollIntoViewIfNeeded();
      const checkRow = async selector => {
        const rects = await project.locator(selector).evaluateAll(items => items.map(el => el.getBoundingClientRect().toJSON()));
        assert.equal(rects.length, 2, selector);
        const [a,b] = rects;
        assert(a.width > 0 && a.right < b.left && Math.abs(a.y-b.y) < 1 && Math.abs(a.height-b.height) < 1, selector + " should line up");
      };
      if (release?.windows) {
        if (store.livingLandscapes) assert.equal(await project.locator('a[href="' + store.livingLandscapes + '"]').count(), 1);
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
        const videoButton = project.getByRole("button", { name: "Play video", exact: true });
        const screen = await project.locator(".landscape-stage").boundingBox();
        assert((await videoButton.boundingBox()).y >= screen.y + screen.height, "Controls must be below the preview");
        if (width === 820) {
          await project.locator(".landscape-stage .landscape-surface").click();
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
          await page.waitForFunction(() => !document.querySelector("#living-landscapes .landscape-stage video").paused);
          await project.locator(".landscape-source .landscape-surface").click();
          await page.waitForFunction(() => document.querySelector("#living-landscapes .landscape-stage video").paused);
          await project.locator(".landscape-stage .landscape-surface").click();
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
      await page.goto(origin + "/");
      const landscape = page.locator(".home-landscapes");
      await landscape.scrollIntoViewIfNeeded();
      assert.match(await landscape.locator("video").getAttribute("src"), /pyrenees-day\.mp4$/);
      await page.waitForFunction(() => [...document.querySelectorAll(".home-landscapes img")].filter(i => i.naturalWidth === 1600).length === 2);
      assert.equal(await size(), 0, "homepage overflow at " + width);
      assert.equal(await landscape.locator("a.work-link").getAttribute("href"), "/projects/living-landscapes/");
      if (js) {
        const compare = landscape.getByRole("slider", { name: /Compare/ });
        const clock = landscape.getByRole("slider", { name: "Time of day" });
        assert.equal(await clock.getAttribute("aria-valuetext"), "21:00");
        assert.equal(await compare.inputValue(), "55");
        const box = await compare.boundingBox();
        const y = box.y + box.height / 2;
        await page.mouse.move(box.x + box.width * .55, y);
        await page.mouse.down();
        await page.mouse.move(box.x + box.width * .32, y, { steps: 7 });
        await page.mouse.up();
        assert(Math.abs(Number(await compare.inputValue()) - 32) <= 1);
        const split = await compare.inputValue();
        assert.equal(await clock.getAttribute("aria-valuetext"), "21:00");
        const bar = await clock.boundingBox();
        await page.mouse.click(bar.x + bar.width / 2, bar.y + bar.height / 2);
        await page.waitForFunction(() => {
          const v = document.querySelector(".home-landscapes video");
          return v.readyState >= 2 && !v.seeking && v.paused && Math.abs(v.currentTime - 4) < .15;
        });
        assert.equal(await landscape.locator('img[src$="pyrenees-day.webp"]').isVisible(), false);
        assert.equal(await compare.inputValue(), split);
        const hour = await clock.inputValue();
        await compare.press("ArrowRight");
        assert.equal(await clock.inputValue(), hour);
        await landscape.getByRole("button", { name: "Play the day" }).click();
        await page.waitForFunction(() => document.querySelector(".home-landscapes video").currentTime > 4.1);
        await landscape.getByRole("button", { name: "Pause", exact: true }).click();
        assert(await landscape.locator("video").evaluate(el => el.paused));
        assert.equal(new URL(page.url()).pathname, "/");
      } else {
        assert.equal(await landscape.locator('a[href$="pyrenees-day.mp4"]').count(), 1);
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
