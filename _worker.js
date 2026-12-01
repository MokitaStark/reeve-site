// Cloudflare Pages Edge Worker (_worker.js) for https://usereeve.si
// Live-proxies GitHub Releases version, official plugin registry, new plugin assets,
// and plugin contributors from Cloudflare's edge with caching & zero client-side rate limits.

const RELEASE_REPO = "MokitaStark/reeve-releases";
const PLUGINS_REPO = "MokitaStark/reeve-plugins";
const UA = "ReeveWebsite/1.0 (+https://usereeve.si)";

const PLUGIN_ID_RE = /^[a-z0-9][a-z0-9_-]{0,63}$/;
const ALLOWED_PLUGIN_FILES = {
  "icon.svg": "image/svg+xml; charset=utf-8",
  "reeve.plugin.json": "application/json; charset=utf-8",
  "locale/zh.json": "application/json; charset=utf-8",
  "locale/en.json": "application/json; charset=utf-8",
  "docs/DETAIL.md": "text/markdown; charset=utf-8",
  "previews/panel.svg": "image/svg+xml; charset=utf-8"
};

const FALLBACK_CONTRIBUTORS = [
  {
    login: "MokitaStark",
    avatarUrl: "https://avatars.githubusercontent.com/u/29447810?v=4&s=96",
    profileUrl: "https://github.com/MokitaStark",
    contributions: 12,
    maintainer: true,
    firstCommitAt: "2026-11-16T03:17:49Z",
    lastCommitAt: "2026-12-01T05:02:03Z"
  }
];

const FALLBACK_TIMELINE = [
  { date: "2026-11-16T03:17:49Z", version: "0.1.018", login: "MokitaStark", message: "init core official plugins" },
  { date: "2026-11-28T07:03:25Z", version: "0.1.021", login: "MokitaStark", message: "chore: initialize reeve-plugins repository" },
  { date: "2026-11-28T15:52:11Z", version: "0.1.025", login: "MokitaStark", message: "chore: sync official plugins from reeve v0.1.025" },
  { date: "2026-11-30T05:10:49Z", version: "0.1.027", login: "MokitaStark", message: "chore: sync official plugins from reeve v0.1.027" },
  { date: "2026-11-30T12:17:17Z", version: "0.1.028", login: "MokitaStark", message: "chore: sync official plugins from reeve v0.1.028" },
  { date: "2026-12-01T05:02:03Z", version: "0.1.030", login: "MokitaStark", message: "chore: sync official plugins from reeve v0.1.030" }
];

function jsonResponse(payload, status = 200, cacheControl = "public, max-age=300, stale-while-revalidate=600") {
  return new Response(JSON.stringify(payload), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": cacheControl,
      "Access-Control-Allow-Origin": "*"
    }
  });
}

function normalizeVersion(raw) {
  const m = String(raw || "").trim().match(/(\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?)/);
  return m ? m[1] : "";
}

async function handleLatestRelease() {
  const headers = { "User-Agent": UA };
  let version = "";
  let publishedAt = null;

  // 1. Primary: static update-darwin-arm64.json (zero GitHub REST API rate limit)
  try {
    const resp = await fetch(
      `https://github.com/${RELEASE_REPO}/releases/latest/download/update-darwin-arm64.json`,
      { headers, cf: { cacheTtl: 300, cacheEverything: true } }
    );
    if (resp.ok) {
      const data = await resp.json();
      version = normalizeVersion(data.version || data.tag || data.tag_name);
      publishedAt = data.publishedAt || data.published_at || data.releasedAt || null;
    }
  } catch {
    // Fall through
  }

  // 2. Fallback: HTTP 302 Location of /releases/latest (also zero API rate limit)
  if (!version) {
    try {
      const resp = await fetch(`https://github.com/${RELEASE_REPO}/releases/latest`, {
        method: "HEAD",
        redirect: "manual",
        headers
      });
      version = normalizeVersion(resp.headers.get("location") || "");
    } catch {
      // Fall through
    }
  }

  // 3. Final fallback: GitHub Releases REST API
  if (!version) {
    try {
      const resp = await fetch(`https://api.github.com/repos/${RELEASE_REPO}/releases/latest`, {
        headers: { ...headers, Accept: "application/vnd.github+json" },
        cf: { cacheTtl: 300, cacheEverything: true }
      });
      if (resp.ok) {
        const data = await resp.json();
        version = normalizeVersion(data.tag_name || data.name);
        publishedAt = data.published_at || null;
      }
    } catch {
      // Handled below
    }
  }

  if (!version) {
    return jsonResponse({ error: "Unable to resolve latest release from GitHub" }, 502, "no-store");
  }

  const tag = `desktop-v${version}`;
  const base = `https://github.com/${RELEASE_REPO}/releases/download/${tag}`;
  const files = {
    mac: `reeve-${version}-arm64.dmg`,
    winX64: `reeve-setup-${version}-amd64.exe`,
    winArm64: `reeve-setup-${version}-arm64.exe`,
    linux: `reeve-${version}-linux-amd64.tar.gz`
  };

  return jsonResponse({
    repo: RELEASE_REPO,
    version,
    tag,
    publishedAt,
    releaseUrl: `https://github.com/${RELEASE_REPO}/releases/tag/${tag}`,
    files,
    downloads: {
      mac: `${base}/${files.mac}`,
      winX64: `${base}/${files.winX64}`,
      winArm64: `${base}/${files.winArm64}`,
      linux: `${base}/${files.linux}`
    }
  });
}

async function handlePluginsRegistry() {
  try {
    const resp = await fetch(
      `https://raw.githubusercontent.com/${PLUGINS_REPO}/main/registry.json`,
      {
        headers: { "User-Agent": UA, Accept: "application/json" },
        cf: { cacheTtl: 300, cacheEverything: true }
      }
    );
    if (!resp.ok) {
      return jsonResponse({ error: `Upstream GitHub returned ${resp.status}` }, 502, "no-store");
    }
    const data = await resp.json();
    const plugins = Array.isArray(data && data.plugins) ? data.plugins : [];
    const total = plugins.length;
    const themes = plugins.filter((p) => p && p.kind === "theme").length;
    const tools = Math.max(0, total - themes);

    return jsonResponse({
      source: PLUGINS_REPO,
      updatedAt: (data && data.updatedAt) || null,
      total,
      tools,
      themes,
      plugins
    });
  } catch (err) {
    return jsonResponse({ error: "Failed to fetch official plugin registry", detail: String(err) }, 502, "no-store");
  }
}

async function handlePluginAsset(url) {
  const id = (url.searchParams.get("id") || "").trim();
  const file = (url.searchParams.get("file") || "").trim();

  if (!PLUGIN_ID_RE.test(id) || !Object.prototype.hasOwnProperty.call(ALLOWED_PLUGIN_FILES, file)) {
    return jsonResponse({ error: "Invalid plugin id or file" }, 400, "no-store");
  }

  try {
    const resp = await fetch(`https://raw.githubusercontent.com/${PLUGINS_REPO}/main/${id}/${file}`, {
      headers: { "User-Agent": UA },
      cf: { cacheTtl: 1800, cacheEverything: true }
    });
    if (!resp.ok) {
      return jsonResponse({ error: `Upstream returned ${resp.status}` }, resp.status === 404 ? 404 : 502, "no-store");
    }
    const body = await resp.text();
    return new Response(body, {
      status: 200,
      headers: {
        "Content-Type": ALLOWED_PLUGIN_FILES[file],
        "Cache-Control": "public, max-age=1800, stale-while-revalidate=3600",
        "X-Content-Type-Options": "nosniff"
      }
    });
  } catch (err) {
    return jsonResponse({ error: "Upstream fetch failed", detail: String(err) }, 502, "no-store");
  }
}

function appendAvatarSize(url, size = 96) {
  if (!url) return "";
  try {
    const u = new URL(url);
    if (!u.searchParams.has("s")) u.searchParams.set("s", String(size));
    return u.toString();
  } catch {
    return url;
  }
}

function parseLastPageFromLink(linkHeader) {
  if (!linkHeader) return 1;
  const m = linkHeader.match(/[?&]page=(\d+)[^>]*>;\s*rel="last"/);
  return m ? Math.max(1, parseInt(m[1], 10)) : 1;
}

async function handleContributors() {
  const ghHeaders = { "User-Agent": UA, Accept: "application/vnd.github+json" };
  try {
    const [contribResp, commitsResp] = await Promise.all([
      fetch(`https://api.github.com/repos/${PLUGINS_REPO}/contributors?per_page=100`, {
        headers: ghHeaders,
        cf: { cacheTtl: 900, cacheEverything: true }
      }),
      fetch(`https://api.github.com/repos/${PLUGINS_REPO}/commits?per_page=100`, {
        headers: ghHeaders,
        cf: { cacheTtl: 900, cacheEverything: true }
      }).catch(() => null)
    ]);

    if (!contribResp.ok) {
      return jsonResponse(
        {
          source: "fallback",
          totalCount: FALLBACK_CONTRIBUTORS.length,
          contributors: FALLBACK_CONTRIBUTORS,
          timeline: FALLBACK_TIMELINE
        },
        200,
        "public, max-age=300"
      );
    }

    const raw = await contribResp.json();
    const lastPage = parseLastPageFromLink(contribResp.headers.get("link") || "");

    const firstSeenByLogin = new Map();
    const lastSeenByLogin = new Map();
    const timeline = [];

    if (commitsResp && commitsResp.ok) {
      const commitsRaw = await commitsResp.json();
      if (Array.isArray(commitsRaw)) {
        // GitHub returns newest-first; iterate oldest-first to build chronological timeline
        for (let i = commitsRaw.length - 1; i >= 0; i--) {
          const c = commitsRaw[i];
          if (!c || !c.commit) continue;
          const date = (c.commit.author && c.commit.author.date) || (c.commit.committer && c.commit.committer.date) || "";
          const login = (c.author && c.author.login) || (c.committer && c.committer.login) || "";
          const msg = String(c.commit.message || "").split("\n")[0].trim();
          const ver = normalizeVersion(msg);
          if (login && date) {
            const key = login.toLowerCase();
            if (!firstSeenByLogin.has(key)) firstSeenByLogin.set(key, date);
            lastSeenByLogin.set(key, date);
          }
          if (date) {
            timeline.push({ date, version: ver || "", login, message: msg });
          }
        }
      }
    }

    const list = Array.isArray(raw)
      ? raw
          .filter((item) => item && item.login && item.type !== "Bot" && !String(item.login).endsWith("[bot]"))
          .map((item) => {
            const key = item.login.toLowerCase();
            const isMaintainer = key === "mokitastark";
            return {
              login: item.login,
              avatarUrl: appendAvatarSize(item.avatar_url || "", 96),
              profileUrl: item.html_url || `https://github.com/${encodeURIComponent(item.login)}`,
              contributions: Number(item.contributions) || 0,
              maintainer: isMaintainer,
              firstCommitAt: isMaintainer
                ? "2026-11-16T03:17:49Z"
                : firstSeenByLogin.get(key) || (timeline[0] && timeline[0].date) || "2026-11-28T07:03:25Z",
              lastCommitAt: lastSeenByLogin.get(key) || (timeline[timeline.length - 1] && timeline[timeline.length - 1].date) || ""
            };
          })
      : [];

    // Chronological order (earliest firstCommitAt first; maintainer leads on tie)
    list.sort((a, b) => {
      if (a.maintainer !== b.maintainer) return a.maintainer ? -1 : 1;
      const ta = Date.parse(a.firstCommitAt || "") || 0;
      const tb = Date.parse(b.firstCommitAt || "") || 0;
      if (ta !== tb) return ta - tb;
      return b.contributions - a.contributions;
    });

    const finalList = list.length ? list : FALLBACK_CONTRIBUTORS;
    const totalCount = lastPage > 1 ? Math.max(finalList.length, (lastPage - 1) * 100 + 1) : finalList.length;

    return jsonResponse(
      {
        source: PLUGINS_REPO,
        totalCount,
        contributors: finalList,
        timeline: timeline.length ? timeline : FALLBACK_TIMELINE
      },
      200,
      "public, max-age=900, stale-while-revalidate=1800"
    );
  } catch {
    return jsonResponse(
      {
        source: "fallback",
        totalCount: FALLBACK_CONTRIBUTORS.length,
        contributors: FALLBACK_CONTRIBUTORS,
        timeline: FALLBACK_TIMELINE
      },
      200,
      "public, max-age=300"
    );
  }
}

const BOT_UA_RE =
  /bot|crawl|spider|slurp|mediapartners|facebookexternalhit|twitterbot|linkedinbot|discordbot|slackbot|telegrambot|whatsapp|micromessenger|applebot|bingpreview|embedly|pinterest|curl|wget|python-requests|go-http-client|headless/i;

const EN_PAGE_TO_ZH = {
  "/": "/zh/",
  "/index.html": "/zh/",
  "/harness": "/zh/harness",
  "/harness.html": "/zh/harness",
  "/plugins": "/zh/plugins",
  "/plugins.html": "/zh/plugins",
  "/docs": "/zh/docs",
  "/docs.html": "/zh/docs",
  "/download": "/zh/download",
  "/download.html": "/zh/download"
};

function readCookie(cookieHeader, name) {
  if (!cookieHeader) return "";
  const parts = cookieHeader.split(";");
  for (let i = 0; i < parts.length; i++) {
    const eq = parts[i].indexOf("=");
    if (eq === -1) continue;
    const k = parts[i].slice(0, eq).trim();
    if (k === name) return decodeURIComponent(parts[i].slice(eq + 1).trim());
  }
  return "";
}

function prefersChinese(acceptLang) {
  if (!acceptLang) return false;
  const entries = acceptLang
    .split(",")
    .map((part, idx) => {
      const [rawTag, ...params] = part.trim().split(";");
      const tag = (rawTag || "").trim().toLowerCase();
      let q = 1;
      for (const p of params) {
        const m = p.trim().match(/^q=([0-9.]+)$/i);
        if (m) q = Number(m[1]) || 0;
      }
      return { tag, q, idx };
    })
    .filter((e) => e.tag && e.q > 0)
    .sort((a, b) => b.q - a.q || a.idx - b.idx);

  for (const e of entries) {
    if (e.tag === "zh" || e.tag.startsWith("zh-")) return true;
    if (e.tag === "en" || e.tag.startsWith("en-")) return false;
  }
  return false;
}

function withHtmlLocaleHeaders(resp, contentLang, addVary) {
  const ct = resp.headers.get("content-type") || "";
  if (!ct.includes("text/html")) return resp;
  const headers = new Headers(resp.headers);
  headers.set("Content-Language", contentLang);
  if (addVary) {
    const prevVary = headers.get("Vary");
    headers.set("Vary", prevVary ? `${prevVary}, Accept-Language, Cookie` : "Accept-Language, Cookie");
  }
  return new Response(resp.body, {
    status: resp.status,
    statusText: resp.statusText,
    headers
  });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const pathname = url.pathname;

    // Protect source templates and build scripts from public access
    if (
      pathname === "/templates" ||
      pathname.startsWith("/templates/") ||
      pathname === "/scripts" ||
      pathname.startsWith("/scripts/")
    ) {
      return new Response("Not Found", { status: 404 });
    }

    if (request.method === "GET") {
      if (pathname === "/api/latest-release") return handleLatestRelease();
      if (pathname === "/api/plugins-registry") return handlePluginsRegistry();
      if (pathname === "/api/plugin-asset") return handlePluginAsset(url);
      if (pathname === "/api/contributors") return handleContributors();
    }

    // Multilingual subpath routing on HTML GET/HEAD requests
    if (request.method === "GET" || request.method === "HEAD") {
      // 1. Explicit Chinese subpath: always serve Chinese, never redirect away
      if (pathname === "/zh" || pathname.startsWith("/zh/")) {
        const resp = await env.ASSETS.fetch(request);
        return withHtmlLocaleHeaders(resp, "zh-Hans", false);
      }

      // 2. Default English root pages: respect explicit cookie first, else Accept-Language for non-bot visitors
      const zhTarget = EN_PAGE_TO_ZH[pathname];
      if (zhTarget) {
        const ua = request.headers.get("user-agent") || "";
        const isBot = BOT_UA_RE.test(ua);
        if (!isBot) {
          const langCookie = readCookie(request.headers.get("cookie") || "", "reeve_lang");
          const shouldGoZh =
            langCookie === "zh" || (!langCookie && prefersChinese(request.headers.get("accept-language") || ""));
          if (shouldGoZh) {
            return new Response(null, {
              status: 302,
              headers: {
                Location: `${zhTarget}${url.search}`,
                Vary: "Accept-Language, Cookie",
                "Cache-Control": "private, no-store"
              }
            });
          }
        }
        const resp = await env.ASSETS.fetch(request);
        return withHtmlLocaleHeaders(resp, "en", true);
      }
    }

    return env.ASSETS.fetch(request);
  }
};
