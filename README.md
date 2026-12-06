# Reeve 官方网站（`usereeve.si`）

Reeve 原生多智能体工程工作台与 Production Agent Harness 官方网站（零框架构建依赖纯静态多页面架构，支持 11 种语言 SEO 预编译，可直接部署至 Cloudflare Pages、GitHub Pages 或 Vercel）。

## 页面与文件结构

- `templates/`：单源 HTML 模板（`index.html`、`harness.html`、`plugins.html`、`docs.html`、`download.html`）
- `scripts/sync-plugins-data.mjs`：从官方插件仓库同步全部 86 款插件元数据、品牌图标、静态矢量预览图、统一授权（`manifest.auth`）、配置表单（`configSchema`）、双语 `locale/{zh,en}.json` 与 `SHA-256` 摘要至 `plugins-data.js`、`assets/plugin-icons/`、`assets/plugin-previews/`
- `scripts/build-i18n.mjs`：11 国语言静态站点编译器，结合 `templates/*.html` 与 `locales/*.json` 生成根目录英文页面、10 个国际语言子目录（共 55 个静态 HTML）、`locales/*.js` 运行时语言包、`sitemap.xml` 与 `robots.txt`，并自动审计英文页零中文残留
- `plugins.html` / `zh/plugins.html`：插件生态独立专页（86 款官方内置工具/连接器插件与 6 套 20 令牌液态玻璃主题可搜索筛选目录、Worker OS 强沙箱、23 款统一授权与 7 款配置表单筛选、静态矢量界面预览画廊、三大生产级插件平台底座、7 大原生插槽协议、四大清单形态、`/create` 四类型生成、`reeve plugin` CLI、官方 AI Skills 与实时 GitHub 贡献墙）
- `docs.html` / `zh/docs.html`：使用文档独立中心（GitHub/Gitee 双源安装、旗舰 CLI、模型与 20 款 ACP CLI、全量斜杠指令速查、命令与 Worker 插件 OS 沙箱、三端协同与 Personal Cloud Node、Design WCAG 2.1 审计、LoopForge 混调、插件 CLI 与安全契约、Ed25519 双源验签更新）
- `harness.html` / `download.html` / `index.html`：首页（三端 × 双态闭环展示）、八大支柱 Agent Harness 架构专页与双源签名下载/CLI/Cloud Node/移动端发布页
- `_worker.js`：Cloudflare Pages Edge Worker（实时代理版本、插件市场索引、插件静态资产与贡献者时间轴，自动识别多语言路由）
- `styles.css` & `app.js`：克制极简工程设计系统与跨页运行时

## 本地构建与预览

```bash
# 重新编译中英双语静态页面与 sitemap.xml
node scripts/build-i18n.mjs

# 本地静态预览
python3 -m http.server 8765
```

浏览器访问 `http://127.0.0.1:8765/`（英文）或 `http://127.0.0.1:8765/zh/`（简体中文）即可预览全部页面。
