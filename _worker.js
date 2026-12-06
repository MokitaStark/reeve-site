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
    lastCommitAt: "2026-12-06T13:40:47Z"
  }
];

const FALLBACK_TIMELINE = [
  { date: "2026-11-16T03:17:49Z", version: "0.1.018", login: "MokitaStark", message: "init core official plugins" },
  { date: "2026-11-28T07:03:25Z", version: "0.1.021", login: "MokitaStark", message: "chore: initialize reeve-plugins repository" },
  { date: "2026-11-28T15:52:11Z", version: "0.1.025", login: "MokitaStark", message: "chore: sync official plugins from reeve v0.1.025" },
  { date: "2026-11-30T05:10:49Z", version: "0.1.027", login: "MokitaStark", message: "chore: sync official plugins from reeve v0.1.027" },
  { date: "2026-11-30T12:17:17Z", version: "0.1.028", login: "MokitaStark", message: "chore: sync official plugins from reeve v0.1.028" },
  { date: "2026-12-01T05:02:03Z", version: "0.1.030", login: "MokitaStark", message: "chore: sync official plugins from reeve v0.1.030" },
  { date: "2026-12-06T13:40:47Z", version: "0.1.050", login: "MokitaStark", message: "chore: sync official plugins from reeve v0.1.050" }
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
    giteeReleaseUrl: `https://gitee.com/mokitaCheng/reeve-releases/releases/tag/${tag}`,
    files,
    downloads: {
      mac: `${base}/${files.mac}`,
      winX64: `${base}/${files.winX64}`,
      winArm64: `${base}/${files.winArm64}`,
      linux: `${base}/${files.linux}`
    }
  });
}

const GH_REPO_RE = /^[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/;
const GH_BRANCH_RE = /^[A-Za-z0-9_.-]{1,80}$/;
const GH_HANDLE_RE = /^[A-Za-z0-9](?:[A-Za-z0-9-]{0,37}[A-Za-z0-9])?$/;
const MAX_EXTERNAL_REGISTRIES = 25;

function sanitizeSubpath(raw) {
  let s = String(raw || "").trim().replace(/\\/g, "/");
  s = s.replace(/^\.\//, "").replace(/^\/+|\/+$/g, "");
  if (!s) return "";
  const parts = s.split("/").filter(Boolean);
  for (const part of parts) {
    if (part === "." || part === ".." || !/^[A-Za-z0-9._-]+$/.test(part)) return "";
  }
  return parts.join("/");
}

function parseGitHubRepoRef(rawUrl) {
  if (!rawUrl || typeof rawUrl !== "string") return null;
  let u;
  try {
    u = new URL(rawUrl.trim());
  } catch {
    return null;
  }
  if (u.protocol !== "https:") return null;
  const host = u.hostname.toLowerCase();
  const segs = u.pathname.split("/").filter(Boolean);

  if (host === "raw.githubusercontent.com" && segs.length >= 3) {
    const repo = `${segs[0]}/${segs[1]}`;
    const branch = segs[2];
    if (!GH_REPO_RE.test(repo) || !GH_BRANCH_RE.test(branch)) return null;
    let tail = segs.slice(3);
    if (tail.length && tail[tail.length - 1] === "registry.json") tail = tail.slice(0, -1);
    const subdir = sanitizeSubpath(tail.join("/"));
    return {
      owner: segs[0],
      repo,
      branch,
      subdir,
      registryUrl: `https://raw.githubusercontent.com/${repo}/${branch}/${subdir ? subdir + "/" : ""}registry.json`,
      htmlUrl: `https://github.com/${repo}${subdir ? `/tree/${branch}/${subdir}` : ""}`
    };
  }

  if ((host === "github.com" || host === "www.github.com") && segs.length >= 2) {
    const owner = segs[0];
    const repoName = segs[1].replace(/\.git$/i, "");
    const repo = `${owner}/${repoName}`;
    if (!GH_REPO_RE.test(repo)) return null;
    let branch = "main";
    let tail = [];
    if ((segs[2] === "tree" || segs[2] === "blob") && segs.length >= 4) {
      branch = segs[3];
      tail = segs.slice(4);
    }
    if (!GH_BRANCH_RE.test(branch)) branch = "main";
    if (tail.length && tail[tail.length - 1] === "registry.json") tail = tail.slice(0, -1);
    const subdir = sanitizeSubpath(tail.join("/"));
    return {
      owner,
      repo,
      branch,
      subdir,
      registryUrl: `https://raw.githubusercontent.com/${repo}/${branch}/${subdir ? subdir + "/" : ""}registry.json`,
      htmlUrl: `https://github.com/${repo}${subdir ? `/tree/${branch}/${subdir}` : ""}`
    };
  }

  return null;
}

function parseSafeExternalIconUrl(rawUrl) {
  if (!rawUrl || typeof rawUrl !== "string") return "";
  try {
    const u = new URL(rawUrl.trim());
    if (u.protocol !== "https:") return "";
    const host = u.hostname.toLowerCase();
    if (
      host === "raw.githubusercontent.com" ||
      host === "github.com" ||
      host === "avatars.githubusercontent.com" ||
      host === "usereeve.si"
    ) {
      return u.toString();
    }
  } catch {
    // Ignore invalid URL
  }
  return "";
}

function extractPluginAuthorHandle(plugin) {
  if (!plugin || typeof plugin !== "object") return "";
  const rawAuthor = String(plugin.author || "").trim().replace(/^@/, "");
  const lower = rawAuthor.toLowerCase();
  if (rawAuthor && lower !== "reeve official" && lower !== "reeve" && GH_HANDLE_RE.test(rawAuthor)) {
    return rawAuthor;
  }
  // Fallback: extract GitHub owner from external homepage / sourceRepo / downloadUrl
  for (const candidate of [plugin.homepage, plugin.repository, plugin.downloadUrl, plugin.sourceUrl]) {
    const ref = parseGitHubRepoRef(candidate);
    if (ref && ref.owner && ref.owner.toLowerCase() !== "mokitastark" && GH_HANDLE_RE.test(ref.owner)) {
      return ref.owner;
    }
  }
  if (plugin.sourceRepo && typeof plugin.sourceRepo === "string") {
    const owner = plugin.sourceRepo.split("/")[0];
    if (owner && owner.toLowerCase() !== "mokitastark" && GH_HANDLE_RE.test(owner)) {
      return owner;
    }
  }
  return "";
}

function enrichPluginEntry(rp, ctx) {
  const isExternalRegistry = Boolean(ctx && ctx.external);
  const homeRef = parseGitHubRepoRef(rp.homepage || rp.repository || "");
  const dlRef = parseGitHubRepoRef(rp.downloadUrl || "");
  const hasLocalPath = Boolean(sanitizeSubpath(rp.path));
  const externalRepoRef = isExternalRegistry
    ? ctx.ref
    : !hasLocalPath && (homeRef || dlRef)
      ? homeRef || dlRef
      : null;

  const isExternal = isExternalRegistry || Boolean(externalRepoRef && externalRepoRef.repo.toLowerCase() !== PLUGINS_REPO.toLowerCase()) || (!hasLocalPath && Boolean(rp.downloadUrl));

  let sourceRepo = PLUGINS_REPO;
  let sourceBranch = "main";
  let sourceSubpath = sanitizeSubpath(rp.path) || (PLUGIN_ID_RE.test(String(rp.id || "")) ? String(rp.id) : "");

  if (externalRepoRef) {
    sourceRepo = externalRepoRef.repo;
    sourceBranch = externalRepoRef.branch || "main";
    const relPath = sanitizeSubpath(rp.path);
    sourceSubpath = [externalRepoRef.subdir, relPath].filter(Boolean).join("/");
  }

  let sourceUrl = "";
  if (rp.homepage && /^https:\/\//i.test(String(rp.homepage))) {
    sourceUrl = String(rp.homepage).trim();
  } else if (rp.repository && /^https:\/\//i.test(String(rp.repository))) {
    sourceUrl = String(rp.repository).trim();
  } else if (externalRepoRef) {
    sourceUrl = externalRepoRef.htmlUrl;
  } else if (rp.id) {
    sourceUrl = `https://github.com/${PLUGINS_REPO}/tree/main/${encodeURIComponent(rp.id)}`;
  }

  const directIcon = parseSafeExternalIconUrl(rp.iconUrl || rp.icon || "");
  let resolvedIconUrl = directIcon;
  if (!resolvedIconUrl && rp.id && PLUGIN_ID_RE.test(rp.id)) {
    if (isExternal && externalRepoRef) {
      const qs = new URLSearchParams({
        id: rp.id,
        file: "icon.svg",
        repo: sourceRepo,
        branch: sourceBranch
      });
      if (sourceSubpath) qs.set("subpath", sourceSubpath);
      resolvedIconUrl = `/api/plugin-asset?${qs.toString()}`;
    } else if (!isExternal && hasLocalPath) {
      resolvedIconUrl = `/api/plugin-asset?id=${encodeURIComponent(rp.id)}&file=icon.svg`;
    }
  }

  const enriched = {
    ...rp,
    external: isExternal,
    sourceRepo,
    sourceBranch,
    sourceSubpath,
    sourceUrl,
    sourceRegistryUrl: (ctx && ctx.registryUrl) || `https://raw.githubusercontent.com/${PLUGINS_REPO}/main/registry.json`,
    resolvedIconUrl: resolvedIconUrl || "",
    githubOwner: ""
  };
  enriched.githubOwner = extractPluginAuthorHandle(enriched);
  return enriched;
}

function collectExternalRegistryRefs(officialData, communityData) {
  const candidates = [];
  const pushList = (arr) => {
    if (!Array.isArray(arr)) return;
    for (const item of arr) {
      if (typeof item === "string") {
        candidates.push(item);
      } else if (item && typeof item === "object") {
        if (item.registryUrl) candidates.push(item.registryUrl);
        else if (item.url) candidates.push(item.url);
        else if (item.repo && GH_REPO_RE.test(item.repo)) {
          const br = GH_BRANCH_RE.test(item.branch || "") ? item.branch : "main";
          const sub = sanitizeSubpath(item.subdir || item.path || "");
          candidates.push(`https://raw.githubusercontent.com/${item.repo}/${br}/${sub ? sub + "/" : ""}registry.json`);
        }
      }
    }
  };
  if (officialData) {
    pushList(officialData.externalRegistries);
    pushList(officialData.sources);
    pushList(officialData.communitySources);
  }
  if (communityData) {
    pushList(Array.isArray(communityData) ? communityData : communityData.registries || communityData.sources || communityData.externalRegistries);
  }

  const seen = new Set([`https://raw.githubusercontent.com/${PLUGINS_REPO}/main/registry.json`.toLowerCase()]);
  const refs = [];
  for (const raw of candidates) {
    if (refs.length >= MAX_EXTERNAL_REGISTRIES) break;
    const ref = parseGitHubRepoRef(raw);
    if (!ref) continue;
    const key = ref.registryUrl.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    refs.push(ref);
  }
  return refs;
}

async function fetchAggregatedPluginsRegistry() {
  const [officialResp, communityResp] = await Promise.all([
    fetch(`https://raw.githubusercontent.com/${PLUGINS_REPO}/main/registry.json`, {
      headers: { "User-Agent": UA, Accept: "application/json" },
      cf: { cacheTtl: 300, cacheEverything: true }
    }),
    fetch(`https://raw.githubusercontent.com/${PLUGINS_REPO}/main/community-registries.json`, {
      headers: { "User-Agent": UA, Accept: "application/json" },
      cf: { cacheTtl: 300, cacheEverything: true }
    }).catch(() => null)
  ]);

  if (!officialResp.ok) {
    throw new Error(`Upstream GitHub returned ${officialResp.status}`);
  }
  const officialData = await officialResp.json();
  let communityData = null;
  if (communityResp && communityResp.ok) {
    try {
      communityData = await communityResp.json();
    } catch {
      communityData = null;
    }
  }

  const officialRaw = Array.isArray(officialData && officialData.plugins) ? officialData.plugins : [];
  const merged = [];
  const seenIds = new Set();

  for (const rp of officialRaw) {
    if (!rp || !rp.id || seenIds.has(rp.id)) continue;
    seenIds.add(rp.id);
    merged.push(enrichPluginEntry(rp, { external: false }));
  }

  // Aggregate optional third-party GitHub registry.json sources (official IDs always take priority)
  const extRefs = collectExternalRegistryRefs(officialData, communityData);
  const externalSources = [];
  if (extRefs.length) {
    const results = await Promise.all(
      extRefs.map(async (ref) => {
        try {
          const r = await fetch(ref.registryUrl, {
            headers: { "User-Agent": UA, Accept: "application/json" },
            cf: { cacheTtl: 300, cacheEverything: true }
          });
          if (!r.ok) return null;
          const d = await r.json();
          const list = Array.isArray(d && d.plugins) ? d.plugins : [];
          return { ref, name: (d && d.name) || ref.repo, list };
        } catch {
          return null;
        }
      })
    );
    for (const res of results) {
      if (!res) continue;
      externalSources.push({ repo: res.ref.repo, name: res.name, registryUrl: res.ref.registryUrl, count: res.list.length });
      for (const rp of res.list) {
        if (!rp || !rp.id || !PLUGIN_ID_RE.test(rp.id) || seenIds.has(rp.id)) continue;
        seenIds.add(rp.id);
        merged.push(enrichPluginEntry(rp, { external: true, ref: res.ref, registryUrl: res.ref.registryUrl }));
      }
    }
  }

  const total = merged.length;
  const themes = merged.filter((p) => p && p.kind === "theme").length;
  const tools = Math.max(0, total - themes);

  return {
    source: PLUGINS_REPO,
    updatedAt: (officialData && officialData.updatedAt) || null,
    externalSources,
    total,
    tools,
    themes,
    plugins: merged
  };
}

async function handlePluginsRegistry() {
  try {
    const payload = await fetchAggregatedPluginsRegistry();
    return jsonResponse(payload);
  } catch (err) {
    return jsonResponse({ error: "Failed to fetch official plugin registry", detail: String(err) }, 502, "no-store");
  }
}

async function handlePluginAsset(url) {
  const id = (url.searchParams.get("id") || "").trim();
  const file = (url.searchParams.get("file") || "").trim();
  const rawRepo = (url.searchParams.get("repo") || "").trim();
  const rawBranch = (url.searchParams.get("branch") || "main").trim();
  const rawSubpath = (url.searchParams.get("subpath") || "").trim();

  if (!PLUGIN_ID_RE.test(id) || !Object.prototype.hasOwnProperty.call(ALLOWED_PLUGIN_FILES, file)) {
    return jsonResponse({ error: "Invalid plugin id or file" }, 400, "no-store");
  }

  const repo = rawRepo ? (GH_REPO_RE.test(rawRepo) ? rawRepo : "") : PLUGINS_REPO;
  const branch = GH_BRANCH_RE.test(rawBranch) ? rawBranch : "main";
  if (!repo) {
    return jsonResponse({ error: "Invalid repository format" }, 400, "no-store");
  }

  const subpath = sanitizeSubpath(rawSubpath);
  const candidatePaths = [];
  if (repo === PLUGINS_REPO && !subpath) {
    candidatePaths.push(`${id}/${file}`);
  } else {
    if (subpath) candidatePaths.push(`${subpath}/${file}`);
    // External single-plugin GitHub repos commonly keep icon.svg / reeve.plugin.json at repo root
    candidatePaths.push(file);
    if (!subpath) candidatePaths.push(`${id}/${file}`);
  }

  try {
    for (const rel of candidatePaths) {
      const resp = await fetch(`https://raw.githubusercontent.com/${repo}/${branch}/${rel}`, {
        headers: { "User-Agent": UA },
        cf: { cacheTtl: 1800, cacheEverything: true }
      });
      if (resp.ok) {
        const body = await resp.text();
        return new Response(body, {
          status: 200,
          headers: {
            "Content-Type": ALLOWED_PLUGIN_FILES[file],
            "Cache-Control": "public, max-age=1800, stale-while-revalidate=3600",
            "X-Content-Type-Options": "nosniff"
          }
        });
      }
    }
    return jsonResponse({ error: "Asset not found in upstream repository" }, 404, "public, max-age=300");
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
    const [contribResp, commitsResp, aggregatedRegistry] = await Promise.all([
      fetch(`https://api.github.com/repos/${PLUGINS_REPO}/contributors?per_page=100`, {
        headers: ghHeaders,
        cf: { cacheTtl: 900, cacheEverything: true }
      }).catch(() => null),
      fetch(`https://api.github.com/repos/${PLUGINS_REPO}/commits?per_page=100`, {
        headers: ghHeaders,
        cf: { cacheTtl: 900, cacheEverything: true }
      }).catch(() => null),
      fetchAggregatedPluginsRegistry().catch(() => null)
    ]);

    const firstSeenByLogin = new Map();
    const lastSeenByLogin = new Map();
    const timeline = [];

    if (commitsResp && commitsResp.ok) {
      const commitsRaw = await commitsResp.json();
      if (Array.isArray(commitsRaw)) {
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

    let list = [];
    let lastPage = 1;
    if (contribResp && contribResp.ok) {
      const raw = await contribResp.json();
      lastPage = parseLastPageFromLink(contribResp.headers.get("link") || "");
      list = Array.isArray(raw)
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
    }
    if (!list.length) {
      list = FALLBACK_CONTRIBUTORS.map((c) => ({ ...c }));
    }

    // Dual-source merge: also include external plugin authors listed in registry.json / community registries
    // even if they never pushed code directly to MokitaStark/reeve-plugins!
    const existingByKey = new Map(list.map((c) => [c.login.toLowerCase(), c]));
    const registryPlugins = aggregatedRegistry && Array.isArray(aggregatedRegistry.plugins) ? aggregatedRegistry.plugins : [];
    for (const p of registryPlugins) {
      const handle = extractPluginAuthorHandle(p);
      if (!handle) continue;
      const key = handle.toLowerCase();
      const pluginDate = p.addedAt || p.updatedAt || (aggregatedRegistry && aggregatedRegistry.updatedAt) || new Date().toISOString();
      const existing = existingByKey.get(key);
      if (existing) {
        if (pluginDate && existing.firstCommitAt && Date.parse(pluginDate) < Date.parse(existing.firstCommitAt)) {
          existing.firstCommitAt = pluginDate;
        }
        continue;
      }
      const synthetic = {
        login: handle,
        avatarUrl: `https://github.com/${encodeURIComponent(handle)}.png?size=96`,
        profileUrl: `https://github.com/${encodeURIComponent(handle)}`,
        contributions: 0,
        registryAuthor: true,
        externalRepo: p.sourceUrl || "",
        maintainer: false,
        firstCommitAt: pluginDate,
        lastCommitAt: pluginDate
      };
      existingByKey.set(key, synthetic);
      list.push(synthetic);
    }

    // Chronological order (earliest firstCommitAt first; maintainer leads on tie)
    list.sort((a, b) => {
      if (a.maintainer !== b.maintainer) return a.maintainer ? -1 : 1;
      const ta = Date.parse(a.firstCommitAt || "") || 0;
      const tb = Date.parse(b.firstCommitAt || "") || 0;
      if (ta !== tb) return ta - tb;
      return b.contributions - a.contributions;
    });

    const totalCount = lastPage > 1 ? Math.max(list.length, (lastPage - 1) * 100 + 1) : list.length;

    return jsonResponse(
      {
        source: PLUGINS_REPO,
        totalCount,
        contributors: list,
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

const SUBPATH_LOCALES = {
  zh: "zh-Hans",
  "zh-tw": "zh-Hant",
  ja: "ja",
  ko: "ko",
  de: "de",
  fr: "fr",
  es: "es",
  pt: "pt",
  it: "it",
  ru: "ru"
};

const ROOT_PAGE_SLUGS = {
  "/": "/",
  "/index.html": "/",
  "/harness": "/harness",
  "/harness.html": "/harness",
  "/plugins": "/plugins",
  "/plugins.html": "/plugins",
  "/docs": "/docs",
  "/docs.html": "/docs",
  "/download": "/download",
  "/download.html": "/download"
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

function mapTagToLocaleSlug(tag) {
  const t = String(tag || "").trim().toLowerCase().replace(/_/g, "-");
  if (!t) return "";
  if (t === "zh-tw" || t === "zh-hk" || t === "zh-mo" || t.startsWith("zh-hant")) return "zh-tw";
  if (t === "zh" || t.startsWith("zh-")) return "zh";
  if (t === "en" || t.startsWith("en-")) return "en";
  if (t === "ja" || t.startsWith("ja-")) return "ja";
  if (t === "ko" || t.startsWith("ko-")) return "ko";
  if (t === "de" || t.startsWith("de-")) return "de";
  if (t === "fr" || t.startsWith("fr-")) return "fr";
  if (t === "es" || t.startsWith("es-")) return "es";
  if (t === "pt" || t.startsWith("pt-")) return "pt";
  if (t === "it" || t.startsWith("it-")) return "it";
  if (t === "ru" || t.startsWith("ru-")) return "ru";
  return "";
}

function negotiateLocaleFromAcceptLanguage(acceptLang) {
  if (!acceptLang) return "en";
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
    const slug = mapTagToLocaleSlug(e.tag);
    if (slug) return slug;
  }
  return "en";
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

function parseReleaseBodyMarkdown(body) {
  const lines = String(body || "").replace(/\r\n/g, "\n").split("\n");
  let title = "";
  const sections = [];
  let currentGroup = null;

  for (let i = 0; i < lines.length; i++) {
    const raw = lines[i];
    const trimmed = raw.trim();
    if (!trimmed) continue;

    const subMatch = trimmed.match(/^#{2,3}\s+(.+)$/);
    if (subMatch) {
      if (!title) {
        title = subMatch[1].trim();
      } else {
        currentGroup = { heading: subMatch[1].trim(), items: [] };
        sections.push(currentGroup);
      }
      continue;
    }

    const nestedMatch = raw.match(/^(?: {2,}|\t+)[-*]\s+(.+)$/);
    if (nestedMatch) {
      if (!currentGroup) {
        currentGroup = { heading: "", items: [] };
        sections.push(currentGroup);
      }
      currentGroup.items.push(nestedMatch[1].trim());
      continue;
    }

    const topMatch = raw.match(/^[-*]\s+(.+)$/);
    if (topMatch) {
      const text = topMatch[1].trim();
      const headingOnly = text.match(/^\*\*(.+?)\*\*[：:]\s*$/);
      if (headingOnly) {
        currentGroup = { heading: headingOnly[1].trim(), items: [] };
        sections.push(currentGroup);
      } else {
        if (!currentGroup || currentGroup.heading) {
          currentGroup = { heading: "", items: [] };
          sections.push(currentGroup);
        }
        currentGroup.items.push(text);
      }
    }
  }

  return { title, sections };
}

function parseChangelogMarkdown(md) {
  const lines = String(md || "").replace(/\r\n/g, "\n").split("\n");
  const rawChunks = [];
  let cur = null;

  for (let i = 0; i < lines.length; i++) {
    const raw = lines[i];
    const trimmed = raw.trim();
    const verMatch = trimmed.match(/^##\s+\[?v?(\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?)\]?(?:\s*[-–—·(]\s*(\d{4}-\d{2}-\d{2})\)?)?/);
    if (verMatch) {
      cur = {
        version: verMatch[1],
        date: verMatch[2] || "",
        bodyLines: []
      };
      rawChunks.push(cur);
      continue;
    }
    if (cur) cur.bodyLines.push(raw);
  }

  return rawChunks.map((ch) => {
    const parsed = parseReleaseBodyMarkdown(ch.bodyLines.join("\n"));
    return {
      version: ch.version,
      tag: `desktop-v${ch.version}`,
      date: ch.date,
      releaseUrl: `https://github.com/${RELEASE_REPO}/releases/tag/desktop-v${ch.version}`,
      title: parsed.title,
      sections: parsed.sections
    };
  });
}

async function handleChangelog() {
  const headers = { "User-Agent": UA };

  // Fetch GitHub Releases API (live published_at dates + latest releases) and raw CHANGELOG.md (full history, zero rate limit) in parallel
  const [releasesResp, rawMdResp] = await Promise.all([
    fetch(`https://api.github.com/repos/${RELEASE_REPO}/releases?per_page=20`, {
      headers: { ...headers, Accept: "application/vnd.github+json" },
      cf: { cacheTtl: 300, cacheEverything: true }
    }).catch(() => null),
    fetch(`https://raw.githubusercontent.com/${RELEASE_REPO}/main/CHANGELOG.md`, {
      headers,
      cf: { cacheTtl: 300, cacheEverything: true }
    }).catch(() => null)
  ]);

  const byVersion = new Map();
  const ordered = [];

  if (releasesResp && releasesResp.ok) {
    try {
      const releases = await releasesResp.json();
      if (Array.isArray(releases)) {
        for (const r of releases) {
          if (!r || r.draft) continue;
          const version = normalizeVersion(r.tag_name || r.name);
          if (!version || byVersion.has(version)) continue;
          const parsed = parseReleaseBodyMarkdown(r.body || "");
          const entry = {
            version,
            tag: r.tag_name || `desktop-v${version}`,
            date: r.published_at ? String(r.published_at).slice(0, 10) : "",
            releaseUrl: r.html_url || `https://github.com/${RELEASE_REPO}/releases/tag/desktop-v${version}`,
            title: parsed.title || String(r.name || "").replace(/^Reeve\s+v?\d+\.\d+\.\d+\s*[-—:·]?\s*/i, "").trim(),
            sections: parsed.sections
          };
          byVersion.set(version, entry);
          ordered.push(entry);
        }
      }
    } catch {
      // Ignore parse errors
    }
  }

  if (rawMdResp && rawMdResp.ok) {
    try {
      const md = await rawMdResp.text();
      const mdEntries = parseChangelogMarkdown(md);
      for (const e of mdEntries) {
        const existing = byVersion.get(e.version);
        if (existing) {
          if (!existing.title && e.title) existing.title = e.title;
          if ((!existing.sections || !existing.sections.length) && e.sections.length) existing.sections = e.sections;
        } else {
          byVersion.set(e.version, e);
          ordered.push(e);
        }
      }
    } catch {
      // Ignore parse errors
    }
  }

  if (ordered.length) {
    return jsonResponse(
      {
        source: RELEASE_REPO,
        changelogUrl: `https://github.com/${RELEASE_REPO}/blob/main/CHANGELOG.md`,
        releasesUrl: `https://github.com/${RELEASE_REPO}/releases`,
        total: ordered.length,
        entries: ordered
      },
      200,
      "public, max-age=300, stale-while-revalidate=600"
    );
  }

  return jsonResponse({ error: "Unable to fetch changelog from GitHub" }, 502, "no-store");
}

function matchSubpathLocale(pathname) {
  const m = pathname.match(/^\/(zh-tw|zh|ja|ko|de|fr|es|pt|it|ru)(?:\/|$)/);
  return m ? m[1] : "";
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const pathname = url.pathname;

    // Protect source templates, build scripts, and raw JSON source dicts from public access
    if (
      pathname === "/templates" ||
      pathname.startsWith("/templates/") ||
      pathname === "/scripts" ||
      pathname.startsWith("/scripts/") ||
      (pathname.startsWith("/locales/") && pathname.endsWith(".json"))
    ) {
      return new Response("Not Found", { status: 404 });
    }

    if (request.method === "GET") {
      if (pathname === "/api/latest-release") return handleLatestRelease();
      if (pathname === "/api/changelog") return handleChangelog();
      if (pathname === "/api/plugins-registry") return handlePluginsRegistry();
      if (pathname === "/api/plugin-asset") return handlePluginAsset(url);
      if (pathname === "/api/contributors") return handleContributors();
    }

    // 11-language subpath routing on HTML GET/HEAD requests
    if (request.method === "GET" || request.method === "HEAD") {
      const subLocale = matchSubpathLocale(pathname);
      if (subLocale && SUBPATH_LOCALES[subLocale]) {
        const resp = await env.ASSETS.fetch(request);
        return withHtmlLocaleHeaders(resp, SUBPATH_LOCALES[subLocale], false);
      }

      const slug = ROOT_PAGE_SLUGS[pathname];
      if (slug) {
        const ua = request.headers.get("user-agent") || "";
        const isBot = BOT_UA_RE.test(ua);
        if (!isBot) {
          const rawCookie = readCookie(request.headers.get("cookie") || "", "reeve_lang");
          const cookieSlug = mapTagToLocaleSlug(rawCookie);
          const targetSlug = cookieSlug || negotiateLocaleFromAcceptLanguage(request.headers.get("accept-language") || "");
          if (targetSlug && targetSlug !== "en" && SUBPATH_LOCALES[targetSlug]) {
            const targetPath = slug === "/" ? `/${targetSlug}/` : `/${targetSlug}${slug}`;
            return new Response(null, {
              status: 302,
              headers: {
                Location: `${targetPath}${url.search}`,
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
