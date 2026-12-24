#!/usr/bin/env node
// Scout's door to the owner's Solo OS dashboard. Requests are signed with the dashboard's
// API_SECRET_KEY from the checkout's ignored .env.local. The key is never printed.
//
// Options: --home <home id from ~/.solo-os/homes.json>
//   (or --repo <dashboard checkout> --base <dashboard_url> to override)
//
//   home                                   show this home's dashboard checkout and URL
//   memory-search --q <words> [--kind <k>] [--limit <n>]   search the owner's Memory (free)
import { createHmac } from "node:crypto";
import { existsSync, readFileSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";

const opt = (name) => { const i = process.argv.indexOf(`--${name}`); return i >= 0 ? process.argv[i + 1] : undefined; };
const [command, key] = process.argv.slice(2);
const fail = (msg) => { console.error(msg); process.exit(1); };

let repo = opt("repo"), base = opt("base");
const homeId = opt("home");
if (homeId) {
  const recPath = join(homedir(), ".solo-os", "homes.json");
  if (!existsSync(recPath)) fail(`No records at ${recPath}. Ask Fern.`);
  const home = JSON.parse(readFileSync(recPath, "utf8")).homes?.[homeId];
  if (!home) fail(`No home ${homeId} in ${recPath}. Pick this owner's home id; never another client's.`);
  repo ??= home.dashboard_checkout; base ??= home.dashboard_url;
}
if (!repo || !base) fail("Need --home <id> (with dashboard_checkout and dashboard_url recorded) or --repo and --base. Ask Fern for missing records.");
base = base.replace(/\/$/, "");
if (command === "home") { console.log(JSON.stringify({ repo, base })); process.exit(0); }

const env = {};
const envPath = join(repo, ".env.local");
if (existsSync(envPath)) for (const line of readFileSync(envPath, "utf8").split(/\r?\n/)) {
  const m = line.match(/^([A-Z][A-Z0-9_]*)=(.*)$/); if (m) env[m[1]] = m[2].trim().replace(/^['"]|['"]$/g, "");
}
const apiKey = env.API_SECRET_KEY, secret = env.API_REQUEST_SIGNING_SECRET || apiKey;
if (!apiKey) fail(`API_SECRET_KEY is not in ${envPath}. Ask Fern.`);

async function api(method, path, body) {
  const text = body === undefined ? "" : JSON.stringify(body);
  const ts = String(Math.floor(Date.now() / 1000));
  const pathname = path.split("?")[0];
  const sig = createHmac("sha256", secret).update(`${method}:${pathname}:${ts}:${text}`).digest("hex");
  const res = await fetch(`${base}${path}`, { method, body: text || undefined, headers: {
    "content-type": "application/json", "user-agent": "Solo-OS-Scout/1.0", "x-api-key": apiKey, "x-timestamp": ts, "x-signature": sig } });
  const json = await res.json().catch(() => ({}));
  if (!res.ok) {
    const e = new Error(`${method} ${pathname} returned ${res.status}: ${json.error || JSON.stringify(json)}`); e.status = res.status; throw e;
  }
  return json;
}

const out = (v) => console.log(JSON.stringify(v, null, 2));

try {
  if (command === "memory-search") {
    const q = opt("q"); if (!q) fail("memory-search needs --q");
    const p = new URLSearchParams({ q }); if (opt("kind")) p.set("kind", opt("kind")); if (opt("limit")) p.set("limit", opt("limit"));
    out(await api("GET", `/api/memory/search?${p}`));
  } else {
    fail("commands: home | memory-search (see the top of this file)");
  }
} catch (e) { fail(e.message); }
