#!/usr/bin/env node
// Syncs all official plugins metadata, brand icons, bilingual locales, auth/config schemas,
// and static vector previews from the Reeve official plugins directory -> ReeveWebsite.
// Usage: node scripts/sync-plugins-data.mjs [path/to/Reeve/plugins]

import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SITE_ROOT = path.resolve(__dirname, "..");
const REEVE_PLUGINS_DIR = path.resolve(
  process.argv[2] || path.join(SITE_ROOT, "..", "Reeve", "plugins")
);

const ICONS_OUT = path.join(SITE_ROOT, "assets", "plugin-icons");
const PREVIEWS_OUT = path.join(SITE_ROOT, "assets", "plugin-previews");
const DATA_OUT = path.join(SITE_ROOT, "plugins-data.js");

function loadExistingPlugins() {
  if (!fs.existsSync(DATA_OUT)) return new Map();
  const code = fs.readFileSync(DATA_OUT, "utf8");
  const sandbox = { window: {} };
  vm.runInNewContext(code, sandbox, { filename: "plugins-data.js" });
  const arr = Array.isArray(sandbox.window.REEVE_OFFICIAL_PLUGINS)
    ? sandbox.window.REEVE_OFFICIAL_PLUGINS
    : [];
  return new Map(arr.map((p) => [p.id, p]));
}

function readJsonIfExists(filePath) {
  if (!fs.existsSync(filePath)) return null;
  try {
    return JSON.parse(fs.readFileSync(filePath, "utf8"));
  } catch {
    return null;
  }
}

function isPureMonoSvg(svg) {
  if (!svg.includes("currentColor")) return false;
  const hexColors = new Set(
    (svg.match(/#[0-9a-fA-F]{3,8}/g) || []).map((c) => c.toLowerCase())
  );
  // Icons with multi-color brand fills (e.g. posthog) must NOT use CSS invert(1)
  return hexColors.size === 0;
}

function summarizeAuth(auth) {
  if (!auth || !Array.isArray(auth.methods) || !auth.methods.length) return null;
  const methods = auth.methods.map((m) => {
    const type = String(m.type || "").trim();
    const out = {
      type,
      id: String(m.id || type),
      label: String(m.label || type)
    };
    if (m.cli && m.cli.provider) out.provider = String(m.cli.provider);
    if (m.oauth && Array.isArray(m.oauth.scopes)) out.scopesCount = m.oauth.scopes.length;
    if (Array.isArray(m.fields) && m.fields.length) {
      out.fieldsCount = m.fields.length;
      out.envNames = m.fields.map((f) => String(f.env || f.key || "")).filter(Boolean);
    }
    return out;
  });
  return {
    summary: String(auth.summary || ""),
    docsUrl: String(auth.docsUrl || ""),
    defaultMethod: String(auth.defaultMethod || ""),
    methods
  };
}

function summarizeConfigSchema(schema) {
  const fields = Array.isArray(schema)
    ? schema
    : schema && Array.isArray(schema.fields)
      ? schema.fields
      : [];
  if (!fields.length) return null;
  return {
    summary: schema && typeof schema.summary === "string" ? schema.summary : "",
    fields: fields.map((f) => ({
      key: String(f.key || ""),
      label: String(f.label || f.title || f.key || ""),
      description: String(f.description || ""),
      type: String(f.type || "string"),
      required: Boolean(f.required),
      default: f.default !== undefined ? f.default : null
    }))
  };
}

function main() {
  const registryPath = path.join(REEVE_PLUGINS_DIR, "registry.json");
  if (!fs.existsSync(registryPath)) {
    throw new Error(`Registry not found: ${registryPath}`);
  }
  const registry = JSON.parse(fs.readFileSync(registryPath, "utf8"));
  const entries = Array.isArray(registry.plugins) ? registry.plugins : [];
  const existingMap = loadExistingPlugins();

  fs.mkdirSync(ICONS_OUT, { recursive: true });
  fs.mkdirSync(PREVIEWS_OUT, { recursive: true });

  // Clean old previews before copying fresh ones
  for (const f of fs.readdirSync(PREVIEWS_OUT)) {
    fs.rmSync(path.join(PREVIEWS_OUT, f), { force: true });
  }

  let iconsCopied = 0;
  let previewsCopied = 0;
  let authCount = 0;
  let configCount = 0;
  let bilingualCount = 0;

  const outList = entries.map((item) => {
    const pid = item.id;
    const pDir = path.join(REEVE_PLUGINS_DIR, pid);
    const mf = readJsonIfExists(path.join(pDir, "reeve.plugin.json")) || {};
    const prev = existingMap.get(pid) || {};

    // 1. Sync icon.svg
    const iconSrc = path.join(pDir, "icon.svg");
    let iconUrl = prev.icon || `/assets/plugin-icons/${pid}.svg`;
    let mono = Boolean(prev.mono);
    if (fs.existsSync(iconSrc)) {
      let svgText = fs.readFileSync(iconSrc, "utf8");
      const pureMono = isPureMonoSvg(svgText);
      // Preserve website's explicit mono behavior for single-color/dual-color dark icons,
      // while ensuring multi-color PostHog's currentColor silhouette remains visible on both dark & light.
      if (pid === "posthog" && svgText.includes("currentColor")) {
        svgText = svgText.replace(/currentColor/g, "#8c96a8");
        mono = false;
      } else if (pureMono) {
        mono = true;
      }
      fs.writeFileSync(path.join(ICONS_OUT, `${pid}.svg`), svgText, "utf8");
      iconUrl = `/assets/plugin-icons/${pid}.svg`;
      iconsCopied++;
    }

    // 2. Sync static previews (manifest.previews)
    const previews = [];
    if (Array.isArray(mf.previews)) {
      for (const rel of mf.previews) {
        const cleanRel = String(rel || "").replace(/^\/+/, "");
        if (!cleanRel || cleanRel.includes("..")) continue;
        const abs = path.join(pDir, cleanRel);
        if (!fs.existsSync(abs)) continue;
        const ext = path.extname(cleanRel).toLowerCase();
        const base = path.basename(cleanRel, ext);
        const destName = `${pid}-${base}${ext}`;
        fs.copyFileSync(abs, path.join(PREVIEWS_OUT, destName));
        previews.push(`/assets/plugin-previews/${destName}`);
        previewsCopied++;
      }
    }

    // 3. Read bilingual locale/{zh,en}.json
    const localeDir = path.join(pDir, "locale");
    const zhLocale = readJsonIfExists(path.join(localeDir, "zh.json"));
    const enLocale = readJsonIfExists(path.join(localeDir, "en.json"));
    const locales = [];
    if (fs.existsSync(localeDir)) {
      for (const f of fs.readdirSync(localeDir).sort()) {
        if (f.endsWith(".json")) locales.push(f.slice(0, -5));
      }
    }
    if (locales.includes("zh") && locales.includes("en")) bilingualCount++;

    const auth = summarizeAuth(mf.auth);
    if (auth) authCount++;

    const configSchema = summarizeConfigSchema(mf.configSchema);
    if (configSchema && configSchema.fields.length) configCount++;

    const dependencies = Array.isArray(mf.dependencies)
      ? mf.dependencies.map((d) => ({
          pluginId: String(d.pluginId || ""),
          versionRange: String(d.versionRange || "*"),
          optional: Boolean(d.optional)
        }))
      : [];

    const tools = Array.isArray(mf.tools)
      ? mf.tools.map((tl) => ({
          name: String(tl.name || ""),
          description: String(tl.description || ""),
          readOnly: Boolean(tl.readOnly)
        }))
      : Array.isArray(prev.tools)
        ? prev.tools
        : [];

    const slots = Array.isArray(mf.slots)
      ? mf.slots.map((s) => ({
          slot: String(s.slot || ""),
          id: s.id ? String(s.id) : undefined,
          title: String(s.title || ""),
          description: String(s.description || "")
        }))
      : Array.isArray(prev.slots)
        ? prev.slots
        : [];

    const skills = Array.isArray(mf.skills)
      ? mf.skills.map((sk) => ({
          name: String(sk.name || ""),
          description: String(sk.description || "")
        }))
      : Array.isArray(prev.skills)
        ? prev.skills
        : [];

    const themes = Array.isArray(mf.themes)
      ? mf.themes.map((th) => ({
          id: String(th.id || ""),
          name: String(th.name || th.id || ""),
          accentDark: String((th.dark && th.dark.accent) || ""),
          accentLight: String((th.light && th.light.accent) || "")
        }))
      : Array.isArray(prev.themes)
        ? prev.themes
        : [];

    const record = {
      id: pid,
      name: (zhLocale && zhLocale.title) || item.name || mf.name || prev.name || pid,
      version: item.version || mf.version || prev.version || "1.0.0",
      reeveVersion: item.reeveVersion || mf.reeveVersion || prev.reeveVersion || ">=0.1.020",
      contractVersion: Number(mf.contractVersion || item.contractVersion || 1),
      kind: item.kind || mf.kind || prev.kind || "worker",
      category: item.category || prev.category || "基础设施",
      tags: Array.isArray(item.tags) ? item.tags : prev.tags || [],
      description:
        (zhLocale && zhLocale.description) ||
        item.description ||
        mf.description ||
        prev.description ||
        "",
      permissions: Array.isArray(item.permissions)
        ? item.permissions
        : Array.isArray(mf.permissions)
          ? mf.permissions
          : prev.permissions || [],
      permissionRisk: item.permissionRisk || prev.permissionRisk || "low",
      sha256: item.sha256 || prev.sha256 || "",
      runtimeRequirements: Array.isArray(item.runtimeRequirements)
        ? item.runtimeRequirements
        : prev.runtimeRequirements || [],
      featured: Boolean(item.featured),
      icon: iconUrl,
      mono,
      tools,
      slots,
      skills,
      themes,
      nameEn: (enLocale && enLocale.title) || prev.nameEn || "",
      descriptionEn: (enLocale && enLocale.description) || prev.descriptionEn || "",
      runtimeRequirementsEn: Array.isArray(prev.runtimeRequirementsEn)
        ? prev.runtimeRequirementsEn
        : [],
      author: item.author || prev.author || "Reeve Official",
      addedAt: item.addedAt || prev.addedAt || "2026-11-30T12:00:00+08:00"
    };

    if (zhLocale && zhLocale.detail) record.detail = zhLocale.detail;
    if (enLocale && enLocale.detail) record.detailEn = enLocale.detail;
    if (locales.length) record.locales = locales;
    if (previews.length) record.previews = previews;
    if (auth) record.auth = auth;
    if (configSchema && configSchema.fields.length) record.configSchema = configSchema;
    if (dependencies.length) record.dependencies = dependencies;

    return record;
  });

  const banner =
    `// Auto-generated from official MokitaStark/reeve-plugins registry.json (${outList.length} official plugins, bilingual zh/en + auth + configSchema + previews + sha256)\n`;
  fs.writeFileSync(
    DATA_OUT,
    `${banner}window.REEVE_OFFICIAL_PLUGINS = ${JSON.stringify(outList, null, 2)};\n`,
    "utf8"
  );

  console.log(
    `Synced ${outList.length} plugins: ${iconsCopied} icons, ${previewsCopied} previews, ${authCount} unified-auth, ${configCount} configSchema, ${bilingualCount} bilingual locales.`
  );
}

main();
