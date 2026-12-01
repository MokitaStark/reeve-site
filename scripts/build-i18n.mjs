#!/usr/bin/env node
// Static Multilingual Compiler for Reeve Official Website (https://usereeve.si)
// Single-source HTML templates (templates/*.html) + i18n-data.js ->
//   - English (default / x-default): /index.html, /harness.html, /plugins.html, /docs.html, /download.html
//   - Simplified Chinese (/zh/):     /zh/index.html, /zh/harness.html, /zh/plugins.html, /zh/docs.html, /zh/download.html
//   - Bilingual SEO sitemap.xml (with xhtml:link hreflang) + robots.txt
//
// Usage: node scripts/build-i18n.mjs

import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const TEMPLATES_DIR = path.join(ROOT, "templates");

const SITE_ORIGIN = "https://usereeve.si";
const ASSET_VER = "20261201-7";
const DEFAULT_REEVE_VER = "0.1.030";

const LOCALES = [
  {
    code: "en",
    htmlLang: "en",
    hreflang: "en",
    ogLocale: "en_US",
    ogAltLocale: "zh_CN",
    prefix: "",
    outDir: ROOT,
    toggleLabel: "中文",
    toggleTitle: "切换到简体中文"
  },
  {
    code: "zh",
    htmlLang: "zh-Hans",
    hreflang: "zh-Hans",
    ogLocale: "zh_CN",
    ogAltLocale: "en_US",
    prefix: "/zh",
    outDir: path.join(ROOT, "zh"),
    toggleLabel: "EN",
    toggleTitle: "Switch to English"
  }
];

const PAGES = [
  { file: "index.html", slug: "/", pageId: "home", priority: "1.0" },
  { file: "harness.html", slug: "/harness", pageId: "harness", priority: "0.9" },
  { file: "plugins.html", slug: "/plugins", pageId: "plugins", priority: "0.9" },
  { file: "docs.html", slug: "/docs", pageId: "docs", priority: "0.8" },
  { file: "download.html", slug: "/download", pageId: "download", priority: "0.9" }
];

const VOID_TAGS = new Set([
  "area", "base", "br", "col", "embed", "hr", "img", "input",
  "link", "meta", "param", "source", "track", "wbr"
]);

function loadWindowGlobal(relPath, globalKey) {
  const code = fs.readFileSync(path.join(ROOT, relPath), "utf8");
  const sandbox = { window: {} };
  vm.runInNewContext(code, sandbox, { filename: relPath });
  return sandbox.window[globalKey];
}

const I18N = loadWindowGlobal("i18n-data.js", "REEVE_I18N");
const PLUGINS = loadWindowGlobal("plugins-data.js", "REEVE_OFFICIAL_PLUGINS") || [];
const PLUGIN_TOTAL = PLUGINS.length || 85;
const PLUGIN_THEMES = PLUGINS.filter((p) => p && p.kind === "theme").length || 6;
const PLUGIN_TOOLS = Math.max(0, PLUGIN_TOTAL - PLUGIN_THEMES);

function interpolate(str) {
  return String(str || "")
    .replace(/\{ver\}/g, DEFAULT_REEVE_VER)
    .replace(/\{total\}/g, String(PLUGIN_TOTAL))
    .replace(/\{tools\}/g, String(PLUGIN_TOOLS))
    .replace(/\{themes\}/g, String(PLUGIN_THEMES));
}

function t(lang, key) {
  const raw = (I18N[lang] && I18N[lang][key]) || (I18N.zh && I18N.zh[key]) || "";
  return interpolate(raw);
}

function escapeHtmlText(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function escapeAttr(str) {
  return escapeHtmlText(str).replace(/"/g, "&quot;");
}

function pageUrl(locale, slug) {
  if (slug === "/") {
    return locale.prefix ? `${SITE_ORIGIN}${locale.prefix}/` : `${SITE_ORIGIN}/`;
  }
  return `${SITE_ORIGIN}${locale.prefix}${slug}`;
}

function localizedHref(locale, targetFile, hash = "") {
  const page = PAGES.find((p) => p.file === targetFile);
  if (!page) return `./${targetFile}${hash}`;
  if (page.slug === "/") {
    return `${locale.prefix ? locale.prefix + "/" : "/"}${hash}`;
  }
  return `${locale.prefix}${page.slug}${hash}`;
}

// Stack-accurate closing tag finder (handles arbitrary nested elements & HTML comments)
function findMatchingCloseTag(html, tagName, openEndIdx) {
  const lowerTag = tagName.toLowerCase();
  if (VOID_TAGS.has(lowerTag)) return { closeStart: openEndIdx, closeEnd: openEndIdx };

  let depth = 1;
  let pos = openEndIdx;
  const tagRe = new RegExp(`<!--|<(\\/?)${lowerTag}(?=[\\s/>])`, "gi");
  tagRe.lastIndex = pos;

  let m;
  while ((m = tagRe.exec(html)) !== null) {
    if (m[0] === "<!--") {
      const endComment = html.indexOf("-->", m.index + 4);
      if (endComment === -1) break;
      tagRe.lastIndex = endComment + 3;
      continue;
    }
    const isClose = m[1] === "/";
    const gt = html.indexOf(">", m.index);
    if (gt === -1) break;
    const selfClosing = !isClose && html[gt - 1] === "/";
    if (isClose) {
      depth--;
      if (depth === 0) {
        return { closeStart: m.index, closeEnd: gt + 1 };
      }
    } else if (!selfClosing) {
      depth++;
    }
    tagRe.lastIndex = gt + 1;
  }
  throw new Error(`Unclosed <${tagName}> starting near index ${openEndIdx}`);
}

function processLangBlocks(html, targetLang) {
  let out = html;
  const re = /<([a-zA-Z][a-zA-Z0-9-]*)\b([^>]*?\bdata-lang-block="(zh|en)"[^>]*)>/;
  let guard = 0;
  while (guard++ < 500) {
    // Find first remaining data-lang-block that hasn't been finalized
    const m = re.exec(out);
    if (!m) break;
    const tagName = m[1];
    const attrs = m[2];
    const blockLang = m[3];
    const openStart = m.index;
    const openEnd = openStart + m[0].length;
    const { closeStart, closeEnd } = findMatchingCloseTag(out, tagName, openEnd);

    if (blockLang !== targetLang) {
      // Remove inactive language block completely for pure single-language SEO HTML
      out = out.slice(0, openStart) + out.slice(closeEnd);
    } else {
      // Keep active block, strip hidden attribute and mark finalized
      const cleanedAttrs = attrs
        .replace(/\s+hidden(?:\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+))?/gi, "")
        .replace(/\bdata-lang-block="(?:zh|en)"/, `data-active-lang-block="${blockLang}"`);
      out = out.slice(0, openStart) + `<${tagName}${cleanedAttrs}>` + out.slice(openEnd);
    }
  }
  return out;
}

function processI18nAttributes(html, targetLang) {
  let out = html;
  const openTagRe = /<([a-zA-Z][a-zA-Z0-9-]*)\b([^>]*?\bdata-i18n(?:|-html|-placeholder)="[^"]+"[^>]*)>/g;

  // Replace from back to front so earlier indices stay valid (handles nested elements safely)
  const matches = [];
  let m;
  while ((m = openTagRe.exec(out)) !== null) {
    matches.push({
      tagName: m[1],
      attrs: m[2],
      openStart: m.index,
      openEnd: m.index + m[0].length
    });
  }

  for (let i = matches.length - 1; i >= 0; i--) {
    const item = matches[i];
    let attrs = item.attrs;
    let newOpenTag = `<${item.tagName}${attrs}>`;

    // 1. Placeholder translation (use whitespace lookbehind so data-i18n-placeholder is not touched!)
    const phMatch = attrs.match(/\bdata-i18n-placeholder="([^"]+)"/);
    if (phMatch) {
      const val = t(targetLang, phMatch[1]);
      if (val) {
        if (/(?<=\s)placeholder="[^"]*"/.test(attrs)) {
          attrs = attrs.replace(/(?<=\s)placeholder="[^"]*"/, `placeholder="${escapeAttr(val)}"`);
        } else {
          attrs = `${attrs} placeholder="${escapeAttr(val)}"`;
        }
        newOpenTag = `<${item.tagName}${attrs}>`;
      }
    }

    // 2. Inner HTML or inner text translation
    const htmlMatch = attrs.match(/\bdata-i18n-html="([^"]+)"/);
    const textMatch = attrs.match(/\bdata-i18n="([^"]+)"/);
    if (htmlMatch || textMatch) {
      const key = htmlMatch ? htmlMatch[1] : textMatch[1];
      const val = t(targetLang, key);
      if (val) {
        const { closeStart } = findMatchingCloseTag(out, item.tagName, item.openEnd);
        const replacement = htmlMatch ? val : escapeHtmlText(val);
        out = out.slice(0, item.openStart) + newOpenTag + replacement + out.slice(closeStart);
        continue;
      }
    }

    if (newOpenTag !== `<${item.tagName}${item.attrs}>`) {
      out = out.slice(0, item.openStart) + newOpenTag + out.slice(item.openEnd);
    }
  }

  return out;
}

function buildSeoHeadBlock(locale, page) {
  const title = interpolate((I18N.titles[locale.code] && I18N.titles[locale.code][page.pageId]) || "Reeve");
  const desc = interpolate((I18N.descriptions[locale.code] && I18N.descriptions[locale.code][page.pageId]) || "");
  const canon = pageUrl(locale, page.slug);
  const enUrl = pageUrl(LOCALES[0], page.slug);
  const zhUrl = pageUrl(LOCALES[1], page.slug);

  return [
    `  <title>${escapeHtmlText(title)}</title>`,
    `  <meta name="description" content="${escapeAttr(desc)}" />`,
    `  <link rel="canonical" href="${canon}" />`,
    `  <link rel="alternate" hreflang="en" href="${enUrl}" />`,
    `  <link rel="alternate" hreflang="zh-Hans" href="${zhUrl}" />`,
    `  <link rel="alternate" hreflang="x-default" href="${enUrl}" />`,
    `  <meta property="og:type" content="website" />`,
    `  <meta property="og:site_name" content="Reeve" />`,
    `  <meta property="og:url" content="${canon}" />`,
    `  <meta property="og:title" content="${escapeAttr(title)}" />`,
    `  <meta property="og:description" content="${escapeAttr(desc)}" />`,
    `  <meta property="og:image" content="${SITE_ORIGIN}/assets/reeve-logo-dark.png" />`,
    `  <meta property="og:locale" content="${locale.ogLocale}" />`,
    `  <meta property="og:locale:alternate" content="${locale.ogAltLocale}" />`,
    `  <meta name="twitter:card" content="summary_large_image" />`,
    `  <meta name="twitter:title" content="${escapeAttr(title)}" />`,
    `  <meta name="twitter:description" content="${escapeAttr(desc)}" />`,
    `  <meta name="twitter:image" content="${SITE_ORIGIN}/assets/reeve-logo-dark.png" />`
  ].join("\n");
}

function resolveShotPath(localeCode, shotFilename) {
  const localizedDisk = path.join(ROOT, "assets", "shots", localeCode, shotFilename);
  if (fs.existsSync(localizedDisk)) {
    return `/assets/shots/${localeCode}/${shotFilename}`;
  }
  return `/assets/shots/${shotFilename}`;
}

function transformPageForLocale(templateHtml, locale, page) {
  let html = templateHtml;

  // 1. Update <html> lang + data-locale
  html = html.replace(
    /<html\b[^>]*>/i,
    `<html lang="${locale.htmlLang}" data-theme="dark" data-locale="${locale.code}">`
  );

  // 2. Replace <title>, existing description, canonical, og:*, twitter:* with complete multilingual SEO block
  html = html.replace(/^[ \t]*<title>[\s\S]*?<\/title>\r?\n?/m, "");
  html = html.replace(/^[ \t]*<meta\s+name="description"[^>]*>\r?\n?/gm, "");
  html = html.replace(/^[ \t]*<link\s+rel="canonical"[^>]*>\r?\n?/gm, "");
  html = html.replace(/^[ \t]*<link\s+rel="alternate"\s+hreflang="[^"]*"[^>]*>\r?\n?/gm, "");
  html = html.replace(/^[ \t]*<meta\s+property="og:[^"]*"[^>]*>\r?\n?/gm, "");
  html = html.replace(/^[ \t]*<meta\s+name="twitter:[^"]*"[^>]*>\r?\n?/gm, "");

  const seoBlock = buildSeoHeadBlock(locale, page);
  html = html.replace(
    /(<meta\s+name="viewport"[^>]*>)/i,
    `$1\n${seoBlock}`
  );

  // 3. Process bilingual content blocks & i18n text/html/placeholder attributes
  html = processLangBlocks(html, locale.code);
  html = processI18nAttributes(html, locale.code);

  // 4. Pre-render dynamic static defaults for zero-flash first paint (Hero caption, Contributors HUD, Language Toggle)
  html = html.replace(
    /(<button\b[^>]*\bid="langToggle"[^>]*>)[\s\S]*?(<\/button>)/,
    (_, open, close) => {
      const updatedOpen = open
        .replace(/\btitle="[^"]*"/, `title="${escapeAttr(locale.toggleTitle)}"`)
        .replace(/\baria-label="[^"]*"/, `aria-label="${escapeAttr(locale.toggleTitle)}"`);
      return `${updatedOpen}${locale.toggleLabel}${close}`;
    }
  );

  if (page.pageId === "home") {
    const swarmMeta = I18N.shotMeta && I18N.shotMeta[locale.code] && I18N.shotMeta[locale.code].swarm;
    if (swarmMeta) {
      html = html.replace(
        /(<span\b[^>]*\bid="heroFigCode"[^>]*>)[\s\S]*?(<\/span>)/,
        `$1${escapeHtmlText(swarmMeta.fig)}$2`
      );
      html = html.replace(
        /(<span\b[^>]*\bid="heroFigDesc"[^>]*>)[\s\S]*?(<\/span>)/,
        `$1${escapeHtmlText(swarmMeta.desc)}$2`
      );
    }
  }

  if (page.pageId === "plugins" && locale.code === "en") {
    html = html
      .replace(/(<div\b[^>]*\bid="contribHudDate"[^>]*>)[\s\S]*?(<\/div>)/, `$1Dec 1, 2026$2`)
      .replace(/(<span\b[^>]*\bid="contribHudPeople"[^>]*>)[\s\S]*?(<\/span>)/, `$11 contributor$2`)
      .replace(/(<span\b[^>]*\bid="contribHudPlugins"[^>]*>)[\s\S]*?(<\/span>)/, `$1${PLUGIN_TOTAL} plugins$2`);
  }

  // 5. Rewrite localized screenshots (uses /assets/shots/<lang>/<file> if present, falls back to /assets/shots/<file>)
  html = html.replace(/\.\/assets\/shots\/([a-zA-Z0-9._-]+)/g, (_, fname) => resolveShotPath(locale.code, fname));

  // 6. Rewrite all other relative asset & script/css links to root-absolute + bump cache version
  html = html
    .replace(/\.\/assets\//g, "/assets/")
    .replace(/\.\/styles\.css(?:\?v=[^"']*)?/g, `/styles.css?v=${ASSET_VER}`)
    .replace(/\.\/i18n-data\.js(?:\?v=[^"']*)?/g, `/i18n-data.js?v=${ASSET_VER}`)
    .replace(/\.\/plugins-data\.js(?:\?v=[^"']*)?/g, `/plugins-data.js?v=${ASSET_VER}`)
    .replace(/\.\/app\.js(?:\?v=[^"']*)?/g, `/app.js?v=${ASSET_VER}`);

  // 7. Rewrite internal page links to locale-aware clean URLs (preserving #hash anchors)
  html = html.replace(
    /href="\.\/(index|harness|plugins|docs|download)\.html(#[^"]*)?"/g,
    (_, stem, hash) => `href="${localizedHref(locale, `${stem}.html`, hash || "")}"`
  );

  // 8. Localize data-lightbox-caption & screenshot alt texts cleanly for English HTML
  if (locale.code === "en") {
    html = html.replace(
      /\sdata-lightbox-caption="[^"]*"\s+data-lightbox-caption-en="([^"]*)"/g,
      (_, enCap) => ` data-lightbox-caption="${enCap}" data-lightbox-caption-en="${enCap}"`
    );
    const altMap = {
      "Reeve Swarm 蜂群并发与 Git Worktree 隔离沙箱实机截图（深色模式）": "Reeve Swarm concurrent Git Worktree sandbox screenshot (Dark)",
      "Reeve Swarm 蜂群并发与 Git Worktree 隔离沙箱实机截图（浅色模式）": "Reeve Swarm concurrent Git Worktree sandbox screenshot (Light)",
      "Reeve AI Design Board 多方案设计画板实机截图（深色模式）": "Reeve AI Design Board multi-variant canvas screenshot (Dark)",
      "Reeve AI Design Board 多方案设计画板实机截图（浅色模式）": "Reeve AI Design Board multi-variant canvas screenshot (Light)",
      "Reeve 跨智能体实时共享黑板实机截图（深色模式）": "Reeve live cross-agent shared blackboard screenshot (Dark)",
      "Reeve 跨智能体实时共享黑板实机截图（浅色模式）": "Reeve live cross-agent shared blackboard screenshot (Light)",
      "Reeve LoopForge 2D 自动化流程画布实机截图（深色模式）": "Reeve LoopForge 2D visual automation canvas screenshot (Dark)",
      "Reeve LoopForge 2D 自动化流程画布实机截图（浅色模式）": "Reeve LoopForge 2D visual automation canvas screenshot (Light)",
      "Reeve OS 级沙箱与权限审批设置实机截图（深色模式）": "Reeve OS execution sandbox and approval settings screenshot (Dark)",
      "Reeve OS 级沙箱与权限审批设置实机截图（浅色模式）": "Reeve OS execution sandbox and approval settings screenshot (Light)",
      "Reeve 对话内原生生成式 UI 图表实机截图（深色模式）": "Reeve native in-chat Generative UI charts screenshot (Dark)",
      "Reeve 对话内原生生成式 UI 仪表板实机截图（浅色模式）": "Reeve native in-chat Generative UI dashboard screenshot (Light)",
      "Reeve 多角色阶段流水线与双 CLI 并行实机截图": "Reeve multi-role stage pipeline and parallel CLI screenshot (Dark)",
      "Reeve 多角色阶段流水线与双 CLI 并行实机截图（浅色）": "Reeve multi-role stage pipeline and parallel CLI screenshot (Light)",
      "Reeve OS 沙箱与工具权限设置实机截图": "Reeve OS sandbox and tool permissions settings screenshot (Dark)",
      "Reeve OS 沙箱与工具权限设置实机截图（浅色）": "Reeve OS sandbox and tool permissions settings screenshot (Light)",
      "Reeve 四列任务 DAG 看板实机截图": "Reeve four-column task DAG Kanban board screenshot (Dark)",
      "Reeve 四列任务 DAG 看板实机截图（浅色）": "Reeve four-column task DAG Kanban board screenshot (Light)",
      "Reeve LoopForge 2D 自动化画布实机截图": "Reeve LoopForge 2D automation canvas screenshot (Dark)",
      "Reeve LoopForge 2D 自动化画布实机截图（浅色）": "Reeve LoopForge 2D automation canvas screenshot (Light)",
      "Reeve 跨智能体实时共享黑板实机截图": "Reeve live cross-agent shared blackboard screenshot (Dark)",
      "Reeve 跨智能体实时共享黑板实机截图（浅色）": "Reeve live cross-agent shared blackboard screenshot (Light)",
      "Reeve 知识库与长期记忆实机截图": "Reeve Aide knowledge base and long-term memory screenshot (Dark)",
      "Reeve 知识库与长期记忆实机截图（浅色）": "Reeve Aide knowledge base and long-term memory screenshot (Light)",
      "Reeve Design Board 多方案设计画板实机界面（深色）": "Reeve Design Board multi-variant workspace screenshot (Dark)",
      "Reeve Design Board 多方案设计画板实机界面（浅色）": "Reeve Design Board multi-variant workspace screenshot (Light)",
      "Reeve OS 沙箱与工具权限实机界面（深色）": "Reeve OS sandbox and tool permissions UI screenshot (Dark)",
      "Reeve OS 沙箱与工具权限实机界面（浅色）": "Reeve OS sandbox and tool permissions UI screenshot (Light)",
      "Reeve 多智能体协同拓扑回放实机界面（深色）": "Reeve multi-agent collaboration topology replay screenshot (Dark)",
      "Reeve 多智能体协同拓扑回放实机界面（浅色）": "Reeve multi-agent collaboration topology replay screenshot (Light)",
      "切至浅色/深色主题": "Toggle light or dark theme",
      "放大查看": "Expand image"
    };
    for (const [zhAlt, enAlt] of Object.entries(altMap).sort((a, b) => b[0].length - a[0].length)) {
      html = html.split(zhAlt).join(enAlt);
    }
  }

  return html;
}

function generateSitemap() {
  const today = new Date().toISOString().slice(0, 10);
  const urlEntries = [];

  for (const page of PAGES) {
    const enUrl = pageUrl(LOCALES[0], page.slug);
    const zhUrl = pageUrl(LOCALES[1], page.slug);
    for (const locale of LOCALES) {
      const loc = pageUrl(locale, page.slug);
      urlEntries.push(`  <url>
    <loc>${loc}</loc>
    <lastmod>${today}</lastmod>
    <priority>${page.priority}</priority>
    <xhtml:link rel="alternate" hreflang="en" href="${enUrl}" />
    <xhtml:link rel="alternate" hreflang="zh-Hans" href="${zhUrl}" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${enUrl}" />
  </url>`);
    }
  }

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urlEntries.join("\n")}
</urlset>
`;
}

function generateRobots() {
  return `User-agent: *
Allow: /
Disallow: /templates/
Disallow: /scripts/

Sitemap: ${SITE_ORIGIN}/sitemap.xml
`;
}

function auditEnglishHtml(html, relPath) {
  // Strip HTML comments, <script>, <style>, and the intentional "中文" language switcher button
  const cleaned = html
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/<script\b[\s\S]*?<\/script>/gi, "")
    .replace(/<style\b[\s\S]*?<\/style>/gi, "")
    .replace(/<button\b[^>]*\bid="langToggle"[^>]*>[\s\S]*?<\/button>/g, "");
  const cjkMatches = cleaned.match(/[\u4e00-\u9fff]+/g);
  if (cjkMatches && cjkMatches.length) {
    console.warn(`[WARN] Stray CJK in ${relPath}:`, [...new Set(cjkMatches)].slice(0, 12));
    return cjkMatches.length;
  }
  return 0;
}

function main() {
  for (const locale of LOCALES) {
    fs.mkdirSync(locale.outDir, { recursive: true });
  }

  let totalStrayCjk = 0;
  let builtCount = 0;

  for (const page of PAGES) {
    const tplPath = path.join(TEMPLATES_DIR, page.file);
    const tplHtml = fs.readFileSync(tplPath, "utf8");

    for (const locale of LOCALES) {
      const outHtml = transformPageForLocale(tplHtml, locale, page);
      const outPath = path.join(locale.outDir, page.file);
      fs.writeFileSync(outPath, outHtml, "utf8");
      builtCount++;

      if (locale.code === "en") {
        totalStrayCjk += auditEnglishHtml(outHtml, path.relative(ROOT, outPath));
      }
    }
  }

  fs.writeFileSync(path.join(ROOT, "sitemap.xml"), generateSitemap(), "utf8");
  fs.writeFileSync(path.join(ROOT, "robots.txt"), generateRobots(), "utf8");

  console.log(`Built ${builtCount} localized HTML pages (${LOCALES.map((l) => l.code).join(", ")}) + sitemap.xml + robots.txt`);
  console.log(`English static HTML stray CJK audit: ${totalStrayCjk === 0 ? "PASS (0 stray CJK)" : `FOUND ${totalStrayCjk}`}`);
  if (totalStrayCjk > 0) process.exitCode = 1;
}

main();
