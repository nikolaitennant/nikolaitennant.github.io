import { execFile, execFileSync, spawn } from "node:child_process";
import { mkdtempSync, rmSync } from "node:fs";
import { createServer } from "node:http";
import { createRequire } from "node:module";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const previewPort = Number(process.env.PORT || 3000);
const origins = new Set([`http://localhost:${previewPort}`, `http://127.0.0.1:${previewPort}`]);
const directory = mkdtempSync(join(tmpdir(), "pip-preview-"));
const executable = join(directory, "pip-model");
process.on("exit", () => rmSync(directory, { recursive: true, force: true }));
execFileSync("swiftc", [fileURLToPath(new URL("./pip-model.swift", import.meta.url)), "-o", executable], { stdio: "inherit" });

const bridge = createServer(async (request, response) => {
  const origin = request.headers.origin;
  if (!origins.has(origin) || request.url !== "/api/chat") {
    response.writeHead(403).end();
    return;
  }
  response.setHeader("Access-Control-Allow-Origin", origin);
  response.setHeader("Access-Control-Allow-Headers", "Content-Type");
  response.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  if (request.method === "OPTIONS") { response.writeHead(204).end(); return; }
  if (request.method !== "POST") { response.writeHead(405).end(); return; }

  try {
    const chunks = [];
    let bytes = 0;
    for await (const chunk of request) {
      bytes += chunk.length;
      if (bytes > 40000) { response.writeHead(413).end(); return; }
      chunks.push(chunk);
    }
    const { instructions, input } = JSON.parse(Buffer.concat(chunks).toString("utf8"));
    if (typeof instructions !== "string" || typeof input !== "string") {
      response.writeHead(400).end();
      return;
    }
    const model = execFile(executable, { timeout: 24000, maxBuffer: 65536 }, (error, answer) => {
      if (response.destroyed) return;
      if (error) { response.writeHead(503).end(); return; }
      response.writeHead(200, { "Content-Type": "application/json" });
      response.end(JSON.stringify({ output_text: answer.trim() }));
    });
    model.stdin.on("error", () => {});
    response.on("close", () => { if (!response.writableEnded) model.kill(); });
    model.stdin.end(JSON.stringify({ instructions, input }));
  } catch {
    if (!response.headersSent) response.writeHead(400);
    response.end();
  }
});

bridge.listen(0, "127.0.0.1", () => {
  const require = createRequire(import.meta.url);
  const server = spawn(process.execPath, [require.resolve("next/dist/bin/next"), "dev", "--hostname", "localhost", "--port", String(previewPort)], {
    stdio: "inherit",
    env: { ...process.env, NEXT_PUBLIC_GHOST_PROXY_URL: `http://127.0.0.1:${bridge.address().port}` },
  });
  for (const signal of ["SIGINT", "SIGTERM"]) process.on(signal, () => server.kill(signal));
  server.on("exit", code => { bridge.close(); process.exit(code ?? 0); });
  console.log("Pip is using the on-device Apple language model for this preview.");
});
