// Fetches the latest Instagram posts at build time (Instagram API with Instagram Login).
//
// Env:
//   INSTAGRAM_TOKEN    long-lived access token of the @team_alpha_bar account (required for live data)
//   RENDER_API_KEY     optional: lets the script store a refreshed token back into Render
//   RENDER_SERVICE_ID  optional: the static site's service id (srv-...), needed with RENDER_API_KEY
//
// Output:
//   src/generated/instagram.json        { updated, posts: [{ code, type, permalink, caption, date, image }] }
//   public/assets/img/ig/<id>.jpg       cover images, served from our own domain (no request to Meta on page load)
//
// Never fails the build: on any problem it writes an empty list and the site falls back to src/data.js.

import { mkdir, writeFile, rm } from "node:fs/promises";

const API = process.env.IG_API_BASE || "https://graph.instagram.com";
const TOKEN = process.env.INSTAGRAM_TOKEN;
const COUNT = 4;
const OUT_JSON = new URL("../src/generated/instagram.json", import.meta.url);
const IMG_DIR = new URL("../public/assets/img/ig/", import.meta.url);

const log = (...a) => console.log("[instagram]", ...a);

async function write(posts) {
  await mkdir(new URL("./", OUT_JSON), { recursive: true });
  await writeFile(OUT_JSON, JSON.stringify({ updated: new Date().toISOString(), posts }, null, 2) + "\n");
}

async function getJson(url) {
  const res = await fetch(url);
  const body = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(`${res.status} ${body?.error?.message || res.statusText}`);
  return body;
}

/** Long-lived tokens last 60 days; refreshing (allowed once the token is 24h old) resets that. */
async function refreshToken() {
  try {
    const r = await getJson(`${API}/refresh_access_token?grant_type=ig_refresh_token&access_token=${TOKEN}`);
    log(`token refreshed, valid for ${Math.round(r.expires_in / 86400)} more days`);
    if (r.access_token && r.access_token !== TOKEN) await storeToken(r.access_token);
  } catch (e) {
    log("token refresh skipped:", e.message); // e.g. token younger than 24h; not fatal
  }
}

/** If Instagram issued a new token string, save it in Render so the next build uses it. */
async function storeToken(token) {
  const { RENDER_API_KEY: key, RENDER_SERVICE_ID: id } = process.env;
  if (!key || !id) {
    log("WARNING: Instagram returned a new token. Set RENDER_API_KEY and RENDER_SERVICE_ID to store it automatically.");
    return;
  }
  const res = await fetch(`https://api.render.com/v1/services/${id}/env-vars/INSTAGRAM_TOKEN`, {
    method: "PUT",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({ value: token }),
  });
  log(res.ok ? "new token saved in Render" : `could not save new token in Render (${res.status})`);
}

function toPost(m) {
  const code = m.permalink?.match(/\/(?:p|reel|tv)\/([A-Za-z0-9_-]+)/)?.[1];
  const isVideo = m.media_type === "VIDEO" || /\/reel\//.test(m.permalink || "");
  return {
    id: m.id,
    code,
    type: isVideo ? "Reel" : "Beitrag",
    permalink: m.permalink,
    caption: (m.caption || "").split("\n")[0].slice(0, 160),
    date: m.timestamp,
    src: isVideo ? m.thumbnail_url : m.media_url,
  };
}

async function download(post) {
  if (!post.src) return null;
  const res = await fetch(post.src);
  if (!res.ok) return null;
  const file = `${post.id}.jpg`;
  await writeFile(new URL(file, IMG_DIR), Buffer.from(await res.arrayBuffer()));
  return `/assets/img/ig/${file}`;
}

async function main() {
  if (!TOKEN) {
    log("INSTAGRAM_TOKEN not set, using the manual list in src/data.js");
    return write([]);
  }
  try {
    await refreshToken();
    const fields = "id,caption,media_type,media_url,thumbnail_url,permalink,timestamp";
    const { data = [] } = await getJson(`${API}/me/media?fields=${fields}&limit=${COUNT}&access_token=${TOKEN}`);
    const posts = data.map(toPost).filter((p) => p.code).slice(0, COUNT);

    await rm(IMG_DIR, { recursive: true, force: true });
    await mkdir(IMG_DIR, { recursive: true });
    for (const p of posts) {
      p.image = await download(p).catch(() => null);
      delete p.src;
      delete p.id;
    }
    await write(posts);
    log(`${posts.length} posts saved, newest from ${posts[0]?.date ?? "-"}`);
  } catch (e) {
    log("could not load posts, using the manual list in src/data.js:", e.message);
    await write([]);
  }
}

await main();
