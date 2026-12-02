#!/usr/bin/env node
// Static 11-Language Compiler for Reeve Official Website (https://usereeve.si)
// Reads templates/*.html + locales/<slug>.json ->
//   - 11 languages × 5 pages = 55 pre-rendered static HTML files
//   - 11 lightweight per-locale JS packs: /locales/<slug>.js (~16 KB each)
//   - Full 11-language SEO hreflang + canonical + OG + sitemap.xml + robots.txt
//   - Per-locale native desktop screenshots (/assets/shots/<slug>/*.webp with graceful fallback)
//
// Usage: node scripts/build-i18n.mjs

import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const TEMPLATES_DIR = path.join(ROOT, "templates");
const LOCALES_DIR = path.join(ROOT, "locales");

const SITE_ORIGIN = "https://usereeve.si";
const ASSET_VER = "20261202-3";
const DEFAULT_REEVE_VER = "0.1.031";

const LOCALE_ORDER = ["en", "zh", "zh-tw", "ja", "ko", "de", "fr", "es", "pt", "it", "ru"];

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

const PLUGINS = loadWindowGlobal("plugins-data.js", "REEVE_OFFICIAL_PLUGINS") || [];
const PLUGIN_TOTAL = PLUGINS.length || 85;
const PLUGIN_THEMES = PLUGINS.filter((p) => p && p.kind === "theme").length || 6;
const PLUGIN_TOOLS = Math.max(0, PLUGIN_TOTAL - PLUGIN_THEMES);

const LOCALES = LOCALE_ORDER.map((code) => {
  const raw = JSON.parse(fs.readFileSync(path.join(LOCALES_DIR, `${code}.json`), "utf8"));
  return {
    ...raw,
    code,
    prefix: code === "en" ? "" : `/${code}`,
    outDir: code === "en" ? ROOT : path.join(ROOT, code),
    // Long-form data-lang-block fallback (zh & zh-tw use zh block; all others use en block)
    blockLang: code === "zh" || code === "zh-tw" ? "zh" : "en"
  };
});

const EN_LOCALE = LOCALES[0];

const LOCALE_MENU_LIST = LOCALES.map((l) => ({
  code: l.code,
  htmlLang: l.htmlLang,
  nativeName: l.nativeName,
  shortLabel: l.shortLabel,
  prefix: l.prefix
}));

function interpolate(str) {
  return String(str || "")
    .replace(/\{ver\}/g, DEFAULT_REEVE_VER)
    .replace(/\{total\}/g, String(PLUGIN_TOTAL))
    .replace(/\{tools\}/g, String(PLUGIN_TOOLS))
    .replace(/\{themes\}/g, String(PLUGIN_THEMES));
}

function t(locale, key) {
  const raw =
    (locale.strings && locale.strings[key]) ||
    (EN_LOCALE.strings && EN_LOCALE.strings[key]) ||
    "";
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

function findMatchingCloseTag(html, tagName, openEndIdx) {
  const lowerTag = tagName.toLowerCase();
  if (VOID_TAGS.has(lowerTag)) return { closeStart: openEndIdx, closeEnd: openEndIdx };

  let depth = 1;
  const tagRe = new RegExp(`<!--|<(\\/?)${lowerTag}(?=[\\s/>])`, "gi");
  tagRe.lastIndex = openEndIdx;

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
      if (depth === 0) return { closeStart: m.index, closeEnd: gt + 1 };
    } else if (!selfClosing) {
      depth++;
    }
    tagRe.lastIndex = gt + 1;
  }
  throw new Error(`Unclosed <${tagName}> starting near index ${openEndIdx}`);
}

function processLangBlocks(html, activeBlockLang) {
  let out = html;
  const re = /<([a-zA-Z][a-zA-Z0-9-]*)\b([^>]*?\bdata-lang-block="(zh|en)"[^>]*)>/;
  let guard = 0;
  while (guard++ < 500) {
    const m = re.exec(out);
    if (!m) break;
    const tagName = m[1];
    const attrs = m[2];
    const blockLang = m[3];
    const openStart = m.index;
    const openEnd = openStart + m[0].length;
    const { closeEnd } = findMatchingCloseTag(out, tagName, openEnd);

    if (blockLang !== activeBlockLang) {
      out = out.slice(0, openStart) + out.slice(closeEnd);
    } else {
      const cleanedAttrs = attrs
        .replace(/\s+hidden(?:\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+))?/gi, "")
        .replace(/\bdata-lang-block="(?:zh|en)"/, `data-active-lang-block="${blockLang}"`);
      out = out.slice(0, openStart) + `<${tagName}${cleanedAttrs}>` + out.slice(openEnd);
    }
  }
  return out;
}

function processI18nAttributes(html, locale) {
  let out = html;
  const openTagRe = /<([a-zA-Z][a-zA-Z0-9-]*)\b([^>]*?\bdata-i18n(?:|-html|-placeholder)="[^"]+"[^>]*)>/g;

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

    const phMatch = attrs.match(/\bdata-i18n-placeholder="([^"]+)"/);
    if (phMatch) {
      const val = t(locale, phMatch[1]);
      if (val) {
        if (/(?<=\s)placeholder="[^"]*"/.test(attrs)) {
          attrs = attrs.replace(/(?<=\s)placeholder="[^"]*"/, `placeholder="${escapeAttr(val)}"`);
        } else {
          attrs = `${attrs} placeholder="${escapeAttr(val)}"`;
        }
        newOpenTag = `<${item.tagName}${attrs}>`;
      }
    }

    const htmlMatch = attrs.match(/\bdata-i18n-html="([^"]+)"/);
    const textMatch = attrs.match(/\bdata-i18n="([^"]+)"/);
    if (htmlMatch || textMatch) {
      const key = htmlMatch ? htmlMatch[1] : textMatch[1];
      const val = t(locale, key);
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
  const title = interpolate((locale.titles && locale.titles[page.pageId]) || "Reeve");
  const desc = interpolate((locale.descriptions && locale.descriptions[page.pageId]) || "");
  const canon = pageUrl(locale, page.slug);
  const enUrl = pageUrl(EN_LOCALE, page.slug);

  const lines = [
    `  <title>${escapeHtmlText(title)}</title>`,
    `  <meta name="description" content="${escapeAttr(desc)}" />`,
    `  <link rel="canonical" href="${canon}" />`
  ];

  for (const loc of LOCALES) {
    lines.push(`  <link rel="alternate" hreflang="${loc.hreflang}" href="${pageUrl(loc, page.slug)}" />`);
  }
  lines.push(`  <link rel="alternate" hreflang="x-default" href="${enUrl}" />`);

  lines.push(
    `  <meta property="og:type" content="website" />`,
    `  <meta property="og:site_name" content="Reeve" />`,
    `  <meta property="og:url" content="${canon}" />`,
    `  <meta property="og:title" content="${escapeAttr(title)}" />`,
    `  <meta property="og:description" content="${escapeAttr(desc)}" />`,
    `  <meta property="og:image" content="${SITE_ORIGIN}/assets/reeve-logo-dark.png" />`,
    `  <meta property="og:locale" content="${locale.ogLocale}" />`,
    `  <meta name="twitter:card" content="summary_large_image" />`,
    `  <meta name="twitter:title" content="${escapeAttr(title)}" />`,
    `  <meta name="twitter:description" content="${escapeAttr(desc)}" />`,
    `  <meta name="twitter:image" content="${SITE_ORIGIN}/assets/reeve-logo-dark.png" />`
  );
  return lines.join("\n");
}

function buildLangMenuMarkup(locale, page) {
  const items = LOCALES.map((opt) => {
    const href = localizedHref(opt, page.file);
    const active = opt.code === locale.code;
    const check = active ? `<span>✓</span>` : "";
    return `              <a href="${href}" class="lang-option${active ? " is-active" : ""}" data-switch-locale="${opt.code}" hreflang="${opt.hreflang}" lang="${opt.htmlLang}" role="menuitem"><span>${escapeHtmlText(opt.nativeName)}</span><span class="lang-option-code">${escapeHtmlText(opt.shortLabel)}${check}</span></a>`;
  }).join("\n");

  return `<div class="lang-menu-wrap" id="langMenuWrap">
            <button class="icon-btn lang-trigger-btn" id="langToggle" type="button" aria-haspopup="menu" aria-expanded="false" aria-label="Language: ${escapeAttr(locale.nativeName)}" title="${escapeAttr(locale.nativeName)}">
              <span>${escapeHtmlText(locale.shortLabel)}</span>
              <svg class="lang-trigger-chevron" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 6l4 4 4-4"/></svg>
            </button>
            <div class="lang-popover" id="langPopover" role="menu" hidden>
${items}
            </div>
          </div>`;
}

function resolveShotPath(localeCode, shotFilename) {
  // 1. Exact locale shot (e.g. /assets/shots/ja/design-board-dark.webp)
  if (localeCode !== "zh") {
    const exactDisk = path.join(ROOT, "assets", "shots", localeCode, shotFilename);
    if (fs.existsSync(exactDisk)) {
      return `/assets/shots/${localeCode}/${shotFilename}?v=${ASSET_VER}`;
    }
    // 2. Fallback to English desktop shots for international locales
    const enDisk = path.join(ROOT, "assets", "shots", "en", shotFilename);
    if (fs.existsSync(enDisk)) {
      return `/assets/shots/en/${shotFilename}?v=${ASSET_VER}`;
    }
  }
  // 3. Base Simplified Chinese shots
  return `/assets/shots/${shotFilename}?v=${ASSET_VER}`;
}

function formatStaticContribDate(locale) {
  try {
    return new Intl.DateTimeFormat(locale.htmlLang, {
      year: "numeric",
      month: "short",
      day: "numeric",
      timeZone: "UTC"
    }).format(new Date("2026-12-01T12:00:00Z"));
  } catch {
    return "2026-12-01";
  }
}

function transformPageForLocale(templateHtml, locale, page) {
  let html = templateHtml;

  // 1. Update <html> lang + data-locale
  html = html.replace(
    /<html\b[^>]*>/i,
    `<html lang="${locale.htmlLang}" data-theme="dark" data-locale="${locale.code}">`
  );

  // 2. Replace <head> SEO & OG metadata with full 11-language hreflang block
  html = html.replace(/^[ \t]*<title>[\s\S]*?<\/title>\r?\n?/m, "");
  html = html.replace(/^[ \t]*<meta\s+name="description"[^>]*>\r?\n?/gm, "");
  html = html.replace(/^[ \t]*<link\s+rel="canonical"[^>]*>\r?\n?/gm, "");
  html = html.replace(/^[ \t]*<link\s+rel="alternate"\s+hreflang="[^"]*"[^>]*>\r?\n?/gm, "");
  html = html.replace(/^[ \t]*<meta\s+property="og:[^"]*"[^>]*>\r?\n?/gm, "");
  html = html.replace(/^[ \t]*<meta\s+name="twitter:[^"]*"[^>]*>\r?\n?/gm, "");

  const seoBlock = buildSeoHeadBlock(locale, page);
  html = html.replace(/(<meta\s+name="viewport"[^>]*>)/i, `$1\n${seoBlock}`);

  // 3. Process bilingual content blocks & i18n text/html/placeholder attributes
  html = processLangBlocks(html, locale.blockLang);
  html = processI18nAttributes(html, locale);

  // 4. Replace #langToggle with SSR 11-language dropdown menu (crawlable + zero-flash)
  html = html.replace(
    /<button\b[^>]*\bid="langToggle"[^>]*>[\s\S]*?<\/button>/,
    buildLangMenuMarkup(locale, page)
  );

  if (page.pageId === "home") {
    const swarmMeta = locale.shotMeta && locale.shotMeta.swarm;
    if (swarmMeta) {
      html = html
        .replace(/(<span\b[^>]*\bid="heroFigCode"[^>]*>)[\s\S]*?(<\/span>)/, `$1${escapeHtmlText(swarmMeta.fig)}$2`)
        .replace(/(<span\b[^>]*\bid="heroFigDesc"[^>]*>)[\s\S]*?(<\/span>)/, `$1${escapeHtmlText(swarmMeta.desc)}$2`);
    }
  }

  if (page.pageId === "plugins") {
    const peopleUnit = t(locale, "plg.contribPeopleUnit") || "contributors";
    const pluginsUnit = t(locale, "plg.contribPluginsUnit") || "plugins";
    const peopleStr = locale.code === "en" ? "1 contributor" : `1 ${peopleUnit}`;
    const pluginsStr = `${PLUGIN_TOTAL} ${pluginsUnit}`;
    html = html
      .replace(/(<div\b[^>]*\bid="contribHudDate"[^>]*>)[\s\S]*?(<\/div>)/, `$1${escapeHtmlText(formatStaticContribDate(locale))}$2`)
      .replace(/(<span\b[^>]*\bid="contribHudPeople"[^>]*>)[\s\S]*?(<\/span>)/, `$1${escapeHtmlText(peopleStr)}$2`)
      .replace(/(<span\b[^>]*\bid="contribHudPlugins"[^>]*>)[\s\S]*?(<\/span>)/, `$1${escapeHtmlText(pluginsStr)}$2`);
  }

  // 5. Rewrite localized screenshots
  html = html.replace(/\.\/assets\/shots\/([a-zA-Z0-9._-]+)/g, (_, fname) => resolveShotPath(locale.code, fname));

  // 6. Rewrite assets & scripts to root-absolute + load lightweight per-locale JS bundle
  html = html
    .replace(/\.\/assets\/(models|agents)\/([a-zA-Z0-9._-]+)/g, `/assets/$1/$2?v=${ASSET_VER}`)
    .replace(/\.\/assets\//g, "/assets/")
    .replace(/\.\/styles\.css(?:\?v=[^"']*)?/g, `/styles.css?v=${ASSET_VER}`)
    .replace(/\.\/i18n-data\.js(?:\?v=[^"']*)?/g, `/locales/${locale.code}.js?v=${ASSET_VER}`)
    .replace(/\.\/plugins-data\.js(?:\?v=[^"']*)?/g, `/plugins-data.js?v=${ASSET_VER}`)
    .replace(/\.\/app\.js(?:\?v=[^"']*)?/g, `/app.js?v=${ASSET_VER}`);

  // 7. Rewrite internal page links to locale-aware clean URLs (preserving #hash anchors)
  html = html.replace(
    /href="\.\/(index|harness|plugins|docs|download)\.html(#[^"]*)?"/g,
    (_, stem, hash) => `href="${localizedHref(locale, `${stem}.html`, hash || "")}"`
  );

  // 8. Localize data-lightbox-caption & screenshot alt texts for non-Chinese pages
  if (locale.blockLang === "en") {
    html = html.replace(
      /\sdata-lightbox-caption="[^"]*"\s+data-lightbox-caption-en="([^"]*)"/g,
      (_, enCap) => ` data-lightbox-caption="${enCap}" data-lightbox-caption-en="${enCap}"`
    );
    const altMap = {
      "Reeve Swarm 蜂群并发与 Git Worktree 隔离沙箱实机截图（深色模式）": "Reeve Swarm concurrent Git Worktree sandbox screenshot (Dark)",
      "Reeve Swarm 蜂群并发与 Git Worktree 隔离沙箱实机截图（浅色模式）": "Reeve Swarm concurrent Git Worktree sandbox screenshot (Light)",
      "Reeve AI Design Board 多方案设计画板实机截图（深色模式）": "Reeve Design Studio multi-variant canvas screenshot (Dark)",
      "Reeve AI Design Board 多方案设计画板实机截图（浅色模式）": "Reeve Design Studio multi-variant canvas screenshot (Light)",
      "Reeve 跨智能体实时共享黑板实机截图（深色模式）": "Reeve live cross-agent shared blackboard screenshot (Dark)",
      "Reeve 跨智能体实时共享黑板实机截图（浅色模式）": "Reeve live cross-agent shared blackboard screenshot (Light)",
      "Reeve LoopForge 2D 自动化流程画布实机截图（深色模式）": "Reeve LoopForge 2D visual automation canvas screenshot (Dark)",
      "Reeve LoopForge 2D 自动化流程画布实机截图（浅色模式）": "Reeve LoopForge 2D visual automation canvas screenshot (Light)",
      "Reeve OS 级沙箱与权限审批设置实机截图（深色模式）": "Reeve OS execution sandbox and approval settings screenshot (Dark)",
      "Reeve OS 级沙箱与权限审批设置实机截图（浅色模式）": "Reeve OS execution sandbox and approval settings screenshot (Light)",
      "Reeve 对话内原生生成式 UI 图表实机截图（深色模式）": "Reeve native in-chat Generative UI charts screenshot (Dark)",
      "Reeve 对话内原生生成式 UI 仪表板实机截图（浅色模式）": "Reeve native in-chat Generative UI dashboard screenshot (Light)",
      "Reeve 多角色阶段流水线与双 CLI 并行实机截图（浅色）": "Reeve multi-role stage pipeline and parallel CLI screenshot (Light)",
      "Reeve 多角色阶段流水线与双 CLI 并行实机截图": "Reeve multi-role stage pipeline and parallel CLI screenshot (Dark)",
      "Reeve OS 沙箱与工具权限设置实机截图（浅色）": "Reeve OS sandbox and tool permissions settings screenshot (Light)",
      "Reeve OS 沙箱与工具权限设置实机截图": "Reeve OS sandbox and tool permissions settings screenshot (Dark)",
      "Reeve 四列任务 DAG 看板实机截图（浅色）": "Reeve four-column task DAG Kanban board screenshot (Light)",
      "Reeve 四列任务 DAG 看板实机截图": "Reeve four-column task DAG Kanban board screenshot (Dark)",
      "Reeve LoopForge 2D 自动化画布实机截图（浅色）": "Reeve LoopForge 2D automation canvas screenshot (Light)",
      "Reeve LoopForge 2D 自动化画布实机截图": "Reeve LoopForge 2D automation canvas screenshot (Dark)",
      "Reeve 跨智能体实时共享黑板实机截图（浅色）": "Reeve live cross-agent shared blackboard screenshot (Light)",
      "Reeve 跨智能体实时共享黑板实机截图": "Reeve live cross-agent shared blackboard screenshot (Dark)",
      "Reeve 知识库与长期记忆实机截图（浅色）": "Reeve Aide knowledge base and long-term memory screenshot (Light)",
      "Reeve 知识库与长期记忆实机截图": "Reeve Aide knowledge base and long-term memory screenshot (Dark)",
      "Reeve Design Board 多方案设计画板实机界面（深色）": "Reeve Design Studio multi-variant workspace screenshot (Dark)",
      "Reeve Design Board 多方案设计画板实机界面（浅色）": "Reeve Design Studio multi-variant workspace screenshot (Light)",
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

function emitLocaleJsBundles() {
  for (const locale of LOCALES) {
    const runtimePack = {
      code: locale.code,
      htmlLang: locale.htmlLang,
      nativeName: locale.nativeName,
      shortLabel: locale.shortLabel,
      titles: locale.titles,
      descriptions: locale.descriptions,
      categoryMap: locale.categoryMap,
      slotNames: locale.slotNames,
      shotMeta: locale.shotMeta,
      strings: locale.strings
    };
    const js = `window.REEVE_LOCALES=${JSON.stringify(LOCALE_MENU_LIST)};window.REEVE_LOCALE=${JSON.stringify(runtimePack)};\n`;
    fs.writeFileSync(path.join(LOCALES_DIR, `${locale.code}.js`), js, "utf8");
  }
}

function generateSitemap() {
  const today = new Date().toISOString().slice(0, 10);
  const urlEntries = [];

  for (const page of PAGES) {
    const enUrl = pageUrl(EN_LOCALE, page.slug);
    const altLinks = [
      ...LOCALES.map((l) => `    <xhtml:link rel="alternate" hreflang="${l.hreflang}" href="${pageUrl(l, page.slug)}" />`),
      `    <xhtml:link rel="alternate" hreflang="x-default" href="${enUrl}" />`
    ].join("\n");

    for (const locale of LOCALES) {
      urlEntries.push(`  <url>
    <loc>${pageUrl(locale, page.slug)}</loc>
    <lastmod>${today}</lastmod>
    <priority>${page.priority}</priority>
${altLinks}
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
  const cleaned = html
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/<script\b[\s\S]*?<\/script>/gi, "")
    .replace(/<style\b[\s\S]*?<\/style>/gi, "")
    .replace(/<div\b[^>]*\bid="langMenuWrap"[\s\S]*?<\/div>\s*<\/div>/g, "");
  const cjkMatches = cleaned.match(/[\u4e00-\u9fff]+/g);
  if (cjkMatches && cjkMatches.length) {
    console.warn(`[WARN] Stray CJK in ${relPath}:`, [...new Set(cjkMatches)].slice(0, 12));
    return cjkMatches.length;
  }
  return 0;
}

function main() {
  emitLocaleJsBundles();

  for (const locale of LOCALES) {
    fs.mkdirSync(locale.outDir, { recursive: true });
  }

  let totalStrayCjk = 0;
  let builtCount = 0;

  for (const page of PAGES) {
    const tplHtml = fs.readFileSync(path.join(TEMPLATES_DIR, page.file), "utf8");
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

  console.log(`Built ${builtCount} static HTML pages (${LOCALES.length} locales × ${PAGES.length} pages) + ${LOCALES.length} locale JS packs + sitemap.xml + robots.txt`);
  console.log(`English static HTML stray CJK audit: ${totalStrayCjk === 0 ? "PASS (0 stray CJK)" : `FOUND ${totalStrayCjk}`}`);
  if (totalStrayCjk > 0) process.exitCode = 1;
}

main();
