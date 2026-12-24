#!/usr/bin/env node
// Ruby's door to the owner's Solo OS dashboard. Requests are signed with the dashboard's
// API_SECRET_KEY from the checkout's ignored .env.local. The key is never printed.
//
// Options: --home <home id from ~/.solo-os/homes.json>
//   (or --repo <dashboard checkout> --base <dashboard_url> to override)
//
//   home                                         show this home's dashboard checkout and URL
//   youtube-on                                   switch on the YouTube page in the dashboard menu (first step at hire)
//   brand-get                                    print the live Brand Playbook (Scout's, from the Brand page)
//   playbook-get                                 print the YouTube Playbook (markdown) from YouTube > Playbook
//   playbook-put --file <playbook.md>            replace the YouTube Playbook with this file, then read it back
//   videos                                       list the cards on YouTube > Videos (id, stage, title)
//   video-add --title <t> [--notes <file>] [--stage idea]   add a card; prints its id
//   video-get --id <card id>                     print one card (title, stage, notes, studio)
//   video-notes --id <card id> --file <text file> [--was <text file>]
//                                                replace that card's notes (keep the owner's own notes in
//                                                the file), then read it back. --was: the notes as they were
//                                                when you started your edit. If the card says something else
//                                                by now, nothing is saved. Always pass it.
//   video-save --id <card id> --tool <titles|hook|description> --file <text file>
//                                                save a result into that card's studio, then read it back
//   link --video <card id> --title <t> --role focus|offer --destination <url> [--slug <short-name>]
//                                                the tracking link for that video and call to action
//                                                (asking again returns the same link). --slug picks a short
//                                                name ("offer"); an older link for that video and role is
//                                                hidden and keeps working.
//   links [--video <card id>]                    tracking links with their clicks, contacts and sales
//   performance                                  every video's numbers (YouTube > Analytics)
//   performance-upload --file <Table data.csv>   add YouTube Studio's file for the title click rate
//   memory-search --q <words> [--kind <k>] [--limit <n>]   search the owner's Memory
import { createHmac, randomUUID } from "node:crypto";
import { existsSync, readFileSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";

const opt = (name) => { const i = process.argv.indexOf(`--${name}`); return i >= 0 ? process.argv[i + 1] : undefined; };
const [command] = process.argv.slice(2);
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
    "content-type": "application/json", "user-agent": "Solo-OS-Ruby/1.0", "x-api-key": apiKey, "x-timestamp": ts, "x-signature": sig } });
  const json = await res.json().catch(() => ({}));
  if (!res.ok) {
    const hint = res.status === 404 ? " (an older dashboard? Ask Fern to update Solo OS to 1.1.0 or newer)" : "";
    const e = new Error(`${method} ${pathname} returned ${res.status}: ${json.error || JSON.stringify(json)}${hint}`); e.status = res.status; e.body = json; throw e;
  }
  return json;
}

const out = (v) => console.log(typeof v === "string" ? v : JSON.stringify(v, null, 2));
const need = (name) => opt(name) ?? fail(`${command} needs --${name}`);
const readFile = (p) => { if (!existsSync(p)) fail(`No file at ${p}`); return readFileSync(p, "utf8"); };
const STAGES = ["idea", "filming", "editing", "thumbnail", "ready", "published"];
const TOOLS = ["titles", "hook", "description"];

const asLongform = (data) => (data && Array.isArray(data.cards) ? data : { version: 1, cards: [] });

async function getLongform() {
  return asLongform((await api("GET", "/api/solo/docs/longform")).data);
}

// Change the newest list of videos and save it. If somebody (the owner, in their dashboard) saves in
// between, nothing is written: the change is made again on top of their version. An older dashboard
// sends no rev; then it saves the way it always did.
async function changeLongform(change) {
  let found = await api("GET", "/api/solo/docs/longform");
  for (let tries = 0; ; tries++) {
    const data = change(asLongform(found.data));
    try {
      return await api("PUT", "/api/solo/docs/longform", { data, ...(found.rev === undefined ? {} : { base: found.rev }) });
    } catch (e) {
      if (e.status !== 409 || tries === 5) throw e;
      found = e.body;
    }
  }
}

try {
  if (command === "youtube-on") {
    // The page ships hidden; this turns its menu item on. Other menu choices are kept as they are.
    const { data } = await api("GET", "/api/solo/docs/nav");
    const modules = { ...((data && data.modules) || {}), youtube: true };
    await api("PUT", "/api/solo/docs/nav", { data: { ...(data || {}), modules } });
    const back = (await api("GET", "/api/solo/docs/nav")).data;
    if (!back?.modules?.youtube) fail("The YouTube page did not switch on. Ask Fern.");
    out({ on: true, page: `${base}/youtube` });
  } else if (command === "brand-get") {
    const res = await api("GET", "/api/brand/playbooks");
    const current = res.current ?? null;
    out(current ? (current.playbook ?? current) : "(empty: no Brand Playbook published yet)");
  } else if (command === "playbook-get") {
    const { data } = await api("GET", "/api/solo/docs/youtube-playbook");
    out(data?.markdown ? data.markdown : "(empty: no YouTube Playbook saved yet)");
  } else if (command === "playbook-put") {
    const markdown = readFile(need("file")).trim();
    if (!markdown) fail("The file is empty. Nothing saved.");
    await api("PUT", "/api/solo/docs/youtube-playbook", { data: { markdown, updatedAt: new Date().toISOString() } });
    const { data } = await api("GET", "/api/solo/docs/youtube-playbook");
    if (data?.markdown !== markdown) fail("Saved, but the read-back does not match. Do not tell the owner it is saved.");
    out({ saved: true, characters: markdown.length, page: `${base}/youtube/playbook` });
  } else if (command === "videos") {
    const doc = await getLongform();
    out(doc.cards.map((c) => ({ id: c.id, stage: c.stage, title: c.title, has: Object.keys(c.studio ?? {}) })));
  } else if (command === "video-add") {
    const title = need("title"), stage = opt("stage") ?? "idea";
    if (!STAGES.includes(stage)) fail(`--stage must be one of ${STAGES.join(", ")}`);
    const now = new Date().toISOString();
    const card = { id: randomUUID(), title, notes: opt("notes") ? readFile(opt("notes")) : "", stage, targetDate: null, link: "", createdAt: now, updatedAt: now };
    await changeLongform((doc) => ({ ...doc, cards: [card, ...doc.cards] }));
    const back = await getLongform();
    if (!back.cards.some((c) => c.id === card.id)) fail("The card did not save. Do not tell the owner it is saved.");
    out({ saved: true, id: card.id, page: `${base}/youtube` });
  } else if (command === "video-get") {
    const id = need("id");
    const card = (await getLongform()).cards.find((c) => c.id === id) ?? fail(`No card ${id}. Run "videos" to see the ids.`);
    out(card);
  } else if (command === "video-notes") {
    const id = need("id"), notes = readFile(need("file")).trim();
    let before = opt("was") === undefined ? undefined : readFile(opt("was")).trim();
    await changeLongform((doc) => {
      const card = doc.cards.find((c) => c.id === id) ?? fail(`No card ${id}. Run "videos" to see the ids.`);
      // This file replaces all the notes, so never put it on top of words saved since we read the card.
      before ??= card.notes.trim();
      if (card.notes.trim() !== before) fail("The notes in the card are not the ones you started from. Nothing saved. Run video-get, put their change in your file, then save again.");
      return { ...doc, cards: doc.cards.map((c) => (c.id === id ? { ...c, notes, updatedAt: new Date().toISOString() } : c)) };
    });
    const back = (await getLongform()).cards.find((c) => c.id === id);
    if (back?.notes !== notes) fail("Saved, but the read-back does not match. Do not tell the owner it is saved.");
    out({ saved: true, id, characters: notes.length, page: `${base}/youtube` });
  } else if (command === "video-save") {
    const id = need("id"), tool = need("tool"), text = readFile(need("file")).trim();
    if (!TOOLS.includes(tool)) fail(`--tool must be one of ${TOOLS.join(", ")}`);
    await changeLongform((doc) => {
      const card = doc.cards.find((c) => c.id === id) ?? fail(`No card ${id}. Run "videos" to see the ids.`);
      // Titles keep a list of options; a description or hook is one piece of text, so the new one replaces the old.
      const keep = tool === "titles" ? ((card.studio ?? {})[tool] ?? []).filter((t) => t !== text) : [];
      const studio = { ...(card.studio ?? {}), [tool]: [text, ...keep] };
      return { ...doc, cards: doc.cards.map((c) => (c.id === id ? { ...c, studio, updatedAt: new Date().toISOString() } : c)) };
    });
    const back = (await getLongform()).cards.find((c) => c.id === id);
    if (back?.studio?.[tool]?.[0] !== text) fail("Saved, but the read-back does not match. Do not tell the owner it is saved.");
    out({ saved: true, id, tool, page: `${base}/youtube` });
  } else if (command === "link") {
    const role = need("role");
    if (role !== "focus" && role !== "offer") fail("--role must be focus or offer");
    out(await api("POST", "/api/tracking-links", { video_key: need("video"), video_title: need("title"), role, destination: need("destination"), ...(opt("slug") ? { slug: opt("slug") } : {}) }));
  } else if (command === "links") {
    const p = new URLSearchParams(); if (opt("video")) p.set("video_key", opt("video"));
    out(await api("GET", `/api/tracking-links${p.size ? `?${p}` : ""}`));
  } else if (command === "performance") {
    out(await api("GET", "/api/video-performance"));
  } else if (command === "performance-upload") {
    out(await api("POST", "/api/video-performance", { csv: readFile(need("file")) }));
  } else if (command === "memory-search") {
    const q = need("q");
    const p = new URLSearchParams({ q }); if (opt("kind")) p.set("kind", opt("kind")); if (opt("limit")) p.set("limit", opt("limit"));
    out(await api("GET", `/api/memory/search?${p}`));
  } else {
    fail("commands: home | brand-get | playbook-get | playbook-put | videos | video-add | video-get | video-notes | video-save | link | links | performance | performance-upload | memory-search (see the top of this file)");
  }
} catch (e) { fail(e.message); }
