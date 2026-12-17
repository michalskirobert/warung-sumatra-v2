import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { once } from "node:events";
import { setTimeout as sleep } from "node:timers/promises";
import { createServer } from "node:net";

const reserve = createServer();
reserve.listen(0, "127.0.0.1");
await once(reserve, "listening");
const port = reserve.address().port;
await new Promise((resolve) => reserve.close(resolve));

const origin = `http://127.0.0.1:${port}`;
const server = spawn(process.execPath, ["node_modules/next/dist/bin/next", "start", "--hostname", "127.0.0.1", "--port", String(port)], {
  stdio: ["ignore", "pipe", "pipe"],
  env: { ...process.env, NEXT_TELEMETRY_DISABLED: "1" },
});
let logs = "";
server.stdout.on("data", (chunk) => { logs = (logs + chunk).slice(-6000); });
server.stderr.on("data", (chunk) => { logs = (logs + chunk).slice(-6000); });
const exited = once(server, "exit");

async function request(path, acceptLanguage, cookie) {
  const headers = { "Accept-Language": acceptLanguage };
  if (cookie) headers.Cookie = cookie;
  const response = await fetch(origin + path, { headers, signal: AbortSignal.timeout(15000), cache: "no-store" });
  assert.equal(response.status, 200, path);
  const html = await response.text();
  return html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "").replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, "");
}

const cases = [
  ["pl-PL,pl;q=0.9", "pl", ["Smak, który", "Wybierz swój", "Dania z charakterem"]],
  ["en-US,en;q=0.9", "en", ["A taste that", "Choose your", "Dishes with character"]],
  ["id-ID,id;q=0.9,en;q=0.8", "id", ["Cita rasa yang", "Pilih", "Hidangan penuh karakter"]],
  ["de-DE,de;q=0.9", "pl", ["Smak, który", "Wybierz swój", "Dania z charakterem"]],
];

try {
  let ready = false;
  for (let attempt = 0; attempt < 60; attempt++) {
    if (server.exitCode !== null) throw new Error("Next server exited: " + logs);
    try {
      const response = await fetch(origin + "/robots.txt", { signal: AbortSignal.timeout(1000) });
      if (response.ok) { ready = true; break; }
    } catch { /* Server has not started yet. */ }
    await sleep(250);
  }
  assert.ok(ready, "Next server did not start: " + logs);
  const paths = ["/", "/menu", "/menu/druk"];
  for (const [language, expected, phrases] of cases) {
    for (const [index, path] of paths.entries()) {
      const html = await request(path, language);
      assert.match(html, new RegExp(`<html[^>]+lang="${expected}"`), path + " language");
      assert.ok(html.includes(phrases[index]), path + " translated content: " + phrases[index]);
      if (path !== "/") assert.ok(html.includes("40 zł") && html.includes("46 zł"), path + " shared prices");
      console.log(`PASS ${language} → ${expected} ${path}`);
    }
  }
  for (const path of paths) {
    const html = await request(path, "en-US,en;q=0.9", "ws-language=id");
    assert.match(html, /<html[^>]+lang="id"/, "Explicit preference overrides browser language");
    console.log(`PASS cookie overrides Accept-Language ${path}`);
  }
} catch (error) {
  console.error(logs);
  throw error;
} finally {
  if (server.exitCode === null) server.kill("SIGTERM");
  await exited;
}
