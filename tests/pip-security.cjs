const { after, test } = require("node:test");
const assert = require("node:assert/strict");
const { execFileSync } = require("node:child_process");
const { mkdtempSync, rmSync } = require("node:fs");
const { tmpdir } = require("node:os");
const { join } = require("node:path");
const store = require("../src/data/windowsStore.json");

const compiled = mkdtempSync(join(tmpdir(), "pip-test-"));
after(() => rmSync(compiled, { recursive: true, force: true }));
execFileSync(process.execPath, [require.resolve("typescript/bin/tsc"), "worker/src/index.ts", "--outDir", compiled,
  "--target", "es2022", "--module", "commonjs", "--resolveJsonModule", "--esModuleInterop", "--skipLibCheck"]);
const { default: worker, PipUsage } = require(join(compiled, "worker/src/index.js"));
const { limits } = require(join(compiled, "worker/src/limits.js"));
const { runPipTurn } = require(join(compiled, "src/lib/pipAgent.js"));

test("Pip receives every toolkit area through lookup and current-section reads", async () => {
  const { skillAreas, programmingLanguages } = require(join(compiled, "src/data/portfolio.js"));
  const { portfolioNotes } = require(join(compiled, "src/data/pipNotes.js"));
  const note = portfolioNotes.find(item => item.id === "skills");
  for (const [name, args] of [["lookup_portfolio", { ids: ["skills"] }], ["read_current_section", {}]]) {
    const steps = [];
    await runPipTurn({ question: "Which skills does he use?", page: "/experience/", scope: "skills", history: [] }, async step => {
      steps.push(step);
      return steps.length === 1 ? { text: "", calls: [{ name, arguments: JSON.stringify(args) }] } : { text: "Model output", calls: [] };
    });
    const [evidence] = JSON.parse(steps[1].input.split("\nPublished tool results\n")[1]);
    const received = evidence.facts ?? [evidence.summary, evidence.details].join("\n");
    assert.equal(received, note.summary + "\n" + note.details);
    for (const skill of [...programmingLanguages, ...skillAreas.flatMap(({ area, tools }) => [area, ...tools])])
      assert.ok(received.includes(skill), name + " missing " + skill);
    assert.match(received, /AlphaX.*BigQuery.*Google Cloud/);
    assert.match(received, /dunnhumby.*PySpark pipelines.*CI\/CD/);
    assert.match(received, /Living Landscapes.*AppKit.*Metal/);
  }
});

test("Pip distinguishes Brown fellowship selection from the Data Fluency certificate", () => {
  const { notesForQuestion } = require(join(compiled, "src/data/pipNotes.js"));
  const { pipView } = require(join(compiled, "src/data/pipViews.js"));
  const [entry] = notesForQuestion("Was the Data Science Fellowship part of the Data Fluency certificate?", []);
  assert.equal(entry.id, "education");
  assert.match(entry.summary, /applied separately.*Data Science Fellows.*2021/);
  assert.match(entry.details, /Dr Karianne Bergen/);
  assert.match(entry.details, /certificates in place of minors/);
  assert.match(entry.details, /computing, data science and data ethics/);
  assert.match(pipView("brown-history").fact, /certificates in place of minors/);
  assert.match(pipView("brown-history").fact, /independent of his Undergraduate Certificate in Data Fluency/);
});

test("Pip attributes AlphaX validation to agents", () => {
  const { notesForQuestion } = require(join(compiled, "src/data/pipNotes.js"));
  const [role] = notesForQuestion("How does AlphaX validate assets?", []);
  assert.equal(role.id, "alphax");
  assert.match(role.summary, /multi-agent orchestration/);
  assert.match(role.summary, /co-developed the review and delivery platform with the platform engineer/i);
  assert.doesNotMatch(role.summary + role.details, /built the asset-location system/i);
  assert.match(role.summary, /Validation agents check the results.*geospatial tools.*satellite imagery/);
  assert.match(role.summary, /Coverage tools.*region and asset type.*trigger further searches/);
  const { pipView } = require(join(compiled, "src/data/pipViews.js"));
  const roleFacts = pipView("naturealpha").fact;
  assert.match(roleFacts, /probabilistic entity resolution.*Validation agents.*who operates each site.*still active/);
  assert.match(roleFacts, /Coverage tools flag gaps by region and asset type and direct further searches/);
  assert.match(role.summary, /several AlphaX products for monthly delivery/);
  assert.doesNotMatch(role.summary + role.details, /built the databases/i);
  assert.doesNotMatch(role.summary + role.details, /\banalysts?\b/i);
});

test("Pip describes the scale of one AlphaX run without implying a speedup over a different task", async () => {
  for (const [name, args] of [["lookup_portfolio", { ids: ["alphax"] }], ["read_current_section", {}]]) {
    const steps = [];
    await runPipTurn({
      question: "How many companies did the AlphaX system process in one weekend?",
      page: "/experience/", scope: "naturealpha", history: [],
    }, async step => {
      steps.push(step);
      return steps.length === 1 ? { text: "", calls: [{ name, arguments: JSON.stringify(args) }] } : { text: "Model output", calls: [] };
    });
    const [evidence] = JSON.parse(steps[1].input.split("\nPublished tool results\n")[1]);
    const facts = evidence.facts ?? evidence.summary + " " + evidence.details;
    assert.match(facts, /In one internal run, the system processed 600 companies in a single weekend/, name);
    assert.doesNotMatch(facts, /three weeks/i, name);
  }
});

test("Pip can look up the handset research separately from profiling and impact prediction", async () => {
  const { notesForQuestion } = require(join(compiled, "src/data/pipNotes.js"));
  const { pipView } = require(join(compiled, "src/data/pipViews.js"));
  const question = "Why use autoencoders for Tesco Mobile?";
  assert.equal(notesForQuestion(question, [])[0].id, "tesco-mobile");
  assert.doesNotMatch(pipView("tesco-mobile").fact, /829,000/);
  assert.match(pipView("dunnhumby-associate").fact, /autoencoder/);
  assert.match(pipView("dunnhumby-associate").fact, /embedding for each customer/);
  assert.equal(notesForQuestion("What about repeat purchases?", [])[0].id, "tesco-mobile");
  assert.equal(notesForQuestion("What did he test for Assortment Impact?", [])[0].id, "dunnhumby");
  const [retail] = notesForQuestion("What were the two rotations?", []);
  assert.match(retail.summary, /Research Engineer on dunnhumby’s Data Science Engineering team/);
  assert.match(retail.summary, /Associate Research Engineer in September 2023/);
  assert.match(retail.summary, /promoted in March 2025/);
  assert.match(pipView("dunnhumby").fact, /promoted to Research Engineer/);
  assert.match(retail.summary, /applied data science and data engineering/);
  assert.match(retail.summary, /main applied data science project.*Tesco Mobile.*Separate customer profiling/);
  assert.match(pipView("dunnhumby-associate").fact, /Applied data science rotation.*Tesco Mobile.*separate customer profiling.*Data engineering rotation.*product ranking/);
  assert.match(retail.summary, /profiling projects.*£829,000/);
  assert.match(retail.summary, /restructured the original research code and co-developed a reusable Python package/);
  const steps = [];
  const reply = await runPipTurn({ question, page: "/", scope: "tesco-mobile", history: [] }, async step => {
    steps.push(step);
    if (steps.length === 1) return { text: "", calls: [{ name: "lookup_portfolio", arguments: JSON.stringify({ ids: ["tesco-mobile"] }) }] };
    return { text: "The model used customer embeddings.", calls: [] };
  });
  for (const fact of [/limited space/, /repeat purchases/, /rebuilt the grocery assortment logic/, /composite substitution score/, /five million customers/, /one input/])
    assert.match(steps[1].input, fact);
  assert.equal(reply.references[0].href, "/experience/#dunnhumby-associate");
});

test("Pip distinguishes reusable module validation from the supported data formats", () => {
  const { notesForQuestion } = require(join(compiled, "src/data/pipNotes.js"));
  const [retail] = notesForQuestion("How did the validation framework work?", []);
  assert.equal(retail.id, "dunnhumby");
  assert.match(retail.details, /validate outputs across retail analytics modules/);
  assert.match(retail.details, /its own rules.*standard checks.*pandas and PySpark/);
});

test("Pip can redirect an unrelated request in one model call without opening portfolio tools", async () => {
  let calls = 0;
  const text = "Are you curious about Nikolai’s research or one of the apps he built?";
  const reply = await runPipTurn({ question: "Could you plan a dinner menu?", page: "/", history: [] }, async step => {
    calls++;
    assert(step.tools.some(tool => tool.name === "redirect_to_portfolio"));
    return { text: "", calls: [{ name: "redirect_to_portfolio", arguments: JSON.stringify({ reply: text }) }] };
  });
  assert.equal(calls, 1);
  assert.deepEqual(reply, { text, references: [], sourceIds: [], stops: [] });
});

test("Pip can find the watercolour story from About, the artwork section and the image", async () => {
  for (const [scope, name, args] of [
    ["art", "lookup_portfolio", { ids: ["about"] }],
    ["about", "read_current_section", {}],
    ["art", "read_current_section", {}],
    ["art", "show_figure", { id: "art" }],
  ]) {
    const steps = [];
    await runPipTurn({ question: "What is the story behind the Baby Octopus watercolour?", page: "/about/", scope, history: [] }, async step => {
      steps.push(step);
      return steps.length === 1 ? { text: "", calls: [{ name, arguments: JSON.stringify(args) }] } : { text: "Model output", calls: [] };
    });
    const evidence = steps[1].input.split("\nPublished tool results\n")[1];
    assert.match(evidence, /cook octopus.*grandmother in Australia/i, name + " missed the artwork caption");
    assert.doesNotMatch(evidence, /\bdish\b/i);
  }
});

test("an artwork request can return a published image or report that it is unavailable", async () => {
  for (const id of ["art", null]) {
    const steps = [];
    const question = id ? "Show me the watercolour" : "Show me the stained-glass mask photo";
    const reply = await runPipTurn({ question, page: "/about/", history: [] }, async step => {
      steps.push(step);
      if (steps.length === 1) return { text: "", calls: [{ name: "show_figure", arguments: JSON.stringify({ id }) }] };
      return { text: id ? "Here is the watercolour." : "There is no photo of the mask here.", calls: [] };
    });
    assert.equal(steps[0].tool_choice.name, "show_figure");
    assert.equal(steps[1].imageId, id ?? undefined);
    assert.equal(reply.mediaId, id ?? undefined);
    assert.equal(reply.references.length, id ? 1 : 0);
    assert(steps[1].input.includes(id ? "Australia" : "No matching image"));
  }
});

test("a general project lookup on an open report includes the report's measured results", async () => {
  const steps = [];
  const reply = await runPipTurn({ question: "Which training data performed best on human cells?", page: "/reports/senid/", scope: "report-senid", history: [] }, async step => {
    steps.push(step);
    if (steps.length === 1) return { text: "", calls: [{ name: "lookup_portfolio", arguments: JSON.stringify({ ids: ["senid"] }) }] };
    return { text: "Human training images had the highest ROC AUC.", calls: [] };
  });
  assert.match(steps[1].input, /Training images: Human, ROC AUC: 0\.947/);
  assert.match(steps[1].input, /Training images: Mouse, ROC AUC: 0\.848/);
  assert(reply.references.some(link => link.href === "/reports/senid/"));
});

test("Pip distinguishes SenID's reported accuracy from the figure counts on both pages", () => {
  const { pipView } = require(join(compiled, "src/data/pipViews.js"));
  for (const id of ["senid-results", "report-senid"]) {
    const { fact } = pipView(id);
    assert.match(fact, /Training images: Mouse and human, ROC AUC: 0\.919, Accuracy in text: 85\.92%, Accuracy from counts: 81\.55%/, id);
    assert.match(fact, /Training images: Mouse, ROC AUC: 0\.848, Accuracy in text: 69\.92%, Accuracy from counts: 69\.42%/, id);
  }
});

function ledger() {
  const records = new Map();
  let lock = Promise.resolve();
  return new PipUsage({ storage: {
    transaction(task) {
      const run = lock.then(() => task({ get: key => structuredClone(records.get(key)), put: (key, value) => records.set(key, structuredClone(value)) }));
      lock = run.catch(() => {});
      return run;
    },
  } });
}

test("each model call reserves quota and tools resolve only to published evidence", async t => {
  const usage = ledger(), calls = [], outputs = [];
  const env = { OPENAI_API_KEY: "fixture", PIP_USAGE: { idFromName: n => n, get: () => usage } };
  t.mock.method(globalThis, "fetch", async (url, init) => {
    assert.equal(url, "https://api.openai.com/v1/responses");
    const payload = JSON.parse(init.body);
    assert.equal(payload.store, false);
    assert.equal(payload.model, "gpt-6-luna");
    assert(payload.max_output_tokens <= limits.outputTokens);
    calls.push(payload);
    return Response.json({ status: "completed", output: outputs.shift() ?? [{ type: "message", content: [{ type: "output_text", text: "A model answer." }] }] });
  });
  function post(question, origin = "https://nikolaitennant.com", fields = {}) {
    return worker.fetch(new Request("https://worker.test/api/chat", {
      method: "POST", headers: { Origin: origin, "Content-Type": "application/json", "CF-Connecting-IP": "192.0.2.1" },
      body: JSON.stringify({ action: "turn", question, history: [], page: "/", ...fields }),
    }), env);
  }
  assert.equal((await post("Hi", "https://unrelated.example")).status, 403);
  assert.equal((await post("x".repeat(501))).status, 400);
  assert.equal(calls.length, 0);
  assert.equal((await (await post("h")).json()).text, "A model answer.");
  assert.equal(calls[0].tools, undefined);
  const toolCall = (name, args) => ({ type: "function_call", name, arguments: JSON.stringify(args) });
  outputs.push([toolCall("show_figure", { id: "timeflies-6" })]);
  const figure = await (await post("Show me the TimeFlies diagram")).json();
  assert.equal(figure.mediaId, "timeflies-6");
  assert.equal(calls[1].tool_choice.name, "show_figure");
  const figureInput = calls[2].input[0].content;
  assert(figureInput[0].text.includes("four donor ages"));
  assert.deepEqual(figureInput[1], { type: "input_image", image_url: "https://nikolaitennant.com/research/timeflies/figure-6.png", detail: "low" });
  assert.equal(figureInput.length, 2);
  assert(figure.references.every(link => link.href.startsWith("/research/")));
  outputs.push([toolCall("guide_visit", { ids: ["cv", "alphax"] })]);
  const tour = await (await post("Show me around")).json();
  assert.deepEqual(tour.stops.map(stop => stop.href), ["/cv/", "/experience/#naturealpha"]);
  outputs.push([toolCall("read_current_section", {})]);
  const view = await (await post("What does this show?", undefined, { scope: "rag-answer" })).json();
  assert(view.references.some(link => link.href.endsWith("ios-answer.webp")));
  assert.equal(calls[6].input[0].content[1].image_url, "https://nikolaitennant.com/projects/rag-scholar/ios-answer.webp");
  assert.equal(calls.length, 7);
  const last = await Promise.all([post("Hi"), post("Hello")]);
  assert.deepEqual(last.map(result => result.status).sort(), [200, 429]);
  assert.equal(calls.length, 8);
});

test("visitor, daily and monthly limits apply across windows and roll over at UTC boundaries", async t => {
  const usage = ledger();
  let now = Date.UTC(2026, 10, 1, 0);
  t.mock.method(Date, "now", () => now);
  const reserve = visitor => usage.fetch(new Request("https://usage/reserve", {
    method: "POST", headers: { "X-Pip-Visitor": visitor.toString(16).padStart(64, "0") },
  }));
  for (let i = 0; i < limits.perVisitorDay; i++) {
    if (i && i % limits.perWindow === 0) now += 600000;
    assert.equal((await reserve(1)).status, 204);
  }
  assert.equal((await reserve(1)).status, 429);
  for (let i = limits.perVisitorDay; i < limits.perDay; i++) assert.equal((await reserve(i + 1)).status, 204);
  assert.equal((await reserve(100)).status, 429);
  for (let i = limits.perDay; i < limits.perMonth; i++) {
    if (i % limits.perDay === 0) now += 86400000;
    assert.equal((await reserve(i + 1)).status, 204);
  }
  const full = await reserve(1000);
  assert.equal(full.status, 429);
  assert(Number(full.headers.get("Retry-After")) > 86400);
  now = Date.UTC(2026, 11, 1);
  assert.equal((await reserve(1)).status, 204);
});

test("Pip retrieves the same Living Landscapes facts on a lookup and on the open page", async () => {
  const { notesForQuestion } = require(join(compiled, "src/data/pipNotes.js"));
  const { landscapeFacts, landscapePage, landscapeRelease } = require(join(compiled, "src/data/landscapeFacts.js"));
  const { livingLandscapes } = require(join(compiled, "src/data/portfolio.js"));
  assert(landscapeFacts.length <= 1350);
  assert.equal(notesForQuestion("Who took the Pyrenees photo?", [])[0].id, "living-landscapes");
  assert.equal(notesForQuestion("How does Smart Loop blend the ends of my video?", [])[0].id, "living-landscapes");
  assert.equal(notesForQuestion("How can I get the longer Patagonian Peaks clip?", [])[0].id, "living-landscapes");
  assert.equal(notesForQuestion("How does the moon move in Sandstone Pillars?", [])[0].id, "living-landscapes");
  assert.equal(notesForQuestion("How does the moon reflect on the Scottish loch?", [])[0].id, "living-landscapes");
  assert.equal(notesForQuestion("Can I preview moonlight on water?", [])[0].id, "living-landscapes");
  assert.equal(notesForQuestion("How does this Mac wallpaper work?", [])[0].id, "living-landscapes");
  assert.equal(notesForQuestion("Can I hand off a chat between accounts?", [])[0].id, "quota");
  assert.equal(notesForQuestion("Can I move my photos and logos to another Mac?", [])[0].id, "living-landscapes");
  assert.equal(notesForQuestion("And can I download it?", [{ role: "ai", text: "", sourceIds: ["living-landscapes"] }])[0].id, "living-landscapes");
  for (const [name, args, scope] of [
    ["lookup_portfolio", { ids: ["living-landscapes"] }, undefined],
    ["read_current_section", {}, "living-landscapes"],
    ["read_current_section", {}, "landscapes-library"],
  ]) {
    const steps = [];
    const reply = await runPipTurn({ question: "Can I compare the original photo?", page: landscapePage, scope, history: [] }, async step => {
      steps.push(step);
      return steps.length === 1 ? { text: "", calls: [{ name, arguments: JSON.stringify(args) }] } : { text: "Model output", calls: [] };
    });
    assert.equal(reply.text, "Model output");
    assert(reply.references[0].href.startsWith(landscapePage));
    const evidence = steps[1].input;
    assert(evidence.includes(landscapeFacts));
    assert.match(evidence, /homepage and project detail page opens on Damien Dufour’s photograph.*French Pyrenees.*21:00.*divider.*time slider.*eight seconds/);
    assert.match(evidence, /109 views, 89 with footage/);
    assert.match(evidence, /Movement filters.*water, mist, clouds or plants.*Windows.*system tray.*Updates/);
    assert.match(evidence, /Recorded videos.*Patagonian Peaks.*Get 72s video.*23 aerial glides.*38 forward shots/);
    assert.match(evidence, /Menu bar → Preview opens Settings.*Check for Updates/);
    assert.match(evidence, /Play a day.*15-second shot.*Neist Point.*Patagonian Peaks flight.*Sandstone Pillars/);
    assert.match(evidence, /five videos.*Acadia shoreline.*Scottish loch.*Neist Point lighthouse.*recorded ripples/);
    assert.match(evidence, /Smart Loop.*both directions.*adjust the blend length/);
    assert.match(evidence, /Smart Loop.*Apple Vision locally.*Watch join.*pauses rotation/);
    assert.match(evidence, /Smoothness.*Automatic.*15 on battery.*Recording and screen limit playback/);
    assert.match(evidence, /Compact 1080p.*Balanced 4K\/60.*Repair wallpaper preserves settings/);
    assert.match(evidence, /Mission Control.*visit each desktop for a few seconds/);
    assert(evidence.includes(livingLandscapes.origin));
    assert.match(evidence, /for the team at AlphaX.*Mac and Windows/);
    assert.match(evidence, /same app and updater.*import their own logo.*Verified company accounts.*private artwork and collections/);
    assert.match(evidence, /locally without an account.*Cloudflare Worker.*Google sign-in.*Firestore in London.*Firebase Storage/);
    assert.match(evidence, /56-second Full wave.*identity and email only.*No Drive access.*Sync starts off.*same account.*Latest setup.*usage accounts are excluded/);
    assert.doesNotMatch(evidence, /private Drive app folder|drive\.google\.com|\.lledition|drive\.usercontent/i);
    assert.match(evidence, /after your computer wakes.*30 minutes/);
    assert.doesNotMatch(evidence, /Claude|Codex|usage widget|usage card/);
    assert.doesNotMatch(evidence, /every six hours/);
    assert.match(evidence, /DETR ResNet-50.*Depth Anything V2.*Metal.*WebView2 and WebGL/);
    if (landscapeRelease) assert.match(evidence, /Free download.*Private source.*No account required.*Pyrenees.*Namib dunes.*Sunset flight.*Kelp forest video.*Acadia film.*seven clips/);
    assert.match(evidence, /Mon Tuscany.*Tue Iceland sunset.*Wed Pyrenees.*Thu centred AlphaX logo.*water reflection.*Neist Point on Skye.*Fri Acadia cliffs.*Sat imported Lake Tahoe JPEG.*Sun moonlit Namib/);
    assert.match(evidence, /Neist Point lighthouse.*Sunday.*Namib photograph/);
    assert.doesNotMatch(evidence, /alpine lake snowfall|Mon lava|rainforest rain/i);
    assert.match(evidence, /Tahiti wave.*120 fps.*footage and display/);
    assert.doesNotMatch(evidence, /private testing|private pilot|invited 7\.0|6\.1 download|7\.0 preview/i);
    assert.match(evidence, /Use for today.*Save changes.*tomorrow.*Keep this view.*Keep schedule/);
    assert.match(evidence, /Weather presets or city forecast.*falling snow.*five full videos.*Other clips use clouds.*Snow on slopes/);
    assert.doesNotMatch(evidence, /Films get at most clouds/);
    assert.match(evidence, landscapeRelease ? /notarised by Apple/ : /still in preparation/);
    assert.doesNotMatch(evidence, /@|claude-na|98777012|AlphaX Motion/i);
  }
});

test("Pip can show the published Living Landscapes render and guide visitors to its page", async () => {
  const page = "/projects/living-landscapes/";
  for (const [question, name, args] of [
    ["Show me the Living Landscapes homepage preview", "show_figure", { id: "landscapes-pyrenees" }],
    ["Show me the Namib dunes at sunrise", "show_figure", { id: "landscapes-dawn" }],
    ["Take me to Living Landscapes", "guide_visit", { ids: ["living-landscapes"] }],
  ]) {
    const reply = await runPipTurn({ question, page: "/", history: [] }, async step =>
      step.tools ? { text: "", calls: [{ name, arguments: JSON.stringify(args) }] } : { text: "Model output", calls: [] });
    assert.equal(reply.references[0].href, page);
    if (name === "show_figure") assert.equal(reply.mediaId, args.id);
    else assert.equal(reply.stops[0].href, page);
  }
});

test("Pip reads the published article even when a lookup selects adjacent research", async () => {
  const { posts } = require(join(compiled, "src/data/blog.js"));
  const { articleForPage } = require(join(compiled, "src/lib/pipArticles.js"));
  assert.equal(articleForPage("/blog/unknown/"), undefined);
  assert.equal(articleForPage("/blog/bert/other/"), undefined);
  for (const post of posts) {
    assert.equal(articleForPage(post.path.slice(0, -1)), post);
    for (const name of ["read_current_section", "lookup_portfolio"]) {
      const steps = [];
      const reply = await runPipTurn({
        question: "In this article, why isn’t 50 the number of flies?",
        page: post.path + "#figure", scope: "timeflies", history: [],
      }, async step => {
        steps.push(step);
        return steps.length === 1 ? { text: "", calls: [{ name, arguments: '{"ids":["timeflies"]}' }] }
          : { text: "Model output", calls: [] };
      });
      assert.equal(reply.references[0].href, post.path);
      assert.equal(JSON.parse(steps[0].input).visibleSection, post.title);
      const [entry] = JSON.parse(steps[1].input.split("\nPublished tool results\n")[1]);
      assert.equal(entry.article, post.title);
      assert.ok(Buffer.byteLength(JSON.stringify(steps[1])) < limits.inputBytes - 200);
      if (post.slug === "bert") assert.match(entry.facts, /Several samples could come from one fly/);
    }
  }
});

test("Quota has independent project context, appearance options and direct downloads", async () => {
  const { notesForQuestion } = require(join(compiled, "src/data/pipNotes.js"));
  const question = "How often does the usage card refresh?";
  assert.equal(notesForQuestion(question, [])[0].id, "quota");
  const [origin] = notesForQuestion("Why did Nikolai build Quota for his team?", []);
  assert.equal(origin.id, "quota");
  assert.match(origin.summary, /built Quota for his AI team.*multiple Claude Code and Codex accounts/);
  assert.match(origin.details, /two of the tools.*assist with development.*at a glance/);
  for (const [name, args] of [["lookup_portfolio", { ids: ["quota"] }], ["read_current_section", {}]]) {
    const steps = [];
    const reply = await runPipTurn({ question, page: "/projects/quota/", scope: "quota", history: [] }, async step => {
      steps.push(step);
      return steps.length === 1 ? { text: "", calls: [{ name, arguments: JSON.stringify(args) }] } : { text: "Model output", calls: [] };
    });
    assert.equal(reply.references[0].href, "/projects/quota/");
    assert.match(steps[1].input, /Quota.*for free.*Mac or Windows.*signed update feed daily.*Liquid Glass/s);
    if (store.quota) {
      assert.match(steps[1].input, /Microsoft Store.*Startup/s);
      assert.doesNotMatch(steps[1].input, /QuotaSetup\.exe|Windows installer is unsigned/);
    } else assert.match(steps[1].input, /QuotaSetup\.exe.*Windows installer is unsigned/);
    assert.doesNotMatch(steps[1].input, /Quota-Windows\.zip|Windows ZIP is portable/);
    assert.doesNotMatch(steps[1].input, /Living Landscapes|7\.8|in development|no standalone public download/i);
    assert.match(steps[1].input, /15 seconds.*five minutes.*New accounts start separate.*reviewed excerpt.*sharing history and memory/s);
  }
});

test("Pip cites the published TimeFlies Figure 4 without substituting a different image", async () => {
  for (const [question, scope] of [
    ["What did Figure 4 of TimeFlies show and what future question does it raise?", undefined],
    ["Show me Fig. 4", "timeflies-1"],
    ["What did Figure 4 show?", "alzheimers"],
  ]) {
    const steps = [];
    const reply = await runPipTurn({ question, scope, page: "/research/", history: [] }, async step => {
      steps.push(step);
      if (steps.length === 1) {
        assert.equal(step.tool_choice.name, "read_current_section");
        return { text: "", calls: [{ name: step.tool_choice.name, arguments: "{}" }] };
      }
      return { text: "Model output", calls: [] };
    });
    assert.deepEqual(reply.sourceIds, ["alzheimers"]);
    assert.equal(reply.references[0].href, "https://www.nature.com/articles/s41598-026-48613-0/figures/4");
    assert.equal(steps[1].imageId, undefined);
    assert.equal(reply.mediaId, undefined);
    const [evidence] = JSON.parse(steps[1].input.split("\nPublished tool results\n")[1]);
    assert.match(evidence.facts, /differed in expression.*age-matched controls/);
    assert.match(evidence.facts, /older or younger.*open question/);
  }
});

test("Pip keeps other numbered figures and reports separate", async () => {
  for (const [question, scope] of [["Show me Figure 4", "senid"], ["Show me Figure 4 of SenID", "timeflies"], ["Show me Figure 6", "timeflies-1"], ["Show me Figure 40", "timeflies"]]) {
    const reply = await runPipTurn({ question, scope, page: "/research/", history: [] }, async step => {
      if (!step.tools) return { text: "Model output", calls: [] };
      assert.equal(step.tool_choice.name, "show_figure");
      return { text: "", calls: [{ name: "show_figure", arguments: '{"id":null}' }] };
    });
    assert(!reply.references.some(link => link.href.endsWith("/figures/4")));
  }
});

test("Pip describes human health as an open research direction", () => {
  const { notesForQuestion } = require(join(compiled, "src/data/pipNotes.js"));
  const [about] = notesForQuestion("Where could this research lead in human health?", []);
  for (const topic of ["health data science", "health technology", "human health"]) {
    const [source] = notesForQuestion(`What interests Nikolai about ${topic}?`, []);
    assert.equal(source.id, "about");
    assert.doesNotMatch(source.summary + source.details, /health ?tech(?:nology)? (?:company|start-?up)/i);
  }
  assert.match(about.summary, /interested in health data science/);
  assert.match(about.details, /changes in gene activity.*open research question/);
  assert.match(about.details, /TimeFlies analysis scripts into a Python package/);
  const [field] = notesForQuestion("What does he study in biogerontology?", []);
  assert.equal(field.id, "timeflies");
  assert.match(field.summary, /biogerontology and computational biology/);
  const [paper] = notesForQuestion("Why does he study ageing?", []);
  assert.match(paper.details, /molecular changes that predict age/);
  assert.match(paper.details, /cannot establish causality/);
  const [software] = notesForQuestion("What is Clocksmith?", []);
  assert.match(software.summary, /packaging the research code behind TimeFlies/);
});

test("Pip leads with the requested ageing research topic", () => {
  const { notesForQuestion } = require(join(compiled, "src/data/pipNotes.js"));
  for (const [question, topic] of [
    ["What is Clocksmith for ageing research?", "clocksmith"],
    ["What is Clocksmith for aging research?", "clocksmith"],
    ["What’s the proposed ageing clock benchmark?", "clock-benchmark"],
    ["How does ageing relate to Alzheimer’s in flies?", "alzheimers"],
    ["What is the published TimeFlies ageing clock?", "timeflies"],
  ]) assert.equal(notesForQuestion(question, [])[0].id, topic, question);
});

test("Pip can identify all six Clocksmith designs within the portfolio lookup limit", () => {
  const { notesForQuestion } = require(join(compiled, "src/data/pipNotes.js"));
  const { clocks, species, modelCount } = require(join(compiled, "src/data/clocksmith.js"));
  const [software] = notesForQuestion("Show me the Clocksmith collection", []);
  assert.equal(Object.keys(species).length, 4);
  assert.equal(clocks.length, 6);
  assert.equal(modelCount, 11);
  assert.ok(software.details.length <= 1350, String(software.details.length));
  for (const clock of clocks) {
    assert.ok(software.details.includes(clock.name));
    assert.ok(software.details.includes(clock.target));
    if (clock.name !== "TimeFlies") assert.equal(notesForQuestion("What is " + clock.name + "?", [])[0].id, "clocksmith");
  }
  assert.match(software.details, /paper held out nuclei.*fly examples hold out libraries/);
  assert.match(software.details, /PeterPan.*11 models.*gene-axis CNN/);
});

test("Clocksmith's sample illustration stays separate from the published TimeFlies result", () => {
  const { notesForQuestion } = require(join(compiled, "src/data/pipNotes.js"));
  const { pipView } = require(join(compiled, "src/data/pipViews.js"));
  const [software] = notesForQuestion("What is Clocksmith?", []);
  assert.equal(software.id, "clocksmith");
  assert.equal(pipView(software.id).link.href, "/research/#clocksmith");
  assert.match(software.summary, /first released it on PyPI/);
  assert.doesNotMatch(software.summary + software.details, /\bv?\d+\.\d+\.\d+\b/);
  assert.doesNotMatch(software.summary + software.details, /in development/i);
  assert.match(software.summary, /open-source Python toolkit for building, interpreting and testing ageing clocks/);
  assert.match(software.summary, /single-cell and single-nucleus RNA sequencing/);
  assert.match(software.details, /pypi\.org\/project\/clocksmith\//);
  assert.match(software.details, /clocksmith\[lab\]/);
  assert.match(software.details, /no fitted weights/);
  assert.match(software.summary, /proposed clock benchmark is a separate research question/);
  assert.match(software.summary, /synthetic/);
  assert.doesNotMatch(software.summary + software.details, /\d+\s*%|F1 score/);
  const [paper] = notesForQuestion("What did TimeFlies report on held-out nuclei?", []);
  assert.equal(paper.id, "timeflies");
  assert.match(paper.summary, /single-cell ageing clock/);
  assert.doesNotMatch(paper.summary + paper.details, /Python package/i);
  assert.match(paper.summary, /paper reports 94\.6% accuracy on held-out nuclei/);
  assert.match(paper.summary, /co-first authors/);
  const question = notesForQuestion("What about Alzheimer’s in flies?", []).find(note => note.id === "alzheimers");
  assert.match(question.summary, /future research question/i);
  assert.match(question.summary, /older or younger/);
  assert.match(question.summary, /Figure 4 .*gene expression/);
});

test("Pip distinguishes independent work and simulated gene rankings from published results", () => {
  const { notesForQuestion } = require(join(compiled, "src/data/pipNotes.js"));
  const { pipView } = require(join(compiled, "src/data/pipViews.js"));
  for (const question of ["What is his current research?", "Does a better ageing clock find better genes?", "Will a cell divide again?"]) {
    const [note] = notesForQuestion(question, []);
    assert.equal(note.id, "current-research");
    assert.match(note.details, /exploratory time-lapse.*distinct from the 2023 SenID/);
  }
  assert.match(pipView("current-research").fact, /four invented scenarios.*cannot establish causality/);
  assert.match(pipView("naturealpha").fact, /scheduling and recovery.*unrelated investigations can continue/);
});

test("Pip uses the synthetic example for a question about the on-page gene comparison", async () => {
  const reply = await runPipTurn({
    question: "Is the gene comparison on this page a published result?",
    scope: "current-research", page: "/research/", history: [],
  }, async step => {
    if (step.tools) {
      assert.equal(step.tool_choice.name, "read_current_section");
      return { text: "", calls: [{ name: "read_current_section", arguments: "{}" }] };
    }
    const [section] = JSON.parse(step.input.split("\nPublished tool results\n")[1]);
    assert.match(section.facts, /Simulated examples only/);
    assert.match(section.facts, /Neural network, Raw counts: 90% accuracy.*2 of 4 trends match/);
    assert.match(section.facts, /Linear model, Raw counts: 85% accuracy.*4 of 4 trends match/);
    return { text: "The numbers are simulated.", calls: [] };
  });
  assert.deepEqual(reply.sourceIds, ["current-research"]);
});
