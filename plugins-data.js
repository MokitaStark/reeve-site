// Auto-generated from official MokitaStark/reeve-plugins registry.json (86 official plugins, bilingual zh/en + auth + configSchema + previews + sha256)
window.REEVE_OFFICIAL_PLUGINS = [
  {
    "id": "docker",
    "name": "Docker 连接",
    "version": "1.1.0",
    "reeveVersion": ">=0.1.020",
    "contractVersion": 1,
    "kind": "worker",
    "category": "基础设施",
    "tags": [
      "docker",
      "container",
      "compose",
      "devops"
    ],
    "description": "接入本地或远程 Docker 守护进程（支持 Unix Socket、Docker Context、TCP/TLS 与 Named Pipe），提供连通性检查、容器启停与命令执行、日志流解复用、资源监控及 Compose 状态编排工具。",
    "permissions": [
      "docker:socket",
      "network:docker",
      "process:docker-compose",
      "fs:project-config"
    ],
    "permissionRisk": "high",
    "sha256": "3ffe9013bcd28bf64d1537f005da2485b047e0275925e2014b5880cf10b68be2",
    "runtimeRequirements": [
      "Docker Engine / Docker Desktop（或远程 DOCKER_HOST）"
    ],
    "featured": true,
    "icon": "/assets/plugin-icons/docker.svg",
    "mono": false,
    "tools": [
      {
        "name": "status",
        "description": "探测 Docker 连接状态，自动解析活跃端点与本机 Docker Context，返回守护进程版本、系统信息与容器/镜像统计。",
        "readOnly": true
      },
      {
        "name": "connect",
        "description": "验证并切换当前项目的 Docker 连接配置，支持通过 endpoint 或 Docker Context 接入，并可选择持久化到项目 .reeve/docker.json。",
        "readOnly": false
      },
      {
        "name": "list_containers",
        "description": "列出 Docker 容器，默认仅返回运行中容器，可按状态、名称或 Compose 项目过滤。",
        "readOnly": true
      },
      {
        "name": "inspect_container",
        "description": "查看单个容器的详细运行状态、健康检查、端口绑定、挂载卷、网络及脱敏环境变量。",
        "readOnly": true
      },
      {
        "name": "container_logs",
        "description": "读取容器标准输出/错误日志（自动解析 Docker 多路复用流帧头并限制最大输出体积）。",
        "readOnly": true
      },
      {
        "name": "container_stats",
        "description": "获取运行中容器的瞬时资源统计（CPU 百分比、内存用量/上限、网络收发、块设备 IO 与 PID 数量）。",
        "readOnly": true
      },
      {
        "name": "start_container",
        "description": "启动指定的已停止容器。",
        "readOnly": false
      },
      {
        "name": "stop_container",
        "description": "优雅停止运行中的容器。",
        "readOnly": false
      },
      {
        "name": "restart_container",
        "description": "重启指定容器。",
        "readOnly": false
      },
      {
        "name": "exec_container",
        "description": "在运行中的容器内执行明确命令与参数，返回退出码、stdout 与 stderr。",
        "readOnly": false
      },
      {
        "name": "list_images",
        "description": "列出本地 Docker 镜像及标签、大小与创建时间。",
        "readOnly": true
      },
      {
        "name": "list_networks",
        "description": "列出 Docker 网络、驱动类型、作用域与 IPAM 子网信息。",
        "readOnly": true
      },
      {
        "name": "list_volumes",
        "description": "列出 Docker 数据卷及驱动、挂载点与作用域信息。",
        "readOnly": true
      },
      {
        "name": "compose_status",
        "description": "检测项目目录内的 Compose 配置文件并查询关联服务容器的运行状态。",
        "readOnly": true
      },
      {
        "name": "compose_up",
        "description": "在项目目录后台启动 Compose 服务（docker compose up -d）。",
        "readOnly": false
      },
      {
        "name": "compose_down",
        "description": "停止并清理项目 Compose 服务容器与网络（默认保留数据卷）。",
        "readOnly": false
      }
    ],
    "slots": [
      {
        "slot": "right_panel",
        "id": "panel",
        "title": "Docker 容器",
        "description": "实时查看 Docker 守护进程连通性、运行容器状态与快捷巡检指令"
      }
    ],
    "skills": [
      {
        "name": "docker-connection",
        "description": "使用 Reeve Docker 插件探测守护进程连接、排查容器故障与操作 Compose 服务的工作流约束。"
      }
    ],
    "themes": [],
    "nameEn": "Docker Connector",
    "descriptionEn": "Connects to local or remote Docker daemons (Unix Socket, Docker Context, TCP/TLS, Named Pipe) for health checks, container lifecycle & exec, demuxed log streams, resource stats, and Compose orchestration.",
    "runtimeRequirementsEn": [
      "Requires environment variable(s): DOCKER_HOST (or project config)."
    ],
    "author": "Reeve Official",
    "addedAt": "2026-11-16T11:17:49+08:00"
  },
  {
    "id": "database",
    "name": "数据库连接",
    "version": "1.1.0",
    "reeveVersion": ">=0.1.020",
    "contractVersion": 1,
    "kind": "worker",
    "category": "数据存储",
    "tags": [
      "sqlite",
      "postgres",
      "mysql",
      "sql"
    ],
    "description": "接入 SQLite（内置零依赖）、PostgreSQL（原生 Wire 协议 / psql）与 MySQL 数据库，提供连接管理、表结构自省、只读安全查询与受控 SQL 执行能力。",
    "permissions": [
      "network:database",
      "fs:project-db",
      "fs:project-config",
      "process:db-cli"
    ],
    "permissionRisk": "high",
    "sha256": "62de160625ab5771c351549c88d01845508e3ef919179da05c765a7f04a5f1d1",
    "runtimeRequirements": [
      "SQLite 内置开箱即用；PostgreSQL 原生协议内置；MySQL 需本机 mysql CLI"
    ],
    "featured": true,
    "icon": "/assets/plugin-icons/database.svg",
    "mono": false,
    "tools": [
      {
        "name": "status",
        "description": "探测当前数据库连接状态，自动发现项目 SQLite 文件、环境变量 DATABASE_URL 或 .reeve/database.json 预设，返回引擎版本与可用连接列表。",
        "readOnly": true
      },
      {
        "name": "connect",
        "description": "验证并切换当前项目的活跃数据库连接，支持 SQLite 文件路径或 PostgreSQL/MySQL DSN；持久化时仅保存脱敏端点与环境变量名，不落盘明文密码。",
        "readOnly": false
      },
      {
        "name": "list_tables",
        "description": "列出当前数据库中的表与视图名称、类型及估算行数。",
        "readOnly": true
      },
      {
        "name": "describe_table",
        "description": "查看指定数据表的列定义、数据类型、可空性、默认值、主键与索引结构。",
        "readOnly": true
      },
      {
        "name": "query",
        "description": "执行严格只读 SQL 查询（仅允许单条 SELECT/WITH/EXPLAIN/SHOW/PRAGMA 只读语句，自动限制返回行数并对敏感列脱敏）。",
        "readOnly": true
      },
      {
        "name": "execute",
        "description": "在执行模式下执行受控 DDL/DML SQL 语句（如建表、插入、更新或删除），返回变更结果与耗时。",
        "readOnly": false
      }
    ],
    "slots": [
      {
        "slot": "right_panel",
        "id": "panel",
        "title": "数据库连接",
        "description": "查看本地 SQLite / PostgreSQL / MySQL 连接状态并自省表结构"
      }
    ],
    "skills": [
      {
        "name": "database-workflow",
        "description": "使用 Reeve 数据库插件排查数据结构、执行只读查询与保护凭据安全的操作规范。"
      }
    ],
    "themes": [],
    "nameEn": "Database Connector",
    "descriptionEn": "Connects to SQLite (zero-dep built-in), PostgreSQL (native wire protocol / psql), and MySQL for connection management, schema introspection, safe read-only queries, and controlled SQL execution.",
    "runtimeRequirementsEn": [
      "SQLite & PostgreSQL wire protocol built in; MySQL requires local mysql CLI."
    ],
    "author": "Reeve Official",
    "addedAt": "2026-11-16T11:17:49+08:00"
  },
  {
    "id": "http-client",
    "name": "HTTP 接口调试",
    "version": "1.1.0",
    "reeveVersion": ">=0.1.020",
    "contractVersion": 1,
    "kind": "worker",
    "category": "接口调试",
    "tags": [
      "http",
      "rest",
      "graphql",
      "openapi"
    ],
    "description": "面向 REST 与 GraphQL 的接口调试插件：支持 GET/HEAD 只读探测、全方法 HTTP 请求、OpenAPI 文档摘要、环境预设（${ENV} 占位符）及请求/响应凭据脱敏。",
    "permissions": [
      "network:http",
      "fs:project-config",
      "fs:project-read"
    ],
    "permissionRisk": "medium",
    "sha256": "24b65c2cbc5152041123dae4845ebcc8ff20ad2044f4121cec285f6c8f3eeb33",
    "runtimeRequirements": [
      "仅需内置 fetch"
    ],
    "featured": true,
    "icon": "/assets/plugin-icons/http-client.svg",
    "mono": false,
    "tools": [
      {
        "name": "list_profiles",
        "description": "列出当前项目的 HTTP 接口环境预设（含 baseUrl 与脱敏默认请求头）。",
        "readOnly": true
      },
      {
        "name": "save_profile",
        "description": "保存或切换项目的 HTTP 环境预设（如 local、staging）；凭据请使用 ${ENV_VAR} 占位符，避免明文写入配置文件。",
        "readOnly": false
      },
      {
        "name": "get",
        "description": "发送只读 HTTP GET 或 HEAD 请求并返回状态码、耗时、脱敏响应头与结构化响应体。",
        "readOnly": true
      },
      {
        "name": "request",
        "description": "发送完整 HTTP 请求（GET/POST/PUT/PATCH/DELETE/OPTIONS/HEAD），支持 JSON、表单或文本请求体。",
        "readOnly": false
      },
      {
        "name": "graphql",
        "description": "向 GraphQL 端点发送 Query 或 Mutation 请求并返回结构化 data 与 errors。",
        "readOnly": false
      },
      {
        "name": "inspect_openapi",
        "description": "从 HTTP URL 或项目工作区相对 JSON 文件读取 OpenAPI / Swagger 规范并生成精简接口端点目录。",
        "readOnly": true
      }
    ],
    "slots": [
      {
        "slot": "right_panel",
        "id": "panel",
        "title": "HTTP 调试",
        "description": "查看环境预设与 OpenAPI 规范，支持快速探测本地或远端只读接口"
      }
    ],
    "skills": [
      {
        "name": "http-api-testing",
        "description": "使用 Reeve HTTP 接口调试插件探测健康检查、阅读 OpenAPI 契约与安全传递鉴权头的操作指南。"
      }
    ],
    "themes": [],
    "nameEn": "HTTP API Debugger",
    "descriptionEn": "REST & GraphQL debugger supporting read-only GET/HEAD probes, full-method HTTP requests, OpenAPI summaries, environment presets (${ENV}), and automatic request/response secret redaction.",
    "runtimeRequirementsEn": [
      "Zero external dependencies — runs locally offline out of the box."
    ],
    "author": "Reeve Official",
    "addedAt": "2026-11-16T11:17:49+08:00"
  },
  {
    "id": "git-forge",
    "name": "GitHub / GitLab 协同",
    "version": "1.1.0",
    "reeveVersion": ">=0.1.020",
    "contractVersion": 1,
    "kind": "worker",
    "category": "研发协同",
    "tags": [
      "github",
      "gitlab",
      "pr",
      "ci"
    ],
    "description": "自动识别工作区 Git 远端（GitHub、GitLab 及自建实例），提供仓库概览、PR/MR 与 Issue 查询、CI/Pipeline 流水线诊断，以及受控创建 PR/MR 与评论协同能力。",
    "permissions": [
      "network:git-forge",
      "process:git",
      "fs:project-read"
    ],
    "permissionRisk": "high",
    "sha256": "1e2d77efbd94574af2ea3f4c70cd8d385527772ac0c4b7f17e88320886cbebc4",
    "runtimeRequirements": [
      "项目 Git 仓库；私有仓库建议配置 GITHUB_TOKEN / GH_TOKEN / GITLAB_TOKEN 或登录 gh CLI"
    ],
    "featured": true,
    "icon": "/assets/plugin-icons/git-forge.svg",
    "mono": false,
    "tools": [
      {
        "name": "repo_info",
        "description": "自动解析项目 Git remote（支持 github.com 与 gitlab.com / 自建 GitLab），检查远端仓库元数据与当前 Token 鉴权状态。",
        "readOnly": true
      },
      {
        "name": "list_pull_requests",
        "description": "列出远端仓库的 Pull Requests（GitHub）或 Merge Requests（GitLab）。",
        "readOnly": true
      },
      {
        "name": "get_pull_request",
        "description": "查看指定 PR / MR 的详细描述、合入分支、变更统计与最近评论。",
        "readOnly": true
      },
      {
        "name": "list_issues",
        "description": "列出远端仓库的 Issue 列表。",
        "readOnly": true
      },
      {
        "name": "list_ci_runs",
        "description": "查看远端仓库最近的 CI 运行记录（GitHub Actions Workflow Runs 或 GitLab Pipelines）。",
        "readOnly": true
      },
      {
        "name": "create_pull_request",
        "description": "在远端仓库创建 Pull Request（GitHub）或 Merge Request（GitLab），需要环境变量中的访问令牌。",
        "readOnly": false
      },
      {
        "name": "comment_issue_or_pr",
        "description": "向指定 Issue 或 PR/MR 添加评论（GitLab 默认评论 Merge Request，可通过 targetType=\"issue\" 指定 Issue）。",
        "readOnly": false
      }
    ],
    "slots": [
      {
        "slot": "right_panel",
        "id": "panel",
        "title": "代码仓协同",
        "description": "识别远端 GitHub / GitLab 仓库并同步 PR/MR、Issue 与 CI 状态"
      }
    ],
    "skills": [
      {
        "name": "git-forge-workflow",
        "description": "在 Reeve 中读取远端 Issue、PR/MR、CI 状态并安全发起远端协作的指南。"
      }
    ],
    "themes": [],
    "nameEn": "GitHub & GitLab Forge",
    "descriptionEn": "Auto-detect GitHub, GitLab, and self-hosted Git remotes to inspect repositories, pull/merge requests, issues, and CI pipelines, plus create PRs/MRs and post review comments.",
    "runtimeRequirementsEn": [
      "Requires environment variable(s): GITHUB_TOKEN, GH_TOKEN, GITLAB_TOKEN (or project config)."
    ],
    "author": "Reeve Official",
    "addedAt": "2026-11-16T11:17:49+08:00",
    "detail": "## 核心能力\n\n- **多平台远端自动识别**：解析工作区 `.git/config` 中的远端坐标，原生兼容 GitHub.com、GitHub Enterprise、GitLab.com 与私有部署 GitLab 实例。\n- **只读研发态势洞察**：一站式查看仓库元数据、开放与历史 PR/MR 详情与变更统计、按标签筛选的 Issue 列表，以及 GitHub Actions / GitLab Pipelines 最近运行状态。\n- **受控协作写入**：在确认分支状态后，可直接发起草稿或正式 PR/MR，并向指定 Issue 或 PR/MR 发表评审评论。\n- **纵深安全鉴权**：支持 GitHub CLI 浏览器无交互授权、GitHub OAuth 2.0 PKCE 或加密托管个人访问令牌，全程内置 SSRF 与越界符号链接防护，绝不回显明文令牌。",
    "detailEn": "## Key Capabilities\n\n- **Automatic Remote Detection**: Parses workspace `.git/config` remotes across GitHub.com, GitHub Enterprise, GitLab.com, and self-hosted GitLab instances.\n- **Read-Only Delivery Visibility**: Inspect repository metadata, pull/merge request diffs and review threads, label-filtered issues, and recent GitHub Actions or GitLab Pipeline runs.\n- **Controlled Collaboration**: Open draft or ready PRs/MRs and post targeted comments to issues or review threads directly from agent workflows.\n- **Defense-in-Depth Auth**: Supports GitHub CLI web login, GitHub OAuth 2.0 PKCE, and encrypted personal access tokens, with built-in SSRF guards, symlink checks, and strict token redaction.",
    "locales": [
      "en",
      "zh"
    ],
    "auth": {
      "summary": "通过 GitHub CLI 一键浏览器授权、GitHub OAuth 2.0，或加密托管 GitHub / GitLab Token",
      "docsUrl": "https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/managing-your-personal-access-tokens",
      "defaultMethod": "gh",
      "methods": [
        {
          "type": "cli_session",
          "id": "gh",
          "label": "GitHub CLI 浏览器授权",
          "provider": "gh"
        },
        {
          "type": "oauth2",
          "id": "oauth2",
          "label": "GitHub OAuth 2.0 授权"
        },
        {
          "type": "token",
          "id": "api-token",
          "label": "Personal Access Token 连接",
          "fieldsCount": 3,
          "envNames": [
            "GITHUB_TOKEN",
            "GITLAB_TOKEN",
            "GITLAB_API_BASE_URL"
          ]
        }
      ]
    }
  },
  {
    "id": "ports",
    "name": "端口与网络探针",
    "version": "1.1.0",
    "reeveVersion": ">=0.1.020",
    "contractVersion": 1,
    "kind": "worker",
    "category": "网络诊断",
    "tags": [
      "ports",
      "tcp",
      "tls",
      "dns",
      "network"
    ],
    "description": "跨平台排查本机端口占用进程、TCP 服务连通性、TLS 证书有效期与 DNS 解析状态，全部工具均为只读诊断。",
    "permissions": [
      "network:probe",
      "process:port-inspect"
    ],
    "permissionRisk": "high",
    "sha256": "355b9ff5e8f831ae3c5e661c8dd4a6aac36f416db16512aadbe6eee21ca05dd2",
    "runtimeRequirements": [
      "开箱即用（自动适配 lsof / ss / netstat）"
    ],
    "featured": false,
    "icon": "/assets/plugin-icons/ports.svg",
    "mono": false,
    "tools": [
      {
        "name": "list_listening",
        "description": "列出本机正在监听的 TCP 端口及对应进程名称与 PID（支持按端口或进程名过滤）。",
        "readOnly": true
      },
      {
        "name": "check_port",
        "description": "检查单个本机端口的占用进程详情及回环 TCP 连通性（用于排查端口冲突或确认本地服务是否已启动）。",
        "readOnly": true
      },
      {
        "name": "probe_tcp",
        "description": "测试远端或本地主机的 TCP 端口连通性与连接耗时（毫秒）。",
        "readOnly": true
      },
      {
        "name": "probe_tls",
        "description": "连接 TLS 服务并检查证书主题、颁发者、SAN 域名、过期时间与剩余有效天数。",
        "readOnly": true
      },
      {
        "name": "dns_lookup",
        "description": "解析指定域名的 IPv4/IPv6 地址、CNAME、MX 或 TXT 记录。",
        "readOnly": true
      }
    ],
    "slots": [
      {
        "slot": "right_panel",
        "id": "panel",
        "title": "端口与网络",
        "description": "排查本机活跃监听端口、进程占用与指定端口连通性"
      }
    ],
    "skills": [
      {
        "name": "network-port-diagnostics",
        "description": "定位本地服务端口冲突、TCP 不通与 TLS 证书异常的只读诊断流程。"
      }
    ],
    "themes": [],
    "nameEn": "Ports & Network Probe",
    "descriptionEn": "Cross-platform read-only diagnostics for local port listeners, TCP connectivity, TLS certificate expiration, and DNS resolution.",
    "runtimeRequirementsEn": [
      "Ready out of the box (auto-detects local lsof / ss / netstat)."
    ],
    "author": "Reeve Official",
    "addedAt": "2026-11-16T11:17:49+08:00"
  },
  {
    "id": "unity",
    "name": "Unity 引擎",
    "version": "1.1.0",
    "reeveVersion": ">=0.1.020",
    "contractVersion": 1,
    "kind": "worker",
    "category": "游戏引擎",
    "tags": [
      "unity",
      "csharp",
      "game-engine",
      "urp",
      "hdrp"
    ],
    "description": "面向 Unity 工程的官方插件：识别 ProjectVersion/Packages/URP/HDRP 与 BuildSettings，解析 .unity 场景/.prefab 预制体/.asmdef 程序集，自动发现本机 Unity Editor，分析 Editor.log 编译报错并执行 EditMode/PlayMode 无头测试与批处理构建。",
    "permissions": [
      "fs:project-read",
      "fs:project-config",
      "process:unity-editor"
    ],
    "permissionRisk": "high",
    "sha256": "197b835984f207ad418e1f56e902a56bd1717254680a465cb69e4b970dcef73d",
    "runtimeRequirements": [
      "Unity 工程目录（含 ProjectSettings/ProjectVersion.txt）；执行无头测试/构建需本机安装 Unity Editor"
    ],
    "featured": true,
    "icon": "/assets/plugin-icons/unity.svg",
    "mono": true,
    "tools": [
      {
        "name": "detect_project",
        "description": "识别当前工作区内的 Unity 工程结构，解析 Unity 版本、ProjectSettings、Packages/manifest.json（含 URP/HDRP/TestFramework 等关键包）、BuildSettings 场景列表及 .sln/.csproj 状态。",
        "readOnly": true
      },
      {
        "name": "discover_editors",
        "description": "跨平台探测本机受信任目录与环境变量 UNITY_EDITOR_PATH 安装的 Unity Editor 版本列表，并与当前工程所需 Unity 版本进行匹配校验。",
        "readOnly": true
      },
      {
        "name": "connect",
        "description": "设置当前会话的 Unity Editor 路径或工程子目录配置，并可选择持久化到 .reeve/unity.json（不含密钥）。",
        "readOnly": false
      },
      {
        "name": "inspect_assets",
        "description": "跳过 Library/Temp/Obj/Logs 等巨型缓存目录，扫描 Unity 工程内的 C# 脚本、场景、预制体、Shader 及解析后的 .asmdef 程序集定义。",
        "readOnly": true
      },
      {
        "name": "inspect_scene_or_prefab",
        "description": "只读解析 Unity YAML 格式的 .unity 场景或 .prefab 预制体文件，提取 GameObject 层级树、激活状态、组件列表并通过 .meta 文件解析挂载的 MonoBehaviour 脚本。",
        "readOnly": true
      },
      {
        "name": "lint_project_integrity",
        "description": "无需启动 Unity 即可静态校验工程完整性：检查孤立 .meta 文件、重复 GUID、失效的 EditorBuildSettings 场景路径及重复/损坏的 .asmdef 定义。",
        "readOnly": true
      },
      {
        "name": "read_editor_logs",
        "description": "只读分析 Unity Editor.log 或工作区内指定日志文件，结构化提取 C# 编译错误（error CSxxxx）、Shader 错误、异常堆栈与最近日志片段。",
        "readOnly": true
      },
      {
        "name": "run_tests",
        "description": "调用本机 Unity Editor 以 -batchmode -nographics 无头模式运行 EditMode 或 PlayMode 测试，生成并解析 NUnit TestResults.xml 结果。",
        "readOnly": false
      },
      {
        "name": "run_batchmode",
        "description": "以受控参数调用 Unity -batchmode -nographics -quit 执行指定静态方法（-executeMethod）或切换构建目标，并解析日志诊断结果。",
        "readOnly": false
      }
    ],
    "slots": [
      {
        "slot": "right_panel",
        "id": "panel",
        "title": "Unity 引擎",
        "description": "自动识别 Unity 工程版本、渲染管线、本机编辑器与完整性状态"
      }
    ],
    "skills": [
      {
        "name": "unity-project-workflow",
        "description": "Unity 工程结构、.meta 文件规范、Asmdef 模块化、场景 YAML 解析与无头测试/构建最佳实践。"
      }
    ],
    "themes": [],
    "nameEn": "Unity Engine",
    "descriptionEn": "Official Unity plugin: detects ProjectVersion/Packages/URP/HDRP & BuildSettings, parses .unity/.prefab/.asmdef files, locates local Unity Editors, analyzes Editor.log errors, and runs headless tests & batch builds.",
    "runtimeRequirementsEn": [
      "Unity project directory; headless tests & builds require a local Unity Editor."
    ],
    "author": "Reeve Official",
    "addedAt": "2026-11-16T11:17:49+08:00"
  },
  {
    "id": "unreal",
    "name": "Unreal Engine（UE）",
    "version": "1.1.0",
    "reeveVersion": ">=0.1.020",
    "contractVersion": 1,
    "kind": "worker",
    "category": "游戏引擎",
    "tags": [
      "unreal",
      "ue5",
      "ue4",
      "cpp",
      "blueprint",
      "game-engine"
    ],
    "description": "面向 Unreal Engine（UE4/UE5）工程的官方插件：识别 .uproject、Config/*.ini 与 .uplugin，解析 C++ .Build.cs/.Target.cs 模块依赖，发现本机引擎与 UBT/UAT 工具链，分析 Saved/Logs 并执行编译、Automation 测试与打包校验。",
    "permissions": [
      "fs:project-read",
      "fs:project-config",
      "process:unreal-editor",
      "process:ubt"
    ],
    "permissionRisk": "high",
    "sha256": "80c72b1e430abc9b77559042dada834778a1ad3e823a00f848e8413c4805950d",
    "runtimeRequirements": [
      "UE 工程目录（含 *.uproject）；编译/测试/打包需本机安装 Unreal Engine"
    ],
    "featured": true,
    "icon": "/assets/plugin-icons/unreal.svg",
    "mono": true,
    "tools": [
      {
        "name": "detect_project",
        "description": "识别当前工作区中的 *.uproject 工程，解析 EngineAssociation、Modules、Plugins、TargetPlatforms、Config/DefaultEngine.ini（默认地图/Lumen/Nanite/RHI）以及 .uplugin / .Target.cs 概览。",
        "readOnly": true
      },
      {
        "name": "discover_engines",
        "description": "跨平台探测本机受信任目录、Epic Launcher 与 UE_ENGINE_ROOT 配置的 Unreal Engine 4/5 根目录、Build.version 版本号，以及工具链可用状态。",
        "readOnly": true
      },
      {
        "name": "connect",
        "description": "设置当前会话的 Unreal Engine 根目录或工程子目录配置，并可选择持久化到 .reeve/unreal.json。",
        "readOnly": false
      },
      {
        "name": "inspect_modules",
        "description": "跳过 Intermediate/Saved/Binaries/DerivedDataCache 等缓存目录，解析 C++ .Build.cs 模块依赖与 .Target.cs 目标配置，列出 C++ 源码、.uplugin 插件及 Content 地图/资产统计。",
        "readOnly": true
      },
      {
        "name": "lint_project_integrity",
        "description": "无需启动 UE 即可静态检查工程完整性：校验 .uproject 模块与 .Build.cs 对齐、DefaultEngine.ini 默认关卡是否存在，以及 UCLASS/USTRUCT 头文件的 *.generated.h 顺序与 GENERATED_BODY() 规范。",
        "readOnly": true
      },
      {
        "name": "read_logs",
        "description": "只读分析 Saved/Logs/*.log（默认自动定位最新日志文件），结构化提取编译错误、Fatal error、Ensure 断言、Automation 测试输出与日志尾部。",
        "readOnly": true
      },
      {
        "name": "build_target",
        "description": "调用 UnrealBuildTool（Build.sh / Build.bat）编译指定 Target（如 MyGameEditor）、平台与配置，解析编译器错误与警告诊断。",
        "readOnly": false
      },
      {
        "name": "run_automation_tests",
        "description": "以无头模式（-nullrhi -unattended）调用 UnrealEditor-Cmd 执行 Automation 测试，并解析生成的测试报告或控制台测试结果。",
        "readOnly": false
      },
      {
        "name": "run_uat",
        "description": "调用 RunUAT 执行 BuildCookRun 打包校验（归档目录严格限制在工作区内），返回执行状态与错误摘要。",
        "readOnly": false
      }
    ],
    "slots": [
      {
        "slot": "right_panel",
        "id": "panel",
        "title": "Unreal 引擎",
        "description": "自动识别 .uproject 引擎关联、C++ 模块依赖与本机 UE 实例"
      }
    ],
    "skills": [
      {
        "name": "unreal-project-workflow",
        "description": "Unreal Engine（UE4/UE5）工程结构、.uproject/.Build.cs 模块依赖、UHT 反射宏与无头编译测试最佳实践。"
      }
    ],
    "themes": [],
    "nameEn": "Unreal Engine (UE)",
    "descriptionEn": "Official UE4/UE5 plugin: inspects .uproject, Config/*.ini, .uplugin, and C++ .Build.cs/.Target.cs dependencies, discovers local UBT/UAT toolchains, analyzes Saved/Logs, and runs builds & Automation tests.",
    "runtimeRequirementsEn": [
      "Unreal Engine project (*.uproject); build & Automation tests require local UE installation."
    ],
    "author": "Reeve Official",
    "addedAt": "2026-11-16T11:17:49+08:00"
  },
  {
    "id": "godot",
    "name": "Godot 引擎",
    "version": "1.1.0",
    "reeveVersion": ">=0.1.020",
    "contractVersion": 1,
    "kind": "worker",
    "category": "游戏引擎",
    "tags": [
      "godot",
      "gdscript",
      "csharp",
      "tscn",
      "game-engine"
    ],
    "description": "面向 Godot 3/4 工程的官方插件：解析 project.godot、export_presets.cfg 与 .tscn 场景节点/信号树，提供零依赖 res:// 引用与 class_name 静态校验，探测本机 Godot CLI 并支持无头脚本检查、GUT/GdUnit4 测试与导出构建。",
    "permissions": [
      "fs:project-read",
      "fs:project-config",
      "process:godot"
    ],
    "permissionRisk": "high",
    "sha256": "2f9e4bbb79d69bc242dffdaca2b52e4b9faceed64228bfdc098a66ec6dff088d",
    "runtimeRequirements": [
      "Godot 工程目录（含 project.godot）；无头校验/测试/导出需本机安装 Godot CLI"
    ],
    "featured": true,
    "icon": "/assets/plugin-icons/godot.svg",
    "mono": false,
    "tools": [
      {
        "name": "detect_project",
        "description": "识别当前工作区的 project.godot 工程，解析项目名称、Godot 版本/渲染器特性、主场景、Autoload 单例、Input 动作、插件（含 GUT/GdUnit4 探测）及 export_presets.cfg 导出预设。",
        "readOnly": true
      },
      {
        "name": "discover_editors",
        "description": "跨平台探测本机受信任目录与环境变量 GODOT_BIN 安装的 Godot 3/4 可执行程序，并查询 --version 版本与 Mono/C# 支持状态。",
        "readOnly": true
      },
      {
        "name": "connect",
        "description": "设置当前会话的 Godot CLI 可执行路径或工程子目录配置，并可选择持久化到 .reeve/godot.json。",
        "readOnly": false
      },
      {
        "name": "inspect_project_files",
        "description": "跳过 .godot/.import/bin/obj 等缓存目录，列出 Godot 工程中的 .gd 脚本、.cs 脚本、.tscn 场景、.tres 资源、.gdshader 着色器、.gdextension 与 addons。",
        "readOnly": true
      },
      {
        "name": "inspect_scene",
        "description": "只读解析 Godot 文本场景文件（.tscn），提取外部资源（脚本/子场景）、节点层级树（类型、挂载脚本、所属分组）与信号连接（signal/from/to/method）。",
        "readOnly": true
      },
      {
        "name": "lint_project_references",
        "description": "无需启动 Godot 二进制的纯只读静态完整性校验：检查 project.godot、.tscn/.tres 外部资源与 .gd preload/load 中断链的 res:// 路径、重复 class_name 定义以及 .tscn 中失效的信号节点路径。",
        "readOnly": true
      },
      {
        "name": "read_logs",
        "description": "只读分析 Godot 运行日志（支持工作区内指定 logPath，或自动读取本机 Godot app_userdata/<ProjectName>/logs/godot.log），提取 SCRIPT ERROR、Parse Error、ERROR、WARNING 与最近日志尾部。",
        "readOnly": true
      },
      {
        "name": "check_scripts",
        "description": "调用本机 Godot CLI（--headless --check-only）校验指定 .gd 脚本或整个工程加载时的 GDScript 语法与解析错误。",
        "readOnly": false
      },
      {
        "name": "run_tests",
        "description": "自动识别项目内的 GUT（addons/gut）或 GdUnit4（addons/gdUnit4）框架，或运行指定测试场景/脚本，在 --headless 模式下返回结构化测试通过/失败统计。",
        "readOnly": false
      },
      {
        "name": "export_build",
        "description": "校验 export_presets.cfg 中的导出预设后，以 --headless 模式调用 Godot 导出包或可执行构建（输出路径严格限制在工作区内）。",
        "readOnly": false
      }
    ],
    "slots": [
      {
        "slot": "right_panel",
        "id": "panel",
        "title": "Godot 引擎",
        "description": "自动解析 project.godot、主场景配置与 res:// 静态引用完整性"
      }
    ],
    "skills": [
      {
        "name": "godot-project-workflow",
        "description": "Godot 3/4 工程规范：project.godot 配置、.tscn 场景树与信号约定、GDScript 2.0 类型安全、res:// 静态校验与 GUT/GdUnit4 无头测试。"
      }
    ],
    "themes": [],
    "nameEn": "Godot Engine",
    "descriptionEn": "Official Godot 3/4 plugin: parses project.godot, export_presets.cfg, and .tscn scene/signal trees, validates res:// & class_name references offline, and runs headless Godot CLI checks, GUT/GdUnit4 tests, and exports.",
    "runtimeRequirementsEn": [
      "Godot project (project.godot); headless checks & exports require local Godot CLI."
    ],
    "author": "Reeve Official",
    "addedAt": "2026-11-16T11:17:49+08:00"
  },
  {
    "id": "vercel",
    "name": "Vercel 部署连接",
    "version": "1.2.0",
    "reeveVersion": ">=0.1.020",
    "contractVersion": 1,
    "kind": "worker",
    "category": "云服务与部署",
    "tags": [
      "vercel",
      "deploy",
      "nextjs",
      "domains",
      "edge-config",
      "cron",
      "rollback",
      "devops"
    ],
    "description": "接入 Vercel REST API 与本地 .vercel/project.json、vercel.json 配置，提供部署监控、构建日志排查、域名 DNS/SSL 诊断、Edge Config、脱敏环境变量管理及即时回滚与发布提升。",
    "permissions": [
      "network:vercel",
      "fs:project-read"
    ],
    "permissionRisk": "medium",
    "sha256": "b7a76ce22188fe1b14d3aae6363e2a02effc5313118d96605560ceac035cba3b",
    "runtimeRequirements": [
      "需配置环境变量 VERCEL_TOKEN"
    ],
    "featured": true,
    "icon": "/assets/plugin-icons/vercel.svg",
    "mono": true,
    "tools": [
      {
        "name": "list_projects",
        "description": "列出当前 Vercel 账号或团队下的项目列表。",
        "readOnly": true
      },
      {
        "name": "get_project",
        "description": "获取 Vercel 项目详情、关联 Git 仓库与生产域名（未传 projectId 时自动读取项目目录 .vercel/project.json）。",
        "readOnly": true
      },
      {
        "name": "inspect_project_config",
        "description": "读取本地 vercel.json 与云端项目配置概览，汇总 Cron Jobs 定时任务、路由规则、Node 版本、构建命令与函数区域。",
        "readOnly": true
      },
      {
        "name": "inspect_domains",
        "description": "诊断项目绑定的所有域名验证状态及 DNS/SSL 配置健康度（识别 misconfigured、验证记录与 CNAME/A 解析建议）。",
        "readOnly": true
      },
      {
        "name": "list_edge_configs",
        "description": "列出当前账号或团队下的 Vercel Edge Config 配置存储及条目数量/体积摘要。",
        "readOnly": true
      },
      {
        "name": "list_deployments",
        "description": "列出项目的最近部署记录，支持按环境（production/preview）与构建状态过滤。",
        "readOnly": true
      },
      {
        "name": "get_deployment",
        "description": "查看指定部署的详细信息、Git 提交信息、访问 URL 与错误摘要。",
        "readOnly": true
      },
      {
        "name": "get_deployment_events",
        "description": "获取指定部署的构建日志与事件流，用于只读排查构建失败原因（自动脱敏）。",
        "readOnly": true
      },
      {
        "name": "list_env_vars",
        "description": "只读列出项目环境变量的键名、类型与生效环境（严格脱敏，绝不返回明文值）。",
        "readOnly": true
      },
      {
        "name": "trigger_redeploy",
        "description": "基于已有部署 ID 触发一次重新部署。",
        "readOnly": false
      },
      {
        "name": "rollback_or_promote_deployment",
        "description": "受控执行生产环境 Instant Rollback（即时回滚至指定历史部署）或 Promote（提升指定部署为生产版本）。",
        "readOnly": false
      },
      {
        "name": "upsert_env_var",
        "description": "在 Vercel 项目中新增或更新环境变量（返回值仅确认键名与目标环境，不回显明文值）。",
        "readOnly": false
      }
    ],
    "slots": [
      {
        "slot": "right_panel",
        "id": "panel",
        "title": "Vercel 部署",
        "description": "识别本地项目与 vercel.json 配置并同步最近部署与域名健康概览"
      }
    ],
    "skills": [
      {
        "name": "vercel-deploy-workflow",
        "description": "指导智能体安全排查 Vercel 部署失败、诊断域名 DNS/SSL、检查 Cron Jobs / Edge Config、核对环境变量与执行受控回滚/提升。"
      }
    ],
    "themes": [],
    "nameEn": "Vercel Deployments",
    "descriptionEn": "Connect to the Vercel REST API alongside local .vercel/project.json and vercel.json configs for deployment monitoring, build log triage, DNS/SSL diagnostics, Edge Config, redacted env vars, and instant rollbacks.",
    "runtimeRequirementsEn": [
      "Requires environment variable(s): VERCEL_TOKEN (or project config)."
    ],
    "author": "Reeve Official",
    "addedAt": "2026-11-17T14:22:44+08:00",
    "detail": "## 核心能力\n\n- **本地与云端配置聚合**：自动读取 `.vercel/project.json` 与 `vercel.json`，汇总项目元数据、Cron Jobs 定时任务、路由规则与团队上下文。\n- **部署监控与日志排障**：按环境（Production / Preview）与构建状态检索部署记录，拉取自动脱敏的构建事件流，快速定位失败根因。\n- **域名与边缘诊断**：并发检查绑定域名的验证状态、DNS 解析建议与 SSL 配置健康度，并支持查看团队下的 Edge Config 存储概览。\n- **受控发布治理**：只读列出环境变量键名且绝不暴露明文值；支持受控触发重部署、生产环境 Instant Rollback 即时回滚、Promote 提升发布及环境变量写入。",
    "detailEn": "## Key Capabilities\n\n- **Unified Project Context**: Automatically parses local `.vercel/project.json` and `vercel.json` to surface project bindings, Cron Jobs, routing rules, and team scopes.\n- **Deployment & Build Log Triage**: Filter deployments by environment or build state and fetch automatically redacted build event streams to pinpoint failures fast.\n- **Domain & Edge Diagnostics**: Audit domain verification, DNS records, and SSL health concurrently, alongside Edge Config store summaries.\n- **Controlled Release Actions**: Inspect environment variable metadata without ever exposing plaintext secrets, and execute guarded redeployments, Instant Rollbacks, production promotions, or env var updates.",
    "locales": [
      "en",
      "zh"
    ],
    "auth": {
      "summary": "通过 Vercel CLI 浏览器一键授权，或加密保存 Vercel Personal Access Token",
      "docsUrl": "https://vercel.com/docs/rest-api",
      "defaultMethod": "vercel",
      "methods": [
        {
          "type": "cli_session",
          "id": "vercel",
          "label": "Vercel CLI 浏览器授权",
          "provider": "vercel",
          "fieldsCount": 1,
          "envNames": [
            "VERCEL_TEAM_ID"
          ]
        },
        {
          "type": "token",
          "id": "api-token",
          "label": "Access Token 连接",
          "fieldsCount": 2,
          "envNames": [
            "VERCEL_TOKEN",
            "VERCEL_TEAM_ID"
          ]
        }
      ]
    }
  },
  {
    "id": "supabase",
    "name": "Supabase 连接",
    "version": "1.2.0",
    "reeveVersion": ">=0.1.020",
    "contractVersion": 1,
    "kind": "worker",
    "category": "数据存储",
    "tags": [
      "supabase",
      "postgres",
      "rls",
      "migrations",
      "branching",
      "edge-functions",
      "storage",
      "auth"
    ],
    "description": "接入 Supabase Management API 与项目数据面，自动识别本地 config.toml 与 migrations，支持表结构自省、RLS 安全审计、迁移比对、Postgres 慢查询诊断与分支查询。",
    "permissions": [
      "network:supabase",
      "fs:project-read"
    ],
    "permissionRisk": "medium",
    "sha256": "ee8cc069770c592ae6d83043e0df380bf1f60520eec399e7972f04686c3f1aea",
    "runtimeRequirements": [
      "需配置 SUPABASE_ACCESS_TOKEN 和/或 SUPABASE_SERVICE_ROLE_KEY"
    ],
    "featured": true,
    "icon": "/assets/plugin-icons/supabase.svg",
    "mono": false,
    "tools": [
      {
        "name": "project_info",
        "description": "识别本地 supabase/config.toml 与 .env 配置，并查询 Supabase 项目元数据与服务健康状态。",
        "readOnly": true
      },
      {
        "name": "list_tables",
        "description": "列出 Supabase 数据库表结构与列信息（优先通过 Management API 查询，若仅配置数据面密钥则回退至 PostgREST OpenAPI 自省）。",
        "readOnly": true
      },
      {
        "name": "audit_rls_policies",
        "description": "通过只读查询 pg_class 与 pg_policies 审计指定 Schema 下所有表的 Row Level Security（RLS）开启状态、强制策略与缺失风险。",
        "readOnly": true
      },
      {
        "name": "inspect_migrations",
        "description": "对比远端 supabase_migrations.schema_migrations 已应用历史与项目本地 supabase/migrations/*.sql 文件，识别未应用迁移与远端独有版本。",
        "readOnly": true
      },
      {
        "name": "diagnose_postgres_logs",
        "description": "诊断 Postgres 慢查询（pg_stat_statements）与近期 postgres_logs 日志事件，自动脱敏凭据并在单项扩展未启用时优雅降级。",
        "readOnly": true
      },
      {
        "name": "list_branches",
        "description": "列出 Supabase 项目的 Database Branching 分支（预览分支 / 持久分支、绑定 Git 分支与状态）。",
        "readOnly": true
      },
      {
        "name": "run_readonly_sql",
        "description": "执行只读 SQL 查询（仅允许单条 SELECT / WITH / EXPLAIN / SHOW，自动拦截写操作并对敏感列脱敏）。",
        "readOnly": true
      },
      {
        "name": "list_edge_functions",
        "description": "列出 Supabase 项目中的 Edge Functions 名称、状态、版本与 JWT 验证设置。",
        "readOnly": true
      },
      {
        "name": "list_storage_buckets",
        "description": "列出 Supabase Storage 存储桶配置（公开性、文件大小限制与允许 MIME 类型）。",
        "readOnly": true
      },
      {
        "name": "list_auth_users",
        "description": "分页查看 Supabase Auth 用户概览（邮箱自动脱敏，仅返回 ID、状态与时间戳）。",
        "readOnly": true
      },
      {
        "name": "invoke_edge_function",
        "description": "调用指定的 Supabase Edge Function 并返回状态码与响应体。",
        "readOnly": false
      },
      {
        "name": "execute_sql",
        "description": "通过 Supabase Management API 受控执行 DDL/DML SQL（如迁移验证、数据修复）。",
        "readOnly": false
      }
    ],
    "slots": [
      {
        "slot": "right_panel",
        "id": "panel",
        "title": "Supabase",
        "description": "识别本地 Supabase 配置并同步数据表、RLS 安全告警与迁移差异概览"
      }
    ],
    "skills": [
      {
        "name": "supabase-workflow",
        "description": "指导智能体安全探测 Supabase 表结构、审计 RLS 策略、比对迁移、排查 Postgres 慢查询与调试 Edge Functions。"
      }
    ],
    "themes": [],
    "nameEn": "Supabase Connector",
    "descriptionEn": "Integrate Supabase Management and data-plane APIs with local config.toml and migration detection for schema introspection, RLS audits, migration diffs, Postgres slow-query diagnostics, and branches.",
    "runtimeRequirementsEn": [
      "Requires environment variable(s): SUPABASE_ACCESS_TOKEN, SUPABASE_SERVICE_ROLE_KEY (or project config)."
    ],
    "author": "Reeve Official",
    "addedAt": "2026-11-17T14:22:44+08:00",
    "detail": "## 核心能力\n\n- **本地工程自动识别**：读取工作区 `supabase/config.toml`、`supabase/migrations/*.sql` 与 `.env` 中的项目引用，零阻塞呈现本地与云端就绪状态。\n- **数据库安全与迁移审计**：通过 `audit_rls_policies` 检查公开表是否遗漏 Row Level Security 策略，使用 `inspect_migrations` 对比本地迁移文件与远端已应用记录。\n- **性能诊断与数据面协同**：拉取 `pg_stat_statements` 慢查询与近期 `postgres_logs` 日志（自动脱敏），支持 Database Branching 分支列表、只读 SQL 自省、Edge Functions 调试、Storage 存储桶与邮箱脱敏的 Auth 用户概览。\n- **多重安全鉴权**：支持 Supabase CLI 浏览器一键授权或加密托管 Access Token 与可选数据面密钥，凭据仅注入当前插件独立进程。",
    "detailEn": "## Key Capabilities\n\n- **Workspace Auto-Detection**: Reads local `supabase/config.toml`, `supabase/migrations/*.sql`, and `.env` project references with zero blocking requests on initial panel load.\n- **RLS Security & Migration Audits**: Inspect public tables for missing Row Level Security policies via `audit_rls_policies` and diff local migration files against remote `schema_migrations` history.\n- **Postgres & Data-Plane Diagnostics**: Analyze `pg_stat_statements` slow queries and redacted `postgres_logs`, list Database Branches, run guarded read-only SQL, inspect Storage buckets and redacted Auth users, and invoke Edge Functions.\n- **Isolated Authentication**: Sign in via Supabase CLI browser login or store encrypted Personal Access Tokens and optional service-role credentials scoped strictly to this plugin worker.",
    "locales": [
      "en",
      "zh"
    ],
    "auth": {
      "summary": "通过 Supabase CLI 浏览器一键授权，或保存 Management / 数据面凭据",
      "docsUrl": "https://supabase.com/docs/reference/api/introduction",
      "defaultMethod": "supabase",
      "methods": [
        {
          "type": "cli_session",
          "id": "supabase",
          "label": "Supabase CLI 浏览器授权",
          "provider": "supabase",
          "fieldsCount": 2,
          "envNames": [
            "SUPABASE_URL",
            "SUPABASE_SERVICE_ROLE_KEY"
          ]
        },
        {
          "type": "token",
          "id": "api-token",
          "label": "Access Token 连接",
          "fieldsCount": 3,
          "envNames": [
            "SUPABASE_ACCESS_TOKEN",
            "SUPABASE_URL",
            "SUPABASE_SERVICE_ROLE_KEY"
          ]
        }
      ]
    }
  },
  {
    "id": "cloudflare",
    "name": "Cloudflare 边缘连接",
    "version": "1.2.0",
    "reeveVersion": ">=0.1.020",
    "contractVersion": 1,
    "kind": "worker",
    "category": "云服务与部署",
    "tags": [
      "cloudflare",
      "workers",
      "pages",
      "d1",
      "r2",
      "queues",
      "dns",
      "kv",
      "cdn"
    ],
    "description": "接入 Cloudflare API v4 与本地 wrangler.toml / wrangler.jsonc 配置，覆盖 Workers、Pages、D1 只读查询、R2、Queues、受控 KV 读写、DNS 管理与 CDN 缓存清理。",
    "permissions": [
      "network:cloudflare",
      "fs:project-read"
    ],
    "permissionRisk": "medium",
    "sha256": "6a12dfcd81c7dad541b9be11686266930f049898fdf2ca2d35ebad4c2de38212",
    "runtimeRequirements": [
      "需配置环境变量 CLOUDFLARE_API_TOKEN"
    ],
    "featured": true,
    "icon": "/assets/plugin-icons/cloudflare.svg",
    "mono": false,
    "tools": [
      {
        "name": "account_overview",
        "description": "识别本地 wrangler.toml / wrangler.jsonc 配置（含 D1/R2/KV/Queues 绑定数量），验证 Cloudflare API Token 并列出可用账户。",
        "readOnly": true
      },
      {
        "name": "list_workers",
        "description": "列出 Cloudflare 账户下的 Workers 脚本列表。",
        "readOnly": true
      },
      {
        "name": "list_worker_deployments",
        "description": "列出指定 Workers 脚本的历史部署与灰度版本分布（省略 scriptName 时尝试从本地 wrangler 配置读取）。",
        "readOnly": true
      },
      {
        "name": "list_pages_projects",
        "description": "列出账户下的 Cloudflare Pages 项目与生产域名。",
        "readOnly": true
      },
      {
        "name": "list_pages_deployments",
        "description": "查看指定 Cloudflare Pages 项目的最近部署记录与阶段状态。",
        "readOnly": true
      },
      {
        "name": "list_d1_databases",
        "description": "列出 Cloudflare 账户下的 D1 SQLite 数据库及表数量/容量摘要。",
        "readOnly": true
      },
      {
        "name": "query_d1_readonly",
        "description": "对指定 D1 数据库执行严格只读 SQL 查询（仅放行单条 SELECT / WITH / EXPLAIN / 白名单 PRAGMA，自动截断行数并对敏感列脱敏）。",
        "readOnly": true
      },
      {
        "name": "list_r2_buckets",
        "description": "列出 Cloudflare 账户下的 R2 对象存储桶及区域与存储级别。",
        "readOnly": true
      },
      {
        "name": "list_queues",
        "description": "列出 Cloudflare 账户下的 Queues 队列及生产者/消费者数量。",
        "readOnly": true
      },
      {
        "name": "list_kv_namespaces",
        "description": "列出账户下的 Workers KV 命名空间。",
        "readOnly": true
      },
      {
        "name": "get_kv_value",
        "description": "只读读取指定 Workers KV 命名空间中单个键的值（自动对敏感键名与敏感凭据文本脱敏并限长截断）。",
        "readOnly": true
      },
      {
        "name": "put_kv_value",
        "description": "向指定 Workers KV 命名空间受控写入键值（支持设置过期秒数，返回值不回显明文值）。",
        "readOnly": false
      },
      {
        "name": "list_dns_records",
        "description": "查询指定 Cloudflare Zone 的 DNS 解析记录。",
        "readOnly": true
      },
      {
        "name": "upsert_dns_record",
        "description": "在指定 Cloudflare Zone 中创建或更新 DNS 解析记录（传入 recordId 为更新，省略为新建）。",
        "readOnly": false
      },
      {
        "name": "purge_cache",
        "description": "清理指定 Cloudflare Zone 的 CDN 缓存（支持按 URL 列表精准清理或全量清理）。",
        "readOnly": false
      }
    ],
    "slots": [
      {
        "slot": "right_panel",
        "id": "panel",
        "title": "Cloudflare",
        "description": "识别 Wrangler 配置并同步 Workers / D1 / R2 / Queues 边缘概览"
      }
    ],
    "skills": [
      {
        "name": "cloudflare-edge-workflow",
        "description": "指导智能体在 Reeve 中排查 Cloudflare Workers / Pages / D1 / R2 / Queues / KV 与 DNS 边缘资源。"
      }
    ],
    "themes": [],
    "nameEn": "Cloudflare Edge",
    "descriptionEn": "Connect to Cloudflare API v4 and local wrangler.toml / wrangler.jsonc configs to inspect Workers, Pages, read-only D1 SQL, R2, Queues, KV, DNS records, and cache purges.",
    "runtimeRequirementsEn": [
      "Requires environment variable(s): CLOUDFLARE_API_TOKEN (or project config)."
    ],
    "author": "Reeve Official",
    "addedAt": "2026-11-17T14:22:44+08:00",
    "detail": "## 核心能力\n\n- **Wrangler 本地自省**：自动识别工作区 `wrangler.toml` / `wrangler.jsonc` / `wrangler.json` 中的项目名、账户 ID 及 D1 / R2 / KV / Queues 绑定。\n- **全栈边缘只读巡检**：涵盖 Workers 脚本与灰度部署版本、Pages 项目与部署阶段、D1 表结构与严格只读 SQL 查询、R2 存储桶、Queues 队列与 DNS 解析记录。\n- **受控变更与防泄密**：支持带 TTL 的 KV 写入、DNS 记录创建/更新以及按 URL 或全量清理 CDN 缓存；D1 与 KV 自动对敏感列与敏感键脱敏，返回体绝不回显明文密钥。\n- **灵活授权与配置**：支持 Wrangler CLI 浏览器一键授权或加密托管最小权限 API Token，并可在插件配置中自定义请求超时、D1 默认行数上限及自动探测开关。",
    "detailEn": "## Key Capabilities\n\n- **Local Wrangler Discovery**: Automatically reads `wrangler.toml`, `wrangler.jsonc`, and `wrangler.json` to infer project names, account IDs, and D1, R2, KV, and Queues bindings.\n- **Read-Only Edge Diagnostics**: Inspect Workers scripts and phased deployments, Pages projects and build stages, D1 databases with strict read-only SQL guards, R2 buckets, Queues, and DNS zones.\n- **Guarded Mutations & Redaction**: Perform controlled KV writes with optional TTL, DNS record upserts, and targeted or full-zone CDN cache purges while automatically redacting sensitive keys and columns.\n- **Flexible Auth & Configuration**: Sign in via Wrangler CLI browser OAuth or an encrypted least-privilege API Token, and customize API timeout, default D1 row limits, and local Wrangler auto-detection.",
    "locales": [
      "en",
      "zh"
    ],
    "previews": [
      "/assets/plugin-previews/cloudflare-panel.svg"
    ],
    "auth": {
      "summary": "通过 Wrangler 浏览器一键授权，或保存最小权限 Cloudflare API Token",
      "docsUrl": "https://developers.cloudflare.com/fundamentals/api/get-started/create-token/",
      "defaultMethod": "wrangler",
      "methods": [
        {
          "type": "cli_session",
          "id": "wrangler",
          "label": "Wrangler 浏览器授权",
          "provider": "wrangler",
          "fieldsCount": 1,
          "envNames": [
            "CLOUDFLARE_ACCOUNT_ID"
          ]
        },
        {
          "type": "token",
          "id": "api-token",
          "label": "API Token 连接",
          "fieldsCount": 2,
          "envNames": [
            "CLOUDFLARE_API_TOKEN",
            "CLOUDFLARE_ACCOUNT_ID"
          ]
        }
      ]
    },
    "configSchema": {
      "summary": "自定义 Cloudflare API 默认超时、D1 只读查询默认行数上限以及是否自动读取本地 wrangler 配置",
      "fields": [
        {
          "key": "defaultTimeoutMs",
          "label": "API 请求超时（毫秒）",
          "description": "调用 Cloudflare API v4 时的单次请求超时上限",
          "type": "number",
          "required": false,
          "default": 15000
        },
        {
          "key": "d1MaxRows",
          "label": "D1 只读查询默认最大行数",
          "description": "未显式传入 limit 时 query_d1_readonly 返回的最大行数",
          "type": "number",
          "required": false,
          "default": 100
        },
        {
          "key": "autoDetectWrangler",
          "label": "自动探测本地 wrangler 配置",
          "description": "自动读取工作区根目录 wrangler.toml / wrangler.jsonc 以推断项目名与账户 ID",
          "type": "boolean",
          "required": false,
          "default": true
        }
      ]
    }
  },
  {
    "id": "sentry",
    "name": "Sentry 错误监控",
    "version": "1.1.0",
    "reeveVersion": ">=0.1.020",
    "contractVersion": 1,
    "kind": "worker",
    "category": "可观测性",
    "tags": [
      "sentry",
      "errors",
      "stacktrace",
      "monitoring"
    ],
    "description": "接入 Sentry REST API（支持 sentry.io 与自建实例），提供项目列表、未解决 Issue 检索、最新异常堆栈提取、Release 查询与 Issue 状态更新能力。",
    "permissions": [
      "network:sentry",
      "fs:project-read"
    ],
    "permissionRisk": "medium",
    "sha256": "41111c22fd14b716ec7d6afb4c896ba0e8a7d135c8eed73dbb90df6626f19cab",
    "runtimeRequirements": [
      "需配置环境变量 SENTRY_AUTH_TOKEN"
    ],
    "featured": true,
    "icon": "/assets/plugin-icons/sentry.svg",
    "mono": false,
    "tools": [
      {
        "name": "list_projects",
        "description": "列出 Sentry 组织下的项目列表。",
        "readOnly": true
      },
      {
        "name": "list_issues",
        "description": "检索 Sentry 项目的异常 Issue 列表（支持按状态、关键字、环境过滤）。",
        "readOnly": true
      },
      {
        "name": "get_issue_details",
        "description": "获取指定 Sentry Issue 的详细信息与最新 Event 的异常堆栈帧（自动脱敏）。",
        "readOnly": true
      },
      {
        "name": "list_releases",
        "description": "列出最近的 Sentry Release 版本及关联的错误统计。",
        "readOnly": true
      },
      {
        "name": "update_issue_status",
        "description": "更新指定 Sentry Issue 的处理状态（resolved / unresolved / ignored）。",
        "readOnly": false
      }
    ],
    "slots": [
      {
        "slot": "right_panel",
        "id": "panel",
        "title": "Sentry 监控",
        "description": "查看 Sentry 凭据状态并同步项目与未解决异常堆栈概览"
      }
    ],
    "skills": [
      {
        "name": "sentry-triage-workflow",
        "description": "指导智能体从 Sentry 拉取线上异常堆栈并定位源码修复。"
      }
    ],
    "themes": [],
    "nameEn": "Sentry Error Tracking",
    "descriptionEn": "Connects to Sentry REST API (sentry.io & self-hosted) for project listing, unresolved issue search, latest exception stack traces, release tracking, and issue status updates.",
    "runtimeRequirementsEn": [
      "Requires environment variable(s): SENTRY_AUTH_TOKEN (or project config)."
    ],
    "author": "Reeve Official",
    "addedAt": "2026-11-17T15:34:37+08:00",
    "auth": {
      "summary": "加密托管 Sentry Auth Token（可选组织/项目及自建实例地址），快速拉取线上报错堆栈",
      "docsUrl": "https://docs.sentry.io/api/auth/",
      "defaultMethod": "api-token",
      "methods": [
        {
          "type": "token",
          "id": "api-token",
          "label": "Auth Token 连接",
          "fieldsCount": 4,
          "envNames": [
            "SENTRY_AUTH_TOKEN",
            "SENTRY_ORG",
            "SENTRY_PROJECT",
            "SENTRY_BASE_URL"
          ]
        }
      ]
    }
  },
  {
    "id": "datadog",
    "name": "Datadog 可观测与日志",
    "version": "1.1.0",
    "reeveVersion": ">=0.1.020",
    "contractVersion": 1,
    "kind": "worker",
    "category": "可观测性",
    "tags": [
      "datadog",
      "logs",
      "metrics",
      "monitors",
      "apm"
    ],
    "description": "接入 Datadog REST API v1/v2（支持多区域 DATADOG_SITE），提供鉴权校验、Monitors 告警状态排查、Logs v2 日志检索、Metrics 时序查询与 Incidents 只读诊断能力。",
    "permissions": [
      "network:datadog"
    ],
    "permissionRisk": "medium",
    "sha256": "279f5d9609d1df9610fc2ad4d7bc33fb1792d12f1610fa2ba8c316194a941096",
    "runtimeRequirements": [
      "需配置 DATADOG_API_KEY 与 DATADOG_APP_KEY"
    ],
    "featured": true,
    "icon": "/assets/plugin-icons/datadog.svg",
    "mono": false,
    "tools": [
      {
        "name": "validate_auth",
        "description": "验证当前 DD_API_KEY（及 DD_APP_KEY）与目标 Datadog 区域站点的连通性。",
        "readOnly": true
      },
      {
        "name": "list_monitors",
        "description": "列出 Datadog Monitors 告警监控器及当前状态（支持按告警状态与标签筛选）。",
        "readOnly": true
      },
      {
        "name": "search_logs",
        "description": "检索 Datadog Logs v2 线上日志事件（默认查询最近 1 小时）。",
        "readOnly": true
      },
      {
        "name": "query_metrics",
        "description": "查询 Datadog 时序监控指标（/api/v1/query），默认最近 1 小时窗口。",
        "readOnly": true
      },
      {
        "name": "list_incidents",
        "description": "列出 Datadog Incident Management 线上事故记录。",
        "readOnly": true
      }
    ],
    "slots": [
      {
        "slot": "right_panel",
        "id": "panel",
        "title": "Datadog 监控",
        "description": "校验 Datadog 凭据并检查当前告警中的 Monitors 与线上日志报错"
      }
    ],
    "skills": [
      {
        "name": "datadog-observability-workflow",
        "description": "指导智能体利用 Datadog Monitors、Logs 与 Metrics 关联排查线上故障。"
      }
    ],
    "themes": [],
    "nameEn": "Datadog Observability",
    "descriptionEn": "Connects to Datadog REST API v1/v2 across regions (DATADOG_SITE) for auth verification, Monitor alert triage, Logs v2 search, Metrics timeseries queries, and read-only Incident diagnostics.",
    "runtimeRequirementsEn": [
      "Requires environment variable(s): DATADOG_API_KEY, DATADOG_APP_KEY (or project config)."
    ],
    "author": "Reeve Official",
    "addedAt": "2026-11-25T09:46:40+08:00"
  },
  {
    "id": "grafana",
    "name": "Grafana 与 Prometheus",
    "version": "1.1.0",
    "reeveVersion": ">=0.1.020",
    "contractVersion": 1,
    "kind": "worker",
    "category": "可观测性",
    "tags": [
      "grafana",
      "prometheus",
      "loki",
      "promql",
      "alerts"
    ],
    "description": "接入 Grafana（Cloud / 自建）与 Prometheus / Loki，提供看板与数据源列举、统一告警排查，以及支持 Grafana 数据源代理或直连端点的 PromQL 指标与 Loki LogQL 日志只读查询能力。",
    "permissions": [
      "network:grafana"
    ],
    "permissionRisk": "medium",
    "sha256": "e65890d2c76ed27115ce9fec7322b22d9043b9f119b73c542f3b1323d4b51356",
    "runtimeRequirements": [
      "需配置 GRAFANA_URL + GRAFANA_TOKEN（或 PROMETHEUS_URL / LOKI_URL）"
    ],
    "featured": false,
    "icon": "/assets/plugin-icons/grafana.svg",
    "mono": false,
    "tools": [
      {
        "name": "list_dashboards",
        "description": "检索 Grafana 看板列表。",
        "readOnly": true
      },
      {
        "name": "list_datasources",
        "description": "列出 Grafana 已配置的数据源及 UID / 类型（如 prometheus / loki）。",
        "readOnly": true
      },
      {
        "name": "list_alerts",
        "description": "查询 Grafana Alertmanager 当前触发与静默的告警实例列表。",
        "readOnly": true
      },
      {
        "name": "query_promql",
        "description": "执行 PromQL 指标查询（优先经 Grafana 数据源代理，未设 Grafana 时支持直连 PROMETHEUS_URL）。",
        "readOnly": true
      },
      {
        "name": "query_loki",
        "description": "执行 Loki LogQL 区间日志查询（支持 Grafana 代理或直连 LOKI_URL）。",
        "readOnly": true
      }
    ],
    "slots": [
      {
        "slot": "right_panel",
        "id": "panel",
        "title": "Grafana 监控",
        "description": "检查 Grafana / Prometheus / Loki 连通态与当前活跃告警列表"
      }
    ],
    "skills": [
      {
        "name": "grafana-monitoring-workflow",
        "description": "指导智能体结合 Grafana 告警、PromQL 指标与 Loki 日志排查集群与服务故障。"
      }
    ],
    "themes": [],
    "nameEn": "Grafana & Prometheus",
    "descriptionEn": "Connects to Grafana (Cloud & self-hosted), Prometheus, and Loki for dashboard/datasource listing, alert triage, and read-only PromQL metrics & Loki LogQL log queries.",
    "runtimeRequirementsEn": [
      "Requires environment variable(s): GRAFANA_URL, GRAFANA_TOKEN, PROMETHEUS_URL, LOKI_URL (or project config)."
    ],
    "author": "Reeve Official",
    "addedAt": "2026-11-25T09:46:40+08:00"
  },
  {
    "id": "pagerduty",
    "name": "PagerDuty 事故响应",
    "version": "1.1.0",
    "reeveVersion": ">=0.1.020",
    "contractVersion": 1,
    "kind": "worker",
    "category": "可观测性",
    "tags": [
      "pagerduty",
      "incidents",
      "oncall",
      "sre",
      "alerts"
    ],
    "description": "接入 PagerDuty REST API v2，提供活跃 Incident 告警检索、事故详情与排障笔记读取、值班表查询，以及受控事故状态流转（Acknowledge / Resolve）与写回排障备注能力。",
    "permissions": [
      "network:pagerduty"
    ],
    "permissionRisk": "medium",
    "sha256": "3a71b14a5df7b3ce5dd5c6f768dd36191090c0025be08287b59c7db7a5d2e7e5",
    "runtimeRequirements": [
      "需配置 PAGERDUTY_API_KEY（写操作另需 PAGERDUTY_FROM_EMAIL）"
    ],
    "featured": false,
    "icon": "/assets/plugin-icons/pagerduty.svg",
    "mono": false,
    "tools": [
      {
        "name": "list_incidents",
        "description": "查询 PagerDuty 事故告警列表（默认筛选 triggered 与 acknowledged 状态）。",
        "readOnly": true
      },
      {
        "name": "get_incident",
        "description": "读取指定 PagerDuty Incident 的详情、受影响服务、负责人与全部排障笔记。",
        "readOnly": true
      },
      {
        "name": "list_oncalls",
        "description": "查询当前 PagerDuty 值班人员与轮值日程表。",
        "readOnly": true
      },
      {
        "name": "update_incident_status",
        "description": "将指定 Incident 状态流转为 acknowledged（确认接手）或 resolved（已解决）。",
        "readOnly": false
      },
      {
        "name": "add_incident_note",
        "description": "向指定 PagerDuty Incident 追加排障时间线笔记或根因结论。",
        "readOnly": false
      }
    ],
    "slots": [
      {
        "slot": "right_panel",
        "id": "panel",
        "title": "PagerDuty 响应",
        "description": "检查当前触发中或确认中的 Incident 告警并快速接入排障工作流"
      }
    ],
    "skills": [
      {
        "name": "pagerduty-oncall-workflow",
        "description": "指导智能体围绕 PagerDuty 告警开展事故排查、定位根因并回写排障笔记。"
      }
    ],
    "themes": [],
    "nameEn": "PagerDuty Incident Ops",
    "descriptionEn": "Connects to PagerDuty REST API v2 for active incident search, detail & timeline notes, on-call schedule lookups, and controlled Acknowledge/Resolve transitions.",
    "runtimeRequirementsEn": [
      "Requires environment variable(s): PAGERDUTY_API_KEY, PAGERDUTY_FROM_EMAIL (or project config)."
    ],
    "author": "Reeve Official",
    "addedAt": "2026-11-25T09:46:40+08:00"
  },
  {
    "id": "posthog",
    "name": "PostHog 产品分析与开关",
    "version": "1.1.0",
    "reeveVersion": ">=0.1.020",
    "contractVersion": 1,
    "kind": "worker",
    "category": "可观测性",
    "tags": [
      "posthog",
      "feature-flags",
      "hogql",
      "analytics",
      "insights"
    ],
    "description": "接入 PostHog REST & Query API（支持 US/EU Cloud 与自部署实例），提供 Feature Flags 特性开关查询与切换、安全只读 HogQL 指标分析查询，以及 Insights 洞察报表列表。",
    "permissions": [
      "network:posthog"
    ],
    "permissionRisk": "medium",
    "sha256": "241cf24ef7a8c2c27dfc6487fb4108c093340363f1ea842ad0b4a260beef4c6e",
    "runtimeRequirements": [
      "需配置 POSTHOG_PERSONAL_API_KEY 与 POSTHOG_PROJECT_ID"
    ],
    "featured": false,
    "icon": "/assets/plugin-icons/posthog.svg",
    "mono": false,
    "tools": [
      {
        "name": "list_feature_flags",
        "description": "列出指定 PostHog 项目的 Feature Flags 特性开关状态与发布规则。",
        "readOnly": true
      },
      {
        "name": "toggle_feature_flag",
        "description": "启用或关闭指定 PostHog Feature Flag 特性开关。",
        "readOnly": false
      },
      {
        "name": "run_hogql",
        "description": "执行只读 HogQL 分析查询（仅允许 SELECT / WITH 查询语句）。",
        "readOnly": true
      },
      {
        "name": "list_insights",
        "description": "列出 PostHog 项目已保存的 Insights 指标报表与趋势图。",
        "readOnly": true
      }
    ],
    "slots": [
      {
        "slot": "right_panel",
        "id": "panel",
        "title": "PostHog 分析",
        "description": "检查 PostHog Feature Flags 开关状态与项目分析指标"
      }
    ],
    "skills": [
      {
        "name": "posthog-analytics-workflow",
        "description": "指导智能体使用 PostHog Feature Flags 与 HogQL 分析发布后行为变化与灰度状态。"
      }
    ],
    "themes": [],
    "nameEn": "PostHog Analytics & Flags",
    "descriptionEn": "Connects to PostHog REST & Query API (US/EU Cloud & self-hosted) for Feature Flag inspection & toggling, safe read-only HogQL analytics queries, and Insights reporting.",
    "runtimeRequirementsEn": [
      "Requires environment variable(s): POSTHOG_PERSONAL_API_KEY, POSTHOG_PROJECT_ID (or project config)."
    ],
    "author": "Reeve Official",
    "addedAt": "2026-11-25T09:46:40+08:00"
  },
  {
    "id": "redis",
    "name": "Redis 缓存连接",
    "version": "1.1.0",
    "reeveVersion": ">=0.1.020",
    "contractVersion": 1,
    "kind": "worker",
    "category": "数据存储",
    "tags": [
      "redis",
      "cache",
      "queue",
      "resp2"
    ],
    "description": "零依赖原生 RESP2 协议 Redis 连接器（支持 redis:// 与 rediss://），提供服务状态探测、安全 SCAN 键扫描、多类型键值读取（敏感字段脱敏）与受控键删除能力。",
    "permissions": [
      "network:redis",
      "fs:project-read"
    ],
    "permissionRisk": "medium",
    "sha256": "10061193c3f92f531d99679d7ff32971d978216c097b574272dc9d1e635b9f02",
    "runtimeRequirements": [
      "开箱即用（默认连接 REDIS_URL 或 redis://127.0.0.1:6379）"
    ],
    "featured": false,
    "icon": "/assets/plugin-icons/redis.svg",
    "mono": false,
    "tools": [
      {
        "name": "ping_info",
        "description": "测试 Redis 连通性并返回服务器版本、内存占用与连接数摘要。",
        "readOnly": true
      },
      {
        "name": "scan_keys",
        "description": "使用非阻塞 SCAN 命令安全迭代匹配的键名、类型与 TTL。",
        "readOnly": true
      },
      {
        "name": "get_value",
        "description": "只读获取指定 Key 的类型、TTL 与内容（自动识别 string / hash / list / set / zset 并对敏感键值脱敏）。",
        "readOnly": true
      },
      {
        "name": "delete_keys",
        "description": "删除一个或多个指定 Redis Key（用于清理脏缓存）。",
        "readOnly": false
      }
    ],
    "slots": [
      {
        "slot": "right_panel",
        "id": "panel",
        "title": "Redis 缓存",
        "description": "探测 Redis 内存与连接指标，非阻塞预览键空间与 TTL"
      }
    ],
    "skills": [
      {
        "name": "redis-inspect-workflow",
        "description": "指导智能体安全排查 Redis 缓存、TTL 与队列堆积状态。"
      }
    ],
    "themes": [],
    "nameEn": "Redis Cache Connector",
    "descriptionEn": "Zero-dependency native RESP2 Redis connector (redis:// and rediss://) offering health probes, non-blocking SCAN key browsing, multi-type redacted reads, and controlled key deletion.",
    "runtimeRequirementsEn": [
      "Zero external dependencies; configure REDIS_URL when connecting remotely."
    ],
    "author": "Reeve Official",
    "addedAt": "2026-11-17T15:34:37+08:00"
  },
  {
    "id": "linear",
    "name": "Linear 研发协同",
    "version": "1.1.0",
    "reeveVersion": ">=0.1.020",
    "contractVersion": 1,
    "kind": "worker",
    "category": "研发协同",
    "tags": [
      "linear",
      "issues",
      "project-management",
      "graphql"
    ],
    "description": "接入 Linear GraphQL API，提供团队与工作流状态查询、Issue 检索、详情与评论读取以及创建/更新 Issue 能力。",
    "permissions": [
      "network:linear"
    ],
    "permissionRisk": "medium",
    "sha256": "edfe6771e518a8828b11dc6539c2a62ff478756e3e45dda7e3961cdf5c0b312a",
    "runtimeRequirements": [
      "需配置环境变量 LINEAR_API_KEY"
    ],
    "featured": false,
    "icon": "/assets/plugin-icons/linear.svg",
    "mono": true,
    "tools": [
      {
        "name": "list_teams",
        "description": "列出 Linear 团队及其工作流状态（Workflow States）。",
        "readOnly": true
      },
      {
        "name": "list_issues",
        "description": "检索 Linear Issue 列表，支持按团队 Key、状态名称或关键词过滤。",
        "readOnly": true
      },
      {
        "name": "get_issue",
        "description": "获取指定 Linear Issue（如 ENG-123 或 UUID）的详情与评论列表。",
        "readOnly": true
      },
      {
        "name": "create_issue",
        "description": "在指定 Linear 团队中创建新的 Issue。",
        "readOnly": false
      },
      {
        "name": "update_issue",
        "description": "更新指定 Linear Issue 的状态、标题、优先级或添加评论。",
        "readOnly": false
      }
    ],
    "slots": [
      {
        "slot": "right_panel",
        "id": "panel",
        "title": "Linear 协同",
        "description": "同步 Linear 团队工作流状态并拉取高优待办 Issue"
      }
    ],
    "skills": [
      {
        "name": "linear-workflow",
        "description": "指导智能体通过 Linear 查询需求任务并同步研发进度。"
      }
    ],
    "themes": [],
    "nameEn": "Linear Issue Tracking",
    "descriptionEn": "Connects to Linear GraphQL API for team & workflow state listing, issue search, full comments/details, and issue creation or status updates.",
    "runtimeRequirementsEn": [
      "Requires environment variable(s): LINEAR_API_KEY (or project config)."
    ],
    "author": "Reeve Official",
    "addedAt": "2026-11-17T15:34:37+08:00",
    "auth": {
      "summary": "加密托管 Linear Personal API Key，或通过 OAuth 2.0 应用完成浏览器授权",
      "docsUrl": "https://linear.app/developers/oauth-2-0-authentication",
      "defaultMethod": "api-token",
      "methods": [
        {
          "type": "oauth2",
          "id": "oauth2",
          "label": "Linear OAuth 2.0 授权"
        },
        {
          "type": "token",
          "id": "api-token",
          "label": "Personal API Key 连接",
          "fieldsCount": 1,
          "envNames": [
            "LINEAR_API_KEY"
          ]
        }
      ]
    }
  },
  {
    "id": "notion",
    "name": "Notion 知识库连接",
    "version": "1.1.0",
    "reeveVersion": ">=0.1.020",
    "contractVersion": 1,
    "kind": "worker",
    "category": "研发协同",
    "tags": [
      "notion",
      "docs",
      "wiki",
      "knowledge-base"
    ],
    "description": "接入 Notion REST API，提供页面与数据库搜索、页面正文 Markdown 提取、数据库查询与段落追加能力。",
    "permissions": [
      "network:notion"
    ],
    "permissionRisk": "medium",
    "sha256": "5878a526aa14a5c683b69fb803e9d6f48b12eb57596ab59f94d9531e0094b401",
    "runtimeRequirements": [
      "需配置环境变量 NOTION_TOKEN"
    ],
    "featured": false,
    "icon": "/assets/plugin-icons/notion.svg",
    "mono": true,
    "tools": [
      {
        "name": "search",
        "description": "按关键字检索已授权的 Notion 页面与数据库。",
        "readOnly": true
      },
      {
        "name": "get_page_markdown",
        "description": "读取指定 Notion 页面标题与正文 Blocks，并转换为简洁 Markdown。",
        "readOnly": true
      },
      {
        "name": "query_database",
        "description": "查询指定 Notion 数据库的条目列表。",
        "readOnly": true
      },
      {
        "name": "append_paragraph",
        "description": "向指定 Notion 页面或块追加文本段落（自动按换行拆分多个段落块）。",
        "readOnly": false
      }
    ],
    "slots": [
      {
        "slot": "right_panel",
        "id": "panel",
        "title": "Notion 知识库",
        "description": "检索 Notion 知识库最近更新的页面与数据库条目"
      }
    ],
    "skills": [
      {
        "name": "notion-knowledge-workflow",
        "description": "指导智能体检索 Notion 团队文档并将研发结论沉淀回知识库。"
      }
    ],
    "themes": [],
    "nameEn": "Notion Workspace",
    "descriptionEn": "Connects to Notion REST API for page & database search, Markdown body extraction, database querying, and block appending.",
    "runtimeRequirementsEn": [
      "Requires environment variable(s): NOTION_TOKEN (or project config)."
    ],
    "author": "Reeve Official",
    "addedAt": "2026-11-17T15:34:37+08:00",
    "auth": {
      "summary": "加密托管 Notion Internal Integration Token，或通过 OAuth 2.0 应用完成浏览器授权",
      "docsUrl": "https://developers.notion.com/docs/authorization",
      "defaultMethod": "api-token",
      "methods": [
        {
          "type": "oauth2",
          "id": "oauth2",
          "label": "Notion OAuth 2.0 授权"
        },
        {
          "type": "token",
          "id": "api-token",
          "label": "Integration Token 连接",
          "fieldsCount": 1,
          "envNames": [
            "NOTION_API_KEY"
          ]
        }
      ]
    }
  },
  {
    "id": "tencent-docs",
    "name": "腾讯文档连接",
    "version": "1.1.0",
    "reeveVersion": ">=0.1.020",
    "contractVersion": 1,
    "kind": "worker",
    "category": "研发协同",
    "tags": [
      "tencent-docs",
      "docs",
      "oauth",
      "cloud-drive",
      "markdown"
    ],
    "description": "接入腾讯文档（支持开放平台 OAuth 2.0 自动刷新读写与本机 Chrome 微信/QQ 扫码登录只读打开链接），提供云盘目录浏览、检索、Doc 正文 Markdown 提取、异步导出与段落追加能力。",
    "permissions": [
      "network:tencent-docs",
      "process:browser",
      "fs:user-credentials"
    ],
    "permissionRisk": "high",
    "sha256": "65d3e6ac39de1cb738c6648b7a2c9552a6236c7e48517d9a88f6686ded77df19",
    "runtimeRequirements": [
      "支持本机 Chrome 微信/QQ 扫码登录免配置直读，或通过 OAuth 2.0 / 环境变量配置开放平台凭据"
    ],
    "featured": false,
    "icon": "/assets/plugin-icons/tencent-docs.svg",
    "mono": false,
    "tools": [
      {
        "name": "auth_status",
        "description": "检查当前腾讯文档开放平台 OAuth 2.0 与浏览器扫码登录双模式授权状态（全程脱敏，不返回任何明文凭据）。",
        "readOnly": true
      },
      {
        "name": "start_oauth_login",
        "description": "发起腾讯文档开放平台 OAuth 2.0 登录流程，启动本地 127.0.0.1 回调服务并生成授权跳转链接（支持后续自动刷新令牌）。",
        "readOnly": false
      },
      {
        "name": "complete_oauth_login",
        "description": "使用授权码 code 或授权回跳后的完整回调 URL 完成 OAuth 2.0 换票并保存可自动刷新凭据。",
        "readOnly": false
      },
      {
        "name": "browser_login",
        "description": "打开独立持久化的 Chrome/Chromium 窗口访问 docs.qq.com，供用户使用微信或 QQ 扫码登录（无需开放平台资质即可只读读取文档）。",
        "readOnly": false
      },
      {
        "name": "logout",
        "description": "退出腾讯文档授权并清除本地已保存的 OAuth 凭据和/或独立浏览器扫码会话目录。",
        "readOnly": false
      },
      {
        "name": "list_folder",
        "description": "列出腾讯文档云盘目录或近期可见文档（支持 OpenAPI 模式与浏览器登录态自动降级）。",
        "readOnly": true
      },
      {
        "name": "search_files",
        "description": "按关键字检索腾讯文档云盘中的文档、表格与文件夹（需开放平台 OpenAPI 授权）。",
        "readOnly": true
      },
      {
        "name": "get_file_metadata",
        "description": "读取腾讯文档的文件元数据（支持传入 fileID、encodedID 或 https://docs.qq.com/... 链接，支持浏览器模式只读回退）。",
        "readOnly": true
      },
      {
        "name": "get_doc_content",
        "description": "读取腾讯在线文档正文并提取简洁 Markdown（有 OpenAPI 时走 Doc v3；无开放平台应用时支持通过微信/QQ 浏览器扫码登录态直接打开链接提取）。",
        "readOnly": true
      },
      {
        "name": "export_file",
        "description": "发起腾讯文档异步导出任务，或传入 operationId 查询已有导出任务的进度与下载链接（需开放平台 OpenAPI 授权）。",
        "readOnly": true
      },
      {
        "name": "create_document",
        "description": "在腾讯文档云盘新建空白文档、表格、幻灯片或智能文档（需开放平台 OpenAPI 授权）。",
        "readOnly": false
      },
      {
        "name": "append_doc_text",
        "description": "向腾讯在线文档（Doc）末尾或指定索引位置原子追加文本段落（需开放平台 OpenAPI 授权）。",
        "readOnly": false
      }
    ],
    "slots": [
      {
        "slot": "right_panel",
        "id": "panel",
        "title": "腾讯文档",
        "description": "双模式授权管理（微信/QQ 浏览器扫码登录 + OAuth 2.0 自动刷新）与云盘连通诊断"
      }
    ],
    "skills": [
      {
        "name": "tencent-docs-workflow",
        "description": "指导智能体使用双模式授权（微信/QQ 浏览器扫码或 OAuth 2.0）读取、检索或更新腾讯文档。"
      }
    ],
    "themes": [],
    "nameEn": "Tencent Docs",
    "descriptionEn": "Connects to Tencent Docs (OAuth 2.0 auto-refresh read/write + local Chrome QR read-only fallback) for drive browsing, search, Markdown extraction, async export, and paragraph appending.",
    "runtimeRequirementsEn": [
      "OAuth 2.0 credentials (or local Chrome session for read-only fallback)."
    ],
    "author": "Reeve Official",
    "addedAt": "2026-11-25T09:46:40+08:00"
  },
  {
    "id": "figma",
    "name": "Figma 设计稿连接",
    "version": "1.2.0",
    "reeveVersion": ">=0.1.020",
    "contractVersion": 1,
    "kind": "worker",
    "category": "研发协同",
    "tags": [
      "figma",
      "design",
      "ui",
      "tokens",
      "export"
    ],
    "description": "接入 Figma REST API，自动解析设计稿链接与节点结构，导出规范化 Design Tokens 至 .reeve/design-tokens.json、下载高清基线图至 .reeve/design-baselines/、导出切图并读写设计评论。",
    "permissions": [
      "network:figma",
      "fs:project-read",
      "fs:project-write"
    ],
    "permissionRisk": "high",
    "sha256": "b92e91d3c051a78cc21c0d92584054f1a684237e587449623bc0c3bd47d4214f",
    "runtimeRequirements": [
      "需配置环境变量 FIGMA_TOKEN（Personal Access Token）"
    ],
    "featured": true,
    "icon": "/assets/plugin-icons/figma.svg",
    "mono": false,
    "tools": [
      {
        "name": "get_me",
        "description": "获取当前 Figma Token 所属账号信息，用于验证授权与身份。",
        "readOnly": true
      },
      {
        "name": "get_file_summary",
        "description": "读取 Figma 文件概览与页面/画框层级结构（支持传入 fileKey 或 figma.com 链接）。",
        "readOnly": true
      },
      {
        "name": "get_node_design",
        "description": "解析指定设计节点的布局、颜色、字体、圆角与间距等 Design Tokens（支持从链接自动提取 node-id）。",
        "readOnly": true
      },
      {
        "name": "export_node_images",
        "description": "为指定 Figma 节点生成 PNG/SVG/JPG/PDF 切图导出链接。",
        "readOnly": true
      },
      {
        "name": "list_comments",
        "description": "列出指定 Figma 设计稿中的评论与标注讨论。",
        "readOnly": true
      },
      {
        "name": "post_comment",
        "description": "在指定 Figma 设计稿中发表评论或回复标注线程。",
        "readOnly": false
      },
      {
        "name": "export_design_tokens",
        "description": "从 Figma 文件的 Local Variables、Styles 与设计节点提取颜色、字体、间距、圆角与阴影，生成符合 Reeve 规范的 .reeve/design-tokens.json。",
        "readOnly": false
      },
      {
        "name": "download_node_baseline",
        "description": "从 Figma 导出指定节点的 PNG 渲染图并校验保存至项目 .reeve/design-baselines/ 目录，供 Reeve 视觉 Diff 对比器使用。",
        "readOnly": false
      }
    ],
    "slots": [
      {
        "slot": "right_panel",
        "id": "panel",
        "title": "Figma 设计稿",
        "description": "校验 Figma 个人访问令牌连通性并一键解析设计稿节点与 Design Tokens"
      }
    ],
    "skills": [
      {
        "name": "figma-design-workflow",
        "description": "指导智能体解析 Figma 设计稿结构、导出标准 Design Tokens 与基线截图并高保真实现 UI。"
      }
    ],
    "themes": [],
    "nameEn": "Figma Design Bridge",
    "descriptionEn": "Connect to the Figma REST API to parse design links and node trees, export normalized Design Tokens to .reeve/design-tokens.json, download PNG baselines for visual diffing, export assets, and manage comments.",
    "runtimeRequirementsEn": [
      "Requires environment variable(s): FIGMA_TOKEN (or project config)."
    ],
    "author": "Reeve Official",
    "addedAt": "2026-11-25T09:46:40+08:00",
    "detail": "## 核心能力\n\n- **设计稿链接直连解析**：自动从 `figma.com` 链接提取 `fileKey` 与 `node-id`，输出页面画框层级、颜色、字体、Auto-Layout 间距、圆角与阴影细节。\n- **标准化 Design Tokens 导出**：优先读取 Figma Local Variables（权限受限时平滑降级 Styles 与节点遍历），生成符合 Reeve 规范的 `.reeve/design-tokens.json`，支持合并或覆盖写入。\n- **视觉 Diff 基线与切图**：下载目标 Frame 高清 PNG 并校验文件魔数与尺寸后保存至 `.reeve/design-baselines/`，同时支持按需生成 PNG / SVG / JPG / PDF 切图链接。\n- **评审协同与安全托管**：支持读取与发表设计稿评论；提供 Personal Access Token 加密托管与 Figma OAuth 2.0 PKCE 授权，下载外部切图时自动剥离鉴权请求头并阻断私网 SSRF。",
    "detailEn": "## Key Capabilities\n\n- **Direct Link & Node Inspection**: Extracts `fileKey` and `node-id` directly from `figma.com` URLs to inspect page hierarchies, colors, typography, Auto-Layout spacing, radii, and shadows.\n- **Normalized Design Tokens Export**: Pulls from Figma Local Variables (gracefully falling back to Styles and node traversal when scopes are restricted) and writes Reeve-compliant `.reeve/design-tokens.json` in merge or overwrite mode.\n- **Visual Baselines & Asset Export**: Downloads verified PNG frame renders into `.reeve/design-baselines/` for pixel-level visual diffing and generates on-demand PNG, SVG, JPG, or PDF asset links.\n- **Review Workflow & Secure Auth**: Read and post Figma review comments using an encrypted Personal Access Token or Figma OAuth 2.0 PKCE, with auth headers automatically stripped on third-party asset downloads.",
    "locales": [
      "en",
      "zh"
    ],
    "auth": {
      "summary": "加密托管 Figma Personal Access Token，或通过自建 OAuth 2.0 应用完成浏览器授权",
      "docsUrl": "https://www.figma.com/developers/api#authentication",
      "defaultMethod": "api-token",
      "methods": [
        {
          "type": "oauth2",
          "id": "oauth2",
          "label": "Figma OAuth 2.0 授权"
        },
        {
          "type": "token",
          "id": "api-token",
          "label": "Personal Access Token 连接",
          "fieldsCount": 1,
          "envNames": [
            "FIGMA_ACCESS_TOKEN"
          ]
        }
      ]
    }
  },
  {
    "id": "design-tokens",
    "name": "Design Tokens 治理与同步",
    "version": "1.0.0",
    "reeveVersion": ">=0.1.020",
    "contractVersion": 1,
    "kind": "worker",
    "category": "研发协同",
    "tags": [
      "design-tokens",
      "css",
      "tailwind",
      "swiftui",
      "lint"
    ],
    "description": "面向 .reeve/design-tokens.json 的令牌工程插件：扫描 CSS、Tailwind、TSX 与 Vue 中的硬编码色值与非标尺寸漂移，并将标准 Tokens 单向同步生成为 CSS Variables、Tailwind v4 @theme 或 SwiftUI 扩展。",
    "permissions": [
      "fs:project-read",
      "fs:project-write"
    ],
    "permissionRisk": "high",
    "sha256": "09f8366442c5ac81c4b8137af83427b9e307fc7cec49db3f16e29874c431f8de",
    "runtimeRequirements": [
      "开箱即用（零外部依赖，需项目根存在 .reeve/design-tokens.json）"
    ],
    "featured": true,
    "icon": "/assets/plugin-icons/design-tokens.svg",
    "mono": false,
    "tools": [
      {
        "name": "scan_token_drift",
        "description": "扫描项目前端源码中的硬编码颜色、字号、间距与圆角，对比 .reeve/design-tokens.json 输出漂移报告与最接近语义 Token 建议。",
        "readOnly": true
      },
      {
        "name": "sync_tokens_to_code",
        "description": "将 .reeve/design-tokens.json 单向同步生成为 CSS Variables (:root)、Tailwind CSS v4 (@theme) 或 SwiftUI Color Extensions 代码文件。",
        "readOnly": false
      }
    ],
    "slots": [
      {
        "slot": "right_panel",
        "id": "panel",
        "title": "Design Tokens",
        "description": "查看 .reeve/design-tokens.json 令牌概况、扫描源码 Token 漂移并一键生成多端代码"
      }
    ],
    "skills": [
      {
        "name": "design-tokens-workflow",
        "description": "指导智能体在样式重构前扫描 Token 漂移，并在更新 .reeve/design-tokens.json 后同步生成多端代码。"
      }
    ],
    "themes": [],
    "nameEn": "Design Tokens Sync & Audit",
    "descriptionEn": "Token engineering toolkit for .reeve/design-tokens.json that audits hardcoded colors and spacing drift across CSS, Tailwind, TSX, and Vue, and generates CSS Variables, Tailwind v4 @theme blocks, or SwiftUI extensions.",
    "runtimeRequirementsEn": [
      "Zero external dependencies — runs locally offline out of the box."
    ],
    "author": "Reeve Official",
    "addedAt": "2026-11-30T20:03:58+08:00",
    "detail": "## 核心能力\n\n- **前端样式漂移精准扫描**：离线扫描 CSS、SCSS、TSX、Vue、Svelte 与 HTML 中的硬编码色值（Hex / RGB / HSL / Tailwind 任意值）以及非标字号、间距与圆角，自动跳过注释与自定义属性声明。\n- **语义化替换推荐**：基于感知色差与像素差值，将每处硬编码值匹配至 `.reeve/design-tokens.json` 中最接近的语义 Token，帮助团队消除重复造轮子。\n- **多端令牌代码单向生成**：支持从同一份 Design Tokens 规范一键生成 `:root` CSS Variables、Tailwind CSS v4 `@theme` 命名空间变量及 SwiftUI `Color` / 尺寸扩展代码，并提供 `dryRun` 预览与自定义前缀。\n- **与 Figma 插件无缝衔接**：配合 Figma 插件导出的 `.reeve/design-tokens.json`，形成从设计稿提取、源码漂移审计到多端代码落盘的完整闭环。",
    "detailEn": "## Key Capabilities\n\n- **Hardcoded Style Drift Auditing**: Scans CSS, SCSS, TSX, Vue, Svelte, and HTML files offline for hardcoded colors (Hex, RGB, HSL, Tailwind arbitrary values) and off-scale font sizes, spacing, and radii while ignoring comments and custom property definitions.\n- **Semantic Token Suggestions**: Matches every drift finding against `.reeve/design-tokens.json` using perceptual color distance and pixel deltas to recommend the closest semantic token.\n- **Multi-Platform Code Generation**: Compiles normalized design tokens into `:root` CSS Custom Properties, Tailwind CSS v4 `@theme` variables, or SwiftUI `Color` and metric extensions with optional prefixing and `dryRun` previews.\n- **End-to-End Design DNA Workflow**: Pairs seamlessly with the Figma plugin's `.reeve/design-tokens.json` export to keep design systems and production code in lockstep.",
    "locales": [
      "en",
      "zh"
    ]
  },
  {
    "id": "design-engineer-kit",
    "name": "Design Engineer Kit（设计工程规范套件）",
    "version": "1.0.0",
    "reeveVersion": ">=0.1.020",
    "contractVersion": 1,
    "kind": "config",
    "category": "研发协同",
    "tags": [
      "design-engineer",
      "design-dna",
      "a11y",
      "ux",
      "skills"
    ],
    "description": "面向 AI 设计工程师的零开销纯声明式规范与 Skills 套件：内置 Design DNA 初始化、UI 质感打磨、WCAG 无障碍修复与多视角 UX 启发式评审 4 套 Skills，并提供输入框快捷条与新对话引导卡片。",
    "permissions": [],
    "permissionRisk": "low",
    "sha256": "51c3801fd2c081e7c87c8d1360ff8ff25d0f94dbc4be7455b1934e14199027d0",
    "runtimeRequirements": [
      "开箱即用（纯配置插槽与内置 Skills，零后台进程）"
    ],
    "featured": true,
    "icon": "/assets/plugin-icons/design-engineer-kit.svg",
    "mono": false,
    "tools": [],
    "slots": [
      {
        "slot": "conversation.composer.dock",
        "id": "composer-dock",
        "title": "设计工程快捷指令",
        "description": "在对话输入框上方一键触发 Design DNA、质感打磨、A11y 修复与 UX 多视角评审"
      },
      {
        "slot": "conversation.starter",
        "id": "starter-cards",
        "title": "Design Engineer Studio 向导",
        "description": "开箱即用的设计规范初始化、视觉打磨、无障碍修复与 UX 评审模板"
      }
    ],
    "skills": [
      {
        "name": "design-dna-bootstrap",
        "description": "引导分析项目技术栈与品牌气质，生成或重构高质量 `.reeve/DESIGN.md` 与初始 `.reeve/design-tokens.json`。"
      },
      {
        "name": "ui-craft-polish",
        "description": "前端与桌面端 UI 质感打磨清单：覆盖视觉层级、留白节奏、克制感、字体阶梯、表面对比与微交互。"
      },
      {
        "name": "wcag-a11y-fix",
        "description": "WCAG AA/AAA 无障碍与键盘导航修复指南：聚焦对比度、焦点环、语义角色、ARIA 标签与 44×44px 触控热区。"
      },
      {
        "name": "ux-persona-critique",
        "description": "配合 `@全体成员` 或单轮走查的多视角虚拟用户启发式 UX 评审模板。"
      }
    ],
    "themes": [],
    "nameEn": "Design Engineer Kit",
    "descriptionEn": "Zero-overhead declarative kit for AI Design Engineers: bundles 4 Skills (Design DNA init, UI polish, WCAG a11y fixes, multi-persona UX critique) plus composer dock shortcuts and starter cards.",
    "runtimeRequirementsEn": [
      "Zero external dependencies — runs locally offline out of the box."
    ],
    "author": "Reeve Official",
    "addedAt": "2026-11-30T20:03:58+08:00"
  },
  {
    "id": "yuque",
    "name": "语雀知识库连接",
    "version": "1.1.0",
    "reeveVersion": ">=0.1.020",
    "contractVersion": 1,
    "kind": "worker",
    "category": "研发协同",
    "tags": [
      "yuque",
      "docs",
      "wiki",
      "markdown",
      "knowledge-base"
    ],
    "description": "接入语雀 OpenAPI v2（支持 yuque.com 与企业私有空间），提供个人与团队知识库浏览、文档目录、全文检索、Markdown 正文读取及新建/更新发布能力。",
    "permissions": [
      "network:yuque"
    ],
    "permissionRisk": "medium",
    "sha256": "7599211140c254408dbf29b0f35c1b7104078b2d481557eb4c1e7cd3897d9c64",
    "runtimeRequirements": [
      "需配置环境变量 YUQUE_TOKEN"
    ],
    "featured": false,
    "icon": "/assets/plugin-icons/yuque.svg",
    "mono": false,
    "tools": [
      {
        "name": "get_user",
        "description": "获取当前 YUQUE_TOKEN 所属用户信息，用于确认身份与空间权限。",
        "readOnly": true
      },
      {
        "name": "list_repos",
        "description": "列出当前用户或指定团队/用户的语雀知识库列表。",
        "readOnly": true
      },
      {
        "name": "list_docs",
        "description": "列出指定语雀知识库（namespace 或链接）下的文档列表。",
        "readOnly": true
      },
      {
        "name": "search_docs",
        "description": "按关键字搜索语雀中的文档或知识库内容。",
        "readOnly": true
      },
      {
        "name": "get_doc",
        "description": "读取语雀指定文档的元数据与原生 Markdown 正文（支持传入完整文档 URL 或 namespace + slug）。",
        "readOnly": true
      },
      {
        "name": "upsert_doc",
        "description": "在语雀知识库新建或更新 Markdown 文档（提供 slug 为更新，不提供 slug 为新建）。",
        "readOnly": false
      }
    ],
    "slots": [
      {
        "slot": "right_panel",
        "id": "panel",
        "title": "语雀知识库",
        "description": "检测语雀 Token 状态、列出知识库目录并快速阅读/沉淀 Markdown 文档"
      }
    ],
    "skills": [
      {
        "name": "yuque-knowledge-workflow",
        "description": "指导智能体检索语雀知识库、阅读 Markdown 设计文档并将项目结论沉淀回语雀。"
      }
    ],
    "themes": [],
    "nameEn": "Yuque Knowledge Base",
    "descriptionEn": "Connects to Yuque OpenAPI v2 (yuque.com & enterprise spaces) for personal/team repo browsing, table of contents, full-text search, Markdown reading, and document publishing.",
    "runtimeRequirementsEn": [
      "Requires environment variable(s): YUQUE_TOKEN (or project config)."
    ],
    "author": "Reeve Official",
    "addedAt": "2026-11-25T09:46:40+08:00"
  },
  {
    "id": "atlassian",
    "name": "Jira 与 Confluence 协同",
    "version": "1.1.0",
    "reeveVersion": ">=0.1.020",
    "contractVersion": 1,
    "kind": "worker",
    "category": "研发协同",
    "tags": [
      "jira",
      "confluence",
      "atlassian",
      "jql",
      "cql"
    ],
    "description": "接入 Atlassian Jira（REST v3/v2）与 Confluence（Cloud & Server/DC，支持 Basic Auth 与 PAT），提供 JQL 需求/缺陷检索、Jira 单据创建/评论/状态流转，以及 Confluence CQL 搜索与正文 Markdown 提取能力。",
    "permissions": [
      "network:atlassian"
    ],
    "permissionRisk": "medium",
    "sha256": "9a13ad2c8feffb26216add70f26ba57f06d183fb0dfaa675b0832fe252f14768",
    "runtimeRequirements": [
      "需配置 ATLASSIAN_BASE_URL 与 ATLASSIAN_EMAIL / ATLASSIAN_API_TOKEN（或 ATLASSIAN_PAT）"
    ],
    "featured": false,
    "icon": "/assets/plugin-icons/atlassian.svg",
    "mono": false,
    "tools": [
      {
        "name": "search_jira_issues",
        "description": "使用 JQL 表达式检索 Jira Issue 列表（v3 走 /rest/api/3/search/jql，v2 走 /rest/api/2/search）。",
        "readOnly": true
      },
      {
        "name": "get_jira_issue",
        "description": "读取指定 Jira Issue 的详细信息（标题、状态、经办人、ADF/文本描述与最近评论）。",
        "readOnly": true
      },
      {
        "name": "create_jira_issue",
        "description": "在指定 Jira 项目下创建新的 Issue（Task / Bug / Story 等）。",
        "readOnly": false
      },
      {
        "name": "add_jira_comment",
        "description": "向指定 Jira Issue 追加评论记录。",
        "readOnly": false
      },
      {
        "name": "transition_jira_issue",
        "description": "查询目标 Jira Issue 的可用流转状态并切换到指定状态（支持传入状态名或 transition ID）。",
        "readOnly": false
      },
      {
        "name": "search_confluence_pages",
        "description": "使用 CQL 查询 Confluence 页面与文档。",
        "readOnly": true
      },
      {
        "name": "get_confluence_page",
        "description": "读取指定 Confluence 页面详情并将其 Storage 格式正文转换为简洁 Markdown。",
        "readOnly": true
      }
    ],
    "slots": [
      {
        "slot": "right_panel",
        "id": "panel",
        "title": "Jira / Confluence",
        "description": "校验 Atlassian 站点与账号连通性，并提供 JQL/CQL 检索与单据流转快捷指令"
      }
    ],
    "skills": [
      {
        "name": "atlassian-workflow",
        "description": "指导智能体使用 Jira JQL 与 Confluence CQL 梳理需求、排查缺陷并流转研发任务状态。"
      }
    ],
    "themes": [],
    "nameEn": "Jira & Confluence",
    "descriptionEn": "Connects to Atlassian Jira (REST v3/v2) and Confluence (Cloud & Server/DC) for JQL issue queries, ticket creation/transitions/comments, and Confluence CQL search with Markdown extraction.",
    "runtimeRequirementsEn": [
      "Requires environment variable(s): ATLASSIAN_BASE_URL, ATLASSIAN_EMAIL, ATLASSIAN_API_TOKEN, ATLASSIAN_PAT (or project config)."
    ],
    "author": "Reeve Official",
    "addedAt": "2026-11-25T09:46:40+08:00"
  },
  {
    "id": "tapd",
    "name": "腾讯 TAPD 研发管理",
    "version": "1.1.0",
    "reeveVersion": ">=0.1.020",
    "contractVersion": 1,
    "kind": "worker",
    "category": "研发协同",
    "tags": [
      "tapd",
      "agile",
      "stories",
      "bugs",
      "iterations"
    ],
    "description": "接入腾讯 TAPD 开放平台 REST API（Basic Auth），提供项目迭代查询、需求（Story）与缺陷（Bug）检索、新建需求/缺陷，以及状态流转与评论写回能力。",
    "permissions": [
      "network:tapd"
    ],
    "permissionRisk": "medium",
    "sha256": "e7f6376d233874999f058ddbd72812211a3320f359b4726e89e5f57cdec99c29",
    "runtimeRequirements": [
      "需配置 TAPD_API_USER、TAPD_API_PASSWORD 与 TAPD_WORKSPACE_ID"
    ],
    "featured": false,
    "icon": "/assets/plugin-icons/tapd.svg",
    "mono": false,
    "tools": [
      {
        "name": "list_iterations",
        "description": "查询指定 TAPD 项目的迭代列表与排期时间。",
        "readOnly": true
      },
      {
        "name": "search_stories",
        "description": "检索 TAPD 项目中的需求（Story）列表。",
        "readOnly": true
      },
      {
        "name": "search_bugs",
        "description": "检索 TAPD 项目中的缺陷（Bug）列表。",
        "readOnly": true
      },
      {
        "name": "create_story",
        "description": "在指定 TAPD 项目新建一条需求（Story）。",
        "readOnly": false
      },
      {
        "name": "create_bug",
        "description": "在指定 TAPD 项目新建一条缺陷单（Bug）。",
        "readOnly": false
      },
      {
        "name": "update_work_item",
        "description": "更新 TAPD 需求（story）或缺陷（bug）的状态与处理人，并可选追加一条评论记录。",
        "readOnly": false
      }
    ],
    "slots": [
      {
        "slot": "right_panel",
        "id": "panel",
        "title": "腾讯 TAPD",
        "description": "检查 TAPD API 凭据就绪态并查询当前项目迭代与需求缺陷"
      }
    ],
    "skills": [
      {
        "name": "tapd-agile-workflow",
        "description": "指导智能体对接腾讯 TAPD 迭代管理、排查缺陷并在开发完成后流转需求与缺陷状态。"
      }
    ],
    "themes": [],
    "nameEn": "Tencent TAPD Agile",
    "descriptionEn": "Connects to Tencent TAPD Open API (Basic Auth) for iteration queries, Story & Bug search, issue creation, status transitions, and comment sync.",
    "runtimeRequirementsEn": [
      "Requires environment variable(s): TAPD_API_USER, TAPD_API_PASSWORD, TAPD_WORKSPACE_ID (or project config)."
    ],
    "author": "Reeve Official",
    "addedAt": "2026-11-25T09:46:40+08:00"
  },
  {
    "id": "google-drive",
    "name": "Google Drive / Docs / Sheets",
    "version": "1.1.0",
    "reeveVersion": ">=0.1.020",
    "contractVersion": 1,
    "kind": "worker",
    "category": "研发协同",
    "tags": [
      "google-drive",
      "google-docs",
      "google-sheets",
      "oauth",
      "workspace"
    ],
    "description": "接入 Google Workspace（Drive v3 / Docs v1 / Sheets v4），支持本地 OAuth 2.0 授权与 refresh_token 自动刷新，提供云盘搜索、Google Docs 正文 Markdown 读取与创建追加、以及 Google Sheets 范围读取与行追加能力。",
    "permissions": [
      "network:google",
      "fs:user-credentials"
    ],
    "permissionRisk": "high",
    "sha256": "65c9195da2cc1afff8fb96967538476bc98291ea3b126086841a3786a4257247",
    "runtimeRequirements": [
      "支持 Google OAuth 2.0 本地回调自动刷新，或配置环境变量 GOOGLE_ACCESS_TOKEN"
    ],
    "featured": true,
    "icon": "/assets/plugin-icons/google-drive.svg",
    "mono": false,
    "tools": [
      {
        "name": "auth_status",
        "description": "检查当前 Google OAuth 2.0 与环境变量令牌授权状态（全程脱敏，绝不返回明文密钥）。",
        "readOnly": true
      },
      {
        "name": "start_oauth_login",
        "description": "发起 Google OAuth 2.0 离线授权流程，启动本地 127.0.0.1 回调端口并生成含 refresh_token 请求的授权页面链接。",
        "readOnly": false
      },
      {
        "name": "complete_oauth_login",
        "description": "提交授权码 code 或回跳后的完整回调 URL 完成 Google OAuth 2.0 换票，并以 0600 权限保存凭据。",
        "readOnly": false
      },
      {
        "name": "logout",
        "description": "退出 Google OAuth 授权并删除本地持久化凭据文件。",
        "readOnly": false
      },
      {
        "name": "search_files",
        "description": "按关键字或 Drive 查询语法检索 Google Drive 中的文档、表格、文件夹与共享文件。",
        "readOnly": true
      },
      {
        "name": "read_doc",
        "description": "读取指定 Google Docs 文档并将正文段落、标题、列表与表格转换为简洁 Markdown，同时返回末尾索引。",
        "readOnly": true
      },
      {
        "name": "append_doc_text",
        "description": "向指定 Google Docs 文档末尾（或指定索引）原子插入文本段落。",
        "readOnly": false
      },
      {
        "name": "read_sheet",
        "description": "读取指定 Google Sheets 电子表格的指定单元格区域数据（A1 表示法）。",
        "readOnly": true
      },
      {
        "name": "append_sheet_rows",
        "description": "向指定 Google Sheets 电子表格区域末尾追加一行或多行数据。",
        "readOnly": false
      },
      {
        "name": "create_doc",
        "description": "创建一个新的空白 Google Docs 文档。",
        "readOnly": false
      }
    ],
    "slots": [
      {
        "slot": "right_panel",
        "id": "panel",
        "title": "Google Drive",
        "description": "管理 Google OAuth 2.0 离线自动刷新授权并诊断云盘、Docs 与 Sheets 连通性"
      }
    ],
    "skills": [
      {
        "name": "google-drive-workflow",
        "description": "指导智能体在 Google Drive、Google Docs 与 Google Sheets 中检索需求设计并归档工程结论。"
      }
    ],
    "themes": [],
    "nameEn": "Google Drive / Docs / Sheets",
    "descriptionEn": "Connects to Google Workspace (Drive v3, Docs v1, Sheets v4) via local OAuth 2.0 with auto-refresh for file search, Docs Markdown read/write, and Sheets range read & row append.",
    "runtimeRequirementsEn": [
      "Requires environment variable(s): GOOGLE_ACCESS_TOKEN (or project config)."
    ],
    "author": "Reeve Official",
    "addedAt": "2026-11-25T09:46:40+08:00"
  },
  {
    "id": "airtable",
    "name": "Airtable 多维表连接",
    "version": "1.1.0",
    "reeveVersion": ">=0.1.020",
    "contractVersion": 1,
    "kind": "worker",
    "category": "研发协同",
    "tags": [
      "airtable",
      "database",
      "records",
      "schema"
    ],
    "description": "接入 Airtable Web API（Personal Access Token），提供 Base 列表、数据表 Schema 自省、filterByFormula 条件检索以及记录创建与更新能力。",
    "permissions": [
      "network:airtable"
    ],
    "permissionRisk": "medium",
    "sha256": "4a86b09b1822a5631e9622e43eb7149dbddac58d3a440e3675add38a441f2ccc",
    "runtimeRequirements": [
      "需配置环境变量 AIRTABLE_TOKEN"
    ],
    "featured": false,
    "icon": "/assets/plugin-icons/airtable.svg",
    "mono": false,
    "tools": [
      {
        "name": "list_bases",
        "description": "列出当前 Airtable Token 有权访问的所有 Base 列表。",
        "readOnly": true
      },
      {
        "name": "get_base_schema",
        "description": "读取指定 Airtable Base 下全部数据表及其字段 Schema（含字段类型与选项）。",
        "readOnly": true
      },
      {
        "name": "list_records",
        "description": "按视图或公式条件查询指定 Airtable 数据表记录。",
        "readOnly": true
      },
      {
        "name": "create_record",
        "description": "向指定 Airtable 数据表新增一条记录。",
        "readOnly": false
      },
      {
        "name": "update_record",
        "description": "局部更新（PATCH）指定 Airtable 记录的字段值。",
        "readOnly": false
      }
    ],
    "slots": [
      {
        "slot": "right_panel",
        "id": "panel",
        "title": "Airtable 多维表",
        "description": "检验 Airtable 令牌并列举可访问 Base，支持 Schema 自省与记录查询"
      }
    ],
    "skills": [
      {
        "name": "airtable-workflow",
        "description": "指导智能体先自省 Airtable 表结构再执行精确公式检索与记录写回。"
      }
    ],
    "themes": [],
    "nameEn": "Airtable Bases",
    "descriptionEn": "Connects to Airtable Web API (PAT) for Base listing, table schema introspection, filterByFormula querying, and controlled record create/update.",
    "runtimeRequirementsEn": [
      "Requires environment variable(s): AIRTABLE_TOKEN (or project config)."
    ],
    "author": "Reeve Official",
    "addedAt": "2026-11-25T09:46:40+08:00"
  },
  {
    "id": "slack",
    "name": "Slack 消息协同",
    "version": "1.1.0",
    "reeveVersion": ">=0.1.020",
    "contractVersion": 1,
    "kind": "worker",
    "category": "消息通知",
    "tags": [
      "slack",
      "messaging",
      "chatops",
      "notifications"
    ],
    "description": "接入 Slack Web API，提供频道列表查询、历史消息读取与消息/线程回复发送能力。",
    "permissions": [
      "network:slack"
    ],
    "permissionRisk": "medium",
    "sha256": "043880e938184c1df5ca6c2b3fa6606b2c42ddc36918b02874357b7ceca9faec",
    "runtimeRequirements": [
      "需配置环境变量 SLACK_BOT_TOKEN"
    ],
    "featured": false,
    "icon": "/assets/plugin-icons/slack.svg",
    "mono": false,
    "tools": [
      {
        "name": "list_channels",
        "description": "列出 Slack 机器人可访问的公开或私有频道。",
        "readOnly": true
      },
      {
        "name": "read_messages",
        "description": "读取指定 Slack 频道的最近消息记录。",
        "readOnly": true
      },
      {
        "name": "post_message",
        "description": "向指定 Slack 频道或消息线程发送通知。",
        "readOnly": false
      }
    ],
    "slots": [
      {
        "slot": "right_panel",
        "id": "panel",
        "title": "Slack 协同",
        "description": "同步 Slack 频道列表并快速读取讨论或发送通知"
      }
    ],
    "skills": [
      {
        "name": "slack-collab-workflow",
        "description": "指导智能体通过 Slack 获取上下文讨论并发送研发进度通知。"
      }
    ],
    "themes": [],
    "nameEn": "Slack Messaging",
    "descriptionEn": "Connects to Slack Web API for channel listing, conversation history reading, and posting messages or thread replies.",
    "runtimeRequirementsEn": [
      "Requires environment variable(s): SLACK_BOT_TOKEN (or project config)."
    ],
    "author": "Reeve Official",
    "addedAt": "2026-11-17T15:34:37+08:00",
    "auth": {
      "summary": "加密托管 Slack Bot User OAuth Token，或通过 Slack App OAuth 2.0 完成浏览器授权",
      "docsUrl": "https://api.slack.com/authentication/oauth-v2",
      "defaultMethod": "api-token",
      "methods": [
        {
          "type": "oauth2",
          "id": "oauth2",
          "label": "Slack OAuth 2.0 授权"
        },
        {
          "type": "token",
          "id": "api-token",
          "label": "Bot Token 连接",
          "fieldsCount": 1,
          "envNames": [
            "SLACK_BOT_TOKEN"
          ]
        }
      ]
    }
  },
  {
    "id": "discord",
    "name": "Discord 协同连接",
    "version": "1.1.0",
    "reeveVersion": ">=0.1.020",
    "contractVersion": 1,
    "kind": "worker",
    "category": "消息通知",
    "tags": [
      "discord",
      "bot",
      "webhook",
      "embed",
      "community"
    ],
    "description": "接入 Discord Bot REST API v10 与群组 Webhook，提供服务器（Guild）与频道浏览、历史消息读取，以及支持富文本 Embed 卡片的频道/Webhook 消息通知能力。",
    "permissions": [
      "network:discord"
    ],
    "permissionRisk": "medium",
    "sha256": "6833c1a00e8ca1c73dacd5a1dc927325ca540ea29a53d3e177fe75fd2470b55d",
    "runtimeRequirements": [
      "需配置 DISCORD_BOT_TOKEN 或 DISCORD_WEBHOOK_URL"
    ],
    "featured": false,
    "icon": "/assets/plugin-icons/discord.svg",
    "mono": false,
    "tools": [
      {
        "name": "list_guilds",
        "description": "列出当前 Discord Bot 所在的服务器（Guild）列表。",
        "readOnly": true
      },
      {
        "name": "list_channels",
        "description": "列出指定 Discord 服务器下的频道列表。",
        "readOnly": true
      },
      {
        "name": "read_messages",
        "description": "读取指定 Discord 频道的最近消息记录。",
        "readOnly": true
      },
      {
        "name": "send_channel_message",
        "description": "通过 Discord Bot 向指定频道发送文本或 Embed 卡片消息。",
        "readOnly": false
      },
      {
        "name": "send_webhook_message",
        "description": "通过 Discord Webhook 发送纯文本或 Embed 通知卡片。",
        "readOnly": false
      }
    ],
    "slots": [
      {
        "slot": "right_panel",
        "id": "panel",
        "title": "Discord 协同",
        "description": "检查 Discord Bot 与 Webhook 凭据状态，浏览服务器频道并发送通知"
      }
    ],
    "skills": [
      {
        "name": "discord-collab-workflow",
        "description": "指导智能体在 Discord 中收集社区/研发频道讨论并发送 Embed 通知。"
      }
    ],
    "themes": [],
    "nameEn": "Discord Messaging",
    "descriptionEn": "Connects to Discord Bot REST API v10 and Guild Webhooks for server/channel browsing, message history reading, and rich Embed notifications.",
    "runtimeRequirementsEn": [
      "Requires environment variable(s): DISCORD_BOT_TOKEN, DISCORD_WEBHOOK_URL (or project config)."
    ],
    "author": "Reeve Official",
    "addedAt": "2026-11-25T09:46:40+08:00"
  },
  {
    "id": "microsoft-teams",
    "name": "Microsoft Teams 协同",
    "version": "1.1.0",
    "reeveVersion": ">=0.1.020",
    "contractVersion": 1,
    "kind": "worker",
    "category": "消息通知",
    "tags": [
      "teams",
      "microsoft",
      "graph",
      "webhook",
      "adaptive-card"
    ],
    "description": "接入 Microsoft Graph API 与 Teams Incoming Webhook / Power Automate Workflows，支持团队与频道查询、频道消息读取与发送，以及 Adaptive Card 卡片通知推送能力。",
    "permissions": [
      "network:microsoft-teams"
    ],
    "permissionRisk": "medium",
    "sha256": "5d6956265237e2b2c93ee6452d28e1cbaf53f4c69a82bc4efa04a698fa44314a",
    "runtimeRequirements": [
      "需配置 TEAMS_GRAPH_TOKEN 或 TEAMS_WEBHOOK_URL"
    ],
    "featured": false,
    "icon": "/assets/plugin-icons/microsoft-teams.svg",
    "mono": false,
    "tools": [
      {
        "name": "list_teams",
        "description": "列出当前用户已加入的 Microsoft Teams 团队列表（需配置 TEAMS_GRAPH_TOKEN）。",
        "readOnly": true
      },
      {
        "name": "list_channels",
        "description": "列出指定 Microsoft Teams 团队下的频道列表。",
        "readOnly": true
      },
      {
        "name": "read_channel_messages",
        "description": "读取指定 Teams 频道的最近消息记录。",
        "readOnly": true
      },
      {
        "name": "send_channel_message",
        "description": "通过 Microsoft Graph API 向指定 Teams 频道发送文本或 HTML 消息。",
        "readOnly": false
      },
      {
        "name": "send_webhook_card",
        "description": "通过 Teams Webhook 或 Power Automate Workflow 发送标准 Adaptive Card 通知。",
        "readOnly": false
      }
    ],
    "slots": [
      {
        "slot": "right_panel",
        "id": "panel",
        "title": "Microsoft Teams",
        "description": "检查 Microsoft Graph 与 Teams Webhook 凭据态并拉取团队频道讨论"
      }
    ],
    "skills": [
      {
        "name": "teams-collab-workflow",
        "description": "指导智能体在 Microsoft Teams 中读取团队频道消息并发送 Adaptive Card 通知。"
      }
    ],
    "themes": [],
    "nameEn": "Microsoft Teams",
    "descriptionEn": "Connects to Microsoft Graph API and Teams Incoming Webhooks / Power Automate for team/channel lookups, message history, and Adaptive Card notifications.",
    "runtimeRequirementsEn": [
      "Requires environment variable(s): TEAMS_GRAPH_TOKEN, TEAMS_WEBHOOK_URL (or project config)."
    ],
    "author": "Reeve Official",
    "addedAt": "2026-11-25T09:46:40+08:00"
  },
  {
    "id": "feishu",
    "name": "飞书协同连接",
    "version": "1.1.0",
    "reeveVersion": ">=0.1.020",
    "contractVersion": 1,
    "kind": "worker",
    "category": "消息通知",
    "tags": [
      "feishu",
      "lark",
      "webhook",
      "docx",
      "wiki",
      "bitable"
    ],
    "description": "接入飞书开放平台与群机器人 Webhook（支持 HMAC-SHA256 签名校验），提供群聊消息读写、通知卡片发送，以及飞书云文档（Docx）、知识库节点（Wiki）与多维表格（Bitable）读写协同能力。",
    "permissions": [
      "network:feishu"
    ],
    "permissionRisk": "medium",
    "sha256": "cadddb06c97879fb88103c9fee7e3887832b203ccf4ec6638fe0676b6d9ff18b",
    "runtimeRequirements": [
      "需配置 FEISHU_WEBHOOK_URL 或 FEISHU_APP_ID / FEISHU_APP_SECRET"
    ],
    "featured": false,
    "icon": "/assets/plugin-icons/feishu.svg",
    "mono": false,
    "tools": [
      {
        "name": "list_chats",
        "description": "列出飞书应用机器人所在的群聊列表（需配置 FEISHU_APP_ID 与 FEISHU_APP_SECRET）。",
        "readOnly": true
      },
      {
        "name": "read_messages",
        "description": "读取指定飞书群聊的最近消息记录。",
        "readOnly": true
      },
      {
        "name": "send_message",
        "description": "向飞书群发送文本通知（若传入 chatId 则走开放平台应用消息，否则走 FEISHU_WEBHOOK_URL 群机器人）。",
        "readOnly": false
      },
      {
        "name": "resolve_wiki_node",
        "description": "解析飞书知识库 Wiki 节点或链接，返回底层实际文档的 objType 与 objToken。",
        "readOnly": true
      },
      {
        "name": "read_doc",
        "description": "读取飞书云文档（Docx 或 Wiki 挂载的文档）标题、版本号与纯文本正文内容。",
        "readOnly": true
      },
      {
        "name": "append_doc_text",
        "description": "向指定飞书新版云文档（Docx）追加文本段落（自动按换行拆分为多个段落块）。",
        "readOnly": false
      },
      {
        "name": "query_bitable_records",
        "description": "查询飞书多维表格（Bitable）记录列表（支持从 base/wiki 链接自动解析 app_token 与 table_id）。",
        "readOnly": true
      },
      {
        "name": "create_bitable_record",
        "description": "向飞书多维表格（Bitable）指定数据表新增一条结构化记录。",
        "readOnly": false
      }
    ],
    "slots": [
      {
        "slot": "right_panel",
        "id": "panel",
        "title": "飞书协同",
        "description": "检查飞书应用与机器人状态，支持群聊、云文档（Docx/Wiki）与多维表格（Bitable）协同"
      }
    ],
    "skills": [
      {
        "name": "feishu-notify-workflow",
        "description": "指导智能体在飞书中读取群聊、云文档（Docx/Wiki）与多维表格（Bitable），并发送研发进度通知。"
      }
    ],
    "themes": [],
    "nameEn": "Feishu / Lark Collaboration",
    "descriptionEn": "Connects to Feishu Open Platform and signed Bot Webhooks (HMAC-SHA256) for group messaging, interactive cards, Docx cloud docs, Wiki nodes, and Bitable read/write.",
    "runtimeRequirementsEn": [
      "Requires environment variable(s): FEISHU_WEBHOOK_URL, FEISHU_APP_ID, FEISHU_APP_SECRET (or project config)."
    ],
    "author": "Reeve Official",
    "addedAt": "2026-11-17T15:34:37+08:00"
  },
  {
    "id": "wecom",
    "name": "企业微信协同连接",
    "version": "1.1.0",
    "reeveVersion": ">=0.1.020",
    "contractVersion": 1,
    "kind": "worker",
    "category": "消息通知",
    "tags": [
      "wecom",
      "wxwork",
      "webhook",
      "wedoc",
      "notifications"
    ],
    "description": "接入企业微信群机器人 Webhook 与企业自建应用 API，支持群聊文本/Markdown 通知推送、应用消息下发以及企业微信微文档（WeDoc）信息查询、正文提取与创建能力。",
    "permissions": [
      "network:wecom"
    ],
    "permissionRisk": "medium",
    "sha256": "691cd486767ade3d4d45ab782c48c67da9be364c217415b6f66805e2ff97074c",
    "runtimeRequirements": [
      "需配置 WECOM_WEBHOOK_URL/KEY 或 WECOM_CORP_ID / WECOM_CORP_SECRET"
    ],
    "featured": false,
    "icon": "/assets/plugin-icons/wecom.svg",
    "mono": false,
    "tools": [
      {
        "name": "send_webhook_message",
        "description": "通过企业微信群机器人 Webhook 发送文本或 Markdown 群通知（支持 @ 成员提醒）。",
        "readOnly": false
      },
      {
        "name": "send_app_message",
        "description": "通过企业微信自建应用接口向成员或部门发送文本/Markdown 消息（需 WECOM_CORP_ID、WECOM_CORP_SECRET 与 WECOM_AGENT_ID）。",
        "readOnly": false
      },
      {
        "name": "get_doc_info",
        "description": "查询企业微信微文档（WeDoc）或表格的基础元数据信息。",
        "readOnly": true
      },
      {
        "name": "read_doc",
        "description": "读取企业微信智能文档（WeDoc）正文内容并提取纯文本摘要。",
        "readOnly": true
      },
      {
        "name": "create_doc",
        "description": "通过企业微信自建应用新建空白文档、表格或智能表格。",
        "readOnly": false
      }
    ],
    "slots": [
      {
        "slot": "right_panel",
        "id": "panel",
        "title": "企业微信",
        "description": "检查企业微信自建应用与群机器人 Webhook 状态，并触发通知/微文档快捷指令"
      }
    ],
    "skills": [
      {
        "name": "wecom-collab-workflow",
        "description": "指导智能体通过企业微信发送构建/告警通知并协同读写微文档（WeDoc）。"
      }
    ],
    "themes": [],
    "nameEn": "WeCom Collaboration",
    "descriptionEn": "Connects to WeCom Bot Webhooks and Enterprise App APIs for text/Markdown group alerts, app messaging, and WeDoc inspection, extraction, and creation.",
    "runtimeRequirementsEn": [
      "Requires environment variable(s): WECOM_WEBHOOK_URL, WECOM_CORP_ID, WECOM_CORP_SECRET (or project config)."
    ],
    "author": "Reeve Official",
    "addedAt": "2026-11-25T09:46:40+08:00"
  },
  {
    "id": "dingtalk",
    "name": "钉钉协同连接",
    "version": "1.1.0",
    "reeveVersion": ">=0.1.020",
    "contractVersion": 1,
    "kind": "worker",
    "category": "消息通知",
    "tags": [
      "dingtalk",
      "webhook",
      "todo",
      "notifications"
    ],
    "description": "接入钉钉加签群机器人 Webhook（HMAC-SHA256）与钉钉新版 OpenAPI v1.0，提供群消息通知、用户待办事项查询与创建以及企业内部机器人群发消息能力。",
    "permissions": [
      "network:dingtalk"
    ],
    "permissionRisk": "medium",
    "sha256": "688953712feb9cda68809048f9d1db993cbb05f2cf0839d21b4fbc2526180875",
    "runtimeRequirements": [
      "需配置 DINGTALK_WEBHOOK_URL（可选 SECRET）或 DINGTALK_APP_KEY / DINGTALK_APP_SECRET"
    ],
    "featured": false,
    "icon": "/assets/plugin-icons/dingtalk.svg",
    "mono": false,
    "tools": [
      {
        "name": "send_webhook_message",
        "description": "通过钉钉群自定义机器人 Webhook 发送文本或 Markdown 通知（配置 DINGTALK_WEBHOOK_SECRET 时自动计算 HMAC-SHA256 加签）。",
        "readOnly": false
      },
      {
        "name": "list_todos",
        "description": "查询指定钉钉用户的组织内待办任务列表（需 DINGTALK_APP_KEY 与 DINGTALK_APP_SECRET）。",
        "readOnly": true
      },
      {
        "name": "create_todo",
        "description": "为指定钉钉用户创建一条新的待办任务。",
        "readOnly": false
      },
      {
        "name": "send_robot_group_message",
        "description": "通过钉钉开放平台企业内部机器人（v1.0/robot/groupMessages/send）向指定群发送消息。",
        "readOnly": false
      }
    ],
    "slots": [
      {
        "slot": "right_panel",
        "id": "panel",
        "title": "钉钉协同",
        "description": "检查钉钉加签机器人与开放平台应用状态，同步待办事项并发送研发通知"
      }
    ],
    "skills": [
      {
        "name": "dingtalk-collab-workflow",
        "description": "指导智能体在钉钉中发送加签群通知、查看用户待办与跟进任务同步。"
      }
    ],
    "themes": [],
    "nameEn": "DingTalk Collaboration",
    "descriptionEn": "Connects to signed DingTalk Bot Webhooks (HMAC-SHA256) and DingTalk OpenAPI v1.0 for group alerts, user to-do queries/creation, and enterprise bot broadcasts.",
    "runtimeRequirementsEn": [
      "Requires environment variable(s): DINGTALK_WEBHOOK_URL, SECRET, DINGTALK_APP_KEY, DINGTALK_APP_SECRET (or project config)."
    ],
    "author": "Reeve Official",
    "addedAt": "2026-11-25T09:46:40+08:00"
  },
  {
    "id": "s3-storage",
    "name": "S3 兼容对象存储",
    "version": "1.1.0",
    "reeveVersion": ">=0.1.020",
    "contractVersion": 1,
    "kind": "worker",
    "category": "云服务与部署",
    "tags": [
      "s3",
      "r2",
      "oss",
      "minio",
      "storage"
    ],
    "description": "零依赖原生 AWS SigV4 签名实现，兼容 AWS S3、Cloudflare R2、MinIO 与阿里云 OSS，提供存储桶列表、对象检索、元数据检查、预签名 URL 生成与受控删除能力。",
    "permissions": [
      "network:s3"
    ],
    "permissionRisk": "medium",
    "sha256": "c56deeffd55aade11399cdb320ad1ccdd09ebbb5ef36cfddf5c76d1e3a54a826",
    "runtimeRequirements": [
      "需配置 S3_ACCESS_KEY_ID 与 S3_SECRET_ACCESS_KEY"
    ],
    "featured": false,
    "icon": "/assets/plugin-icons/s3-storage.svg",
    "mono": false,
    "tools": [
      {
        "name": "list_buckets",
        "description": "列出当前 S3 兼容存储账号下的所有 Bucket。",
        "readOnly": true
      },
      {
        "name": "list_objects",
        "description": "列出指定 Bucket 下的对象列表（支持 prefix 前缀过滤）。",
        "readOnly": true
      },
      {
        "name": "head_object",
        "description": "只读检查指定对象的大小、Content-Type、ETag 与最后修改时间。",
        "readOnly": true
      },
      {
        "name": "presign_get_url",
        "description": "本地生成只读预签名下载链接（SigV4 Query 签名，不回传 Secret Key）。",
        "readOnly": true
      },
      {
        "name": "delete_object",
        "description": "删除指定 Bucket 中的单个对象。",
        "readOnly": false
      }
    ],
    "slots": [
      {
        "slot": "right_panel",
        "id": "panel",
        "title": "对象存储",
        "description": "查看 S3 / R2 / MinIO 凭据状态并浏览存储桶列表"
      }
    ],
    "skills": [
      {
        "name": "s3-storage-workflow",
        "description": "指导智能体安全检索 S3/R2/MinIO 对象存储资源并排查静态资产。"
      }
    ],
    "themes": [],
    "nameEn": "S3-Compatible Storage",
    "descriptionEn": "Zero-dependency native AWS SigV4 client compatible with AWS S3, Cloudflare R2, MinIO, and Aliyun OSS for bucket listing, object search, metadata, presigned URLs, and controlled deletion.",
    "runtimeRequirementsEn": [
      "Requires environment variable(s): S3_ACCESS_KEY_ID, S3_SECRET_ACCESS_KEY (or project config)."
    ],
    "author": "Reeve Official",
    "addedAt": "2026-11-17T15:34:37+08:00"
  },
  {
    "id": "stripe",
    "name": "Stripe 支付调试",
    "version": "1.1.0",
    "reeveVersion": ">=0.1.020",
    "contractVersion": 1,
    "kind": "worker",
    "category": "业务与支付",
    "tags": [
      "stripe",
      "payments",
      "webhooks",
      "saas"
    ],
    "description": "接入 Stripe REST API，提供最近事件流、PaymentIntents、订阅状态与 Webhook 端点只读排查，以及受控退款能力。",
    "permissions": [
      "network:stripe"
    ],
    "permissionRisk": "medium",
    "sha256": "424834b9fb5ecfc3f42867847d1d705a399e6b638706d5e82c1ba9ee12883f62",
    "runtimeRequirements": [
      "需配置环境变量 STRIPE_API_KEY"
    ],
    "featured": false,
    "icon": "/assets/plugin-icons/stripe.svg",
    "mono": false,
    "tools": [
      {
        "name": "list_events",
        "description": "列出最近的 Stripe 事件（支持按 type 过滤，如 checkout.session.completed / invoice.payment_failed）。",
        "readOnly": true
      },
      {
        "name": "list_payment_intents",
        "description": "列出最近的 PaymentIntents 支付单及状态。",
        "readOnly": true
      },
      {
        "name": "list_subscriptions",
        "description": "列出 Stripe 订阅状态与周期信息。",
        "readOnly": true
      },
      {
        "name": "list_webhook_endpoints",
        "description": "列出已配置的 Stripe Webhook 端点 URL 与订阅事件列表（自动脱敏签名密钥）。",
        "readOnly": true
      },
      {
        "name": "create_refund",
        "description": "针对指定的 PaymentIntent 发起退款（支持全额或部分金额）。",
        "readOnly": false
      }
    ],
    "slots": [
      {
        "slot": "right_panel",
        "id": "panel",
        "title": "Stripe 支付",
        "description": "识别测试/生产密钥模式并拉取最近支付事件与回调状态"
      }
    ],
    "skills": [
      {
        "name": "stripe-debug-workflow",
        "description": "指导智能体安全排查 Stripe 支付回调、订阅状态与测试退款。"
      }
    ],
    "themes": [],
    "nameEn": "Stripe Payments Debugger",
    "descriptionEn": "Connects to Stripe REST API for read-only inspection of recent events, PaymentIntents, subscriptions, and Webhook endpoints, plus controlled refunds.",
    "runtimeRequirementsEn": [
      "Requires environment variable(s): STRIPE_API_KEY (or project config)."
    ],
    "author": "Reeve Official",
    "addedAt": "2026-11-17T15:34:37+08:00",
    "auth": {
      "summary": "加密托管 Stripe API Key（强烈推荐使用最小只读权限 Restricted Key）",
      "docsUrl": "https://docs.stripe.com/keys",
      "defaultMethod": "api-token",
      "methods": [
        {
          "type": "token",
          "id": "api-token",
          "label": "Stripe API Key 连接",
          "fieldsCount": 1,
          "envNames": [
            "STRIPE_API_KEY"
          ]
        }
      ]
    }
  },
  {
    "id": "kubernetes",
    "name": "Kubernetes 集群诊断",
    "version": "1.1.0",
    "reeveVersion": ">=0.1.020",
    "contractVersion": 1,
    "kind": "worker",
    "category": "基础设施",
    "tags": [
      "kubernetes",
      "k8s",
      "kubectl",
      "devops",
      "pods"
    ],
    "description": "封装本机 kubectl 工具链，提供集群上下文查看、Pod 状态与重启排查、容器日志读取（自动脱敏）、Describe 详情、Warning 事件检索以及受控 Deployment 滚动重启能力。",
    "permissions": [
      "process:kubectl",
      "fs:project-read"
    ],
    "permissionRisk": "high",
    "sha256": "51a82d164340663ac08f21d15a69bd287f53d3f48d67f5709fd99efbc518677e",
    "runtimeRequirements": [
      "需本机安装 kubectl 并配置有效 kubeconfig"
    ],
    "featured": false,
    "icon": "/assets/plugin-icons/kubernetes.svg",
    "mono": false,
    "tools": [
      {
        "name": "cluster_context",
        "description": "检查本机 kubectl 可用性、当前上下文与可用 Namespace 列表。",
        "readOnly": true
      },
      {
        "name": "list_pods",
        "description": "列出指定命名空间下的 Pod 状态、就绪数、重启次数与所在节点。",
        "readOnly": true
      },
      {
        "name": "get_pod_logs",
        "description": "读取指定 Pod 容器的最近日志（自动脱敏常见 Bearer/Token/Key）。",
        "readOnly": true
      },
      {
        "name": "describe_resource",
        "description": "查看指定 K8s 资源（pod / deployment / service / ingress / node）的 describe 详情。",
        "readOnly": true
      },
      {
        "name": "list_events",
        "description": "按时间排序列出命名空间下的 K8s 调度与异常事件。",
        "readOnly": true
      },
      {
        "name": "rollout_restart",
        "description": "对指定 Deployment 触发受控滚动重启（kubectl rollout restart）。",
        "readOnly": false
      }
    ],
    "slots": [
      {
        "slot": "right_panel",
        "id": "panel",
        "title": "K8s 集群",
        "description": "查看当前 kubectl 集群上下文、命名空间与 Pod 运行状态"
      }
    ],
    "skills": [
      {
        "name": "kubernetes-debug-workflow",
        "description": "指导智能体有序排查 CrashLoopBackOff、ImagePullBackOff 等 K8s 故障。"
      }
    ],
    "themes": [],
    "nameEn": "Kubernetes Diagnostics",
    "descriptionEn": "Wraps local kubectl for cluster contexts, Pod status & restart triage, auto-redacted container logs, Describe output, Warning events, and controlled Deployment rollouts.",
    "runtimeRequirementsEn": [
      "Requires local kubectl CLI with a valid kubeconfig context."
    ],
    "author": "Reeve Official",
    "addedAt": "2026-11-17T15:34:37+08:00"
  },
  {
    "id": "browser-probe",
    "name": "浏览器页面探针",
    "version": "1.1.0",
    "reeveVersion": ">=0.1.020",
    "contractVersion": 1,
    "kind": "worker",
    "category": "质量保障",
    "tags": [
      "browser",
      "chrome",
      "e2e",
      "probe",
      "screenshot"
    ],
    "description": "面向本地 Web 服务与线上页面的只读探针（自动探测本机 Chrome/Chromium 无头模式，无浏览器时平滑降级为 HTTP + HTML 诊断），支持采集页面标题、Console 报错与工作区截图保存。",
    "permissions": [
      "network:http",
      "process:browser",
      "fs:project-write"
    ],
    "permissionRisk": "high",
    "sha256": "28d725060c9e14fa00d89ffbe8792f6efab5f478c4dbd58ce41ab23375d6a71d",
    "runtimeRequirements": [
      "开箱即用（若需无头渲染与截图需本机安装 Chrome/Chromium）"
    ],
    "featured": false,
    "icon": "/assets/plugin-icons/browser-probe.svg",
    "mono": false,
    "tools": [
      {
        "name": "probe_page",
        "description": "探测指定 URL 的 HTTP 状态、加载耗时、页面标题、关键 Meta/H1、Console 报错、未捕获 JS 异常与 4xx/5xx 失败请求（优先使用本机无头 Chrome CDP，否则平滑降级为 HTTP 探针）。",
        "readOnly": true
      },
      {
        "name": "capture_screenshot",
        "description": "使用本机无头 Chrome/Chromium 将目标页面截图保存到项目 .reeve/screenshots/ 目录（支持整页截图、缩放比与等待时长）。",
        "readOnly": false
      }
    ],
    "slots": [
      {
        "slot": "right_panel",
        "id": "panel",
        "title": "页面探针",
        "description": "快速探测本地开发服务或线上页面状态、标题与控制台异常"
      }
    ],
    "skills": [
      {
        "name": "browser-probe-workflow",
        "description": "指导智能体在启动本地开发服务后验证页面渲染、控制台/网络异常与视觉留档。"
      }
    ],
    "themes": [],
    "nameEn": "Browser Page Probe",
    "descriptionEn": "Read-only web probe (auto-detects local headless Chrome/Chromium with HTTP+HTML fallback) capturing page titles, Console errors, and workspace screenshots.",
    "runtimeRequirementsEn": [
      "Auto-detects local Chrome/Chromium headless binary (falls back to HTTP + HTML probe)."
    ],
    "author": "Reeve Official",
    "addedAt": "2026-11-17T15:34:37+08:00",
    "configSchema": {
      "summary": "自定义浏览器探针的默认截图视口尺寸、超时毫秒数与整页截图策略",
      "fields": [
        {
          "key": "defaultViewportWidth",
          "label": "默认视口宽度（px）",
          "description": "capture_screenshot 未显式传入 width 时使用的视口宽度",
          "type": "number",
          "required": false,
          "default": 1280
        },
        {
          "key": "defaultViewportHeight",
          "label": "默认视口高度（px）",
          "description": "capture_screenshot 未显式传入 height 时使用的视口高度",
          "type": "number",
          "required": false,
          "default": 800
        },
        {
          "key": "defaultTimeoutMs",
          "label": "默认页面探测超时（毫秒）",
          "description": "probe_page 与 capture_screenshot 未显式传入 timeoutMs 时的等待上限",
          "type": "number",
          "required": false,
          "default": 15000
        },
        {
          "key": "defaultFullPage",
          "label": "默认截取整页长图",
          "description": "capture_screenshot 未显式指定 fullPage 时是否默认截取完整滚动页面",
          "type": "boolean",
          "required": false,
          "default": false
        }
      ]
    }
  },
  {
    "id": "pkg-audit",
    "name": "依赖与安全审计",
    "version": "1.1.0",
    "reeveVersion": ">=0.1.020",
    "contractVersion": 1,
    "kind": "worker",
    "category": "质量保障",
    "tags": [
      "security",
      "cve",
      "osv",
      "dependencies",
      "audit"
    ],
    "description": "跨语言项目依赖与安全审计插件：零依赖解析 package.json、go.mod、Cargo.toml 与 requirements.txt，并支持通过 OSV.dev 开放漏洞库批量检索已知 CVE 风险。",
    "permissions": [
      "fs:project-read",
      "network:osv"
    ],
    "permissionRisk": "medium",
    "sha256": "b4c40399b215b47d559aafcf8504a7f42cd599c6ae5d097585af7795a4243eb5",
    "runtimeRequirements": [
      "开箱即用（无需 API Key）"
    ],
    "featured": false,
    "icon": "/assets/plugin-icons/pkg-audit.svg",
    "mono": false,
    "tools": [
      {
        "name": "scan_dependencies",
        "description": "有界递归扫描项目工作区（支持 Monorepo 子包）中的声明清单与锁文件（package.json、package-lock.json、bun.lock、go.mod、go.sum、Cargo.toml、Cargo.lock、pyproject.toml、requirements.txt），按生态汇总精准依赖版本。",
        "readOnly": true
      },
      {
        "name": "audit_vulnerabilities",
        "description": "基于扫描到的精准依赖版本（优先锁文件）分片批量查询 OSV.dev 公共漏洞数据库并按严重度汇总已知 CVE 风险。",
        "readOnly": true
      }
    ],
    "slots": [
      {
        "slot": "right_panel",
        "id": "panel",
        "title": "依赖安全审计",
        "description": "盘点 npm / Go / Cargo / PyPI 依赖清单并执行 OSV 漏洞审计"
      }
    ],
    "skills": [
      {
        "name": "pkg-audit-workflow",
        "description": "指导智能体在发版或引入新库前完成 Monorepo 依赖盘点、锁文件精准核验与 CVE 漏洞检查。"
      }
    ],
    "themes": [],
    "nameEn": "Dependency & CVE Audit",
    "descriptionEn": "Cross-language dependency & security auditor: parses package.json, go.mod, Cargo.toml, and requirements.txt offline and checks known CVEs via OSV.dev.",
    "runtimeRequirementsEn": [
      "Zero external dependencies — runs locally offline out of the box."
    ],
    "author": "Reeve Official",
    "addedAt": "2026-11-17T15:34:37+08:00",
    "configSchema": {
      "summary": "自定义 Monorepo 递归扫描深度、单次审计包数上限与锁文件精确版本优先策略",
      "fields": [
        {
          "key": "maxDepth",
          "label": "Monorepo 最大递归深度",
          "description": "扫描子包清单与锁文件时的目录递归层数上限",
          "type": "number",
          "required": false,
          "default": 4
        },
        {
          "key": "maxPackages",
          "label": "单次最大扫描/审计包数",
          "description": "单次依赖列表返回与 OSV 批量漏洞查询的包数量上限",
          "type": "number",
          "required": false,
          "default": 300
        },
        {
          "key": "preferLockfiles",
          "label": "优先采用锁文件精确版本",
          "description": "同目录下存在 lockfile 时优先以精确锁定版本覆盖 manifest 范围版本号",
          "type": "boolean",
          "required": false,
          "default": true
        }
      ]
    }
  },
  {
    "id": "env-guard",
    "name": "环境变量与密钥守卫",
    "version": "1.0.0",
    "reeveVersion": ">=0.1.020",
    "contractVersion": 1,
    "kind": "worker",
    "category": "质量保障",
    "tags": [
      "env",
      "secrets",
      "security",
      "dotenv",
      "gitignore",
      "audit"
    ],
    "description": "零外部依赖、纯本地离线的环境变量漂移治理与源码防泄密插件：脱敏比对跨语言代码与 .env* 差异、检查 .gitignore 防护、扫描硬编码密钥并安全同步 .env.example 模板。",
    "permissions": [
      "fs:project-read",
      "fs:project-write"
    ],
    "permissionRisk": "high",
    "sha256": "2863a0c398224761942e60002aa99d31d01da3bd41a1901f10f0e34a19369344",
    "runtimeRequirements": [
      "开箱即用（零外部依赖，纯本地离线分析）"
    ],
    "featured": true,
    "icon": "/assets/plugin-icons/env-guard.svg",
    "mono": false,
    "tools": [
      {
        "name": "scan_env_drift",
        "description": "只读扫描项目 .env* 文件与 JS/TS/Go/Python/Rust/YAML 源码中的环境变量引用，输出缺失键、未登记键、冗余键及 .gitignore 未保护风险（绝不输出任何 .env 明文值）。",
        "readOnly": true
      },
      {
        "name": "scan_secrets",
        "description": "纯本地离线扫描项目源码与配置中的潜在明文密钥泄漏（云密钥、AI API Key、Webhook、私钥 PEM、带密码数据库连接串、JWT 及高熵敏感赋值），命中结果强制截断脱敏。",
        "readOnly": true
      },
      {
        "name": "inspect_env_files",
        "description": "只读自省项目内全部 .env* 文件结构：列出键清单、重复键、语法异常行、多环境键覆盖矩阵及模板文件疑似误填真实密钥的风险（全程零明文值输出）。",
        "readOnly": true
      },
      {
        "name": "sync_env_example",
        "description": "根据源码实际引用的环境变量增量更新环境模板文件（仅允许写入 *.example / *.sample / *.template / *.dist 模板，禁止覆盖 .env 等真实环境文件，绝不复制真实密钥值）。",
        "readOnly": false
      }
    ],
    "slots": [
      {
        "slot": "right_panel",
        "id": "panel",
        "title": "环境变量与密钥守卫",
        "description": "脱敏巡检 .env 配置漂移、.gitignore 防护与源码硬编码密钥风险"
      },
      {
        "slot": "conversation.header.utilities",
        "id": "guard-capsule",
        "title": "Env Guard",
        "description": "顶栏快速查看环境变量与密钥巡检状态"
      }
    ],
    "skills": [
      {
        "name": "env-secret-hygiene",
        "description": "指导智能体安全排查环境变量缺失与提交前密钥泄漏，避免直接读取 .env 明文进入模型上下文。"
      }
    ],
    "themes": [],
    "nameEn": "Env & Secret Guard",
    "descriptionEn": "Zero-dependency, offline environment drift auditor and secret scanner that diffs cross-language code against .env files, verifies .gitignore rules, flags hardcoded secrets, and safely syncs .env.example templates.",
    "runtimeRequirementsEn": [
      "Zero external dependencies — runs locally offline out of the box."
    ],
    "author": "Reeve Official",
    "addedAt": "2026-11-30T20:03:58+08:00",
    "detail": "## 核心能力\n\n- **跨语言环境变量漂移扫描**：离线扫描 JS/TS、Go、Python、Rust、YAML 与 Shell 中的环境变量引用，比对 `.env*` 与 `.env.example`，精准列出缺失键、未登记键、冗余候选键及 `.gitignore` 漏防告警。\n- **纯本地防泄密审计**：检测云凭据、AI API Key、Webhook、PEM 私钥、带密码数据库连接串、JWT 与高熵敏感赋值，内置占位符降噪，全部命中结果强制截断脱敏。\n- **安全增量同步模板**：`sync_env_example` 保留原有注释并支持 `dryRun` 预览，仅允许写入 `*.example` / `*.sample` / `*.template` / `*.dist` 模板文件，严禁覆盖真实 `.env` 或复制明文密钥。\n- **零网络零明文设计**：无任何网络或子进程权限，提供右侧诊断面板、顶栏安全胶囊以及单文件体积/高熵开关/默认模板名可配置项。",
    "detailEn": "## Key Capabilities\n\n- **Cross-Language Env Drift Detection**: Scans JS/TS, Go, Python, Rust, YAML, and Shell codebases offline against `.env*` and `.env.example` to surface missing keys, undocumented vars, unused entries, and missing `.gitignore` rules.\n- **Offline Secret Scanning**: Detects cloud credentials, AI API keys, webhooks, PEM private keys, database URIs with passwords, JWTs, and high-entropy assignments with placeholder filtering and mandatory snippet redaction.\n- **Safe Template Sync**: `sync_env_example` preserves comments, supports `dryRun` previews, and restricts writes strictly to `*.example`, `*.sample`, `*.template`, or `*.dist` templates—never copying real values.\n- **Zero-Network & Zero-Plaintext**: Requires no network or subprocess permissions, includes a side diagnostic panel and header status capsule, and exposes configurable file size caps, entropy checks, and template filenames.",
    "locales": [
      "en",
      "zh"
    ],
    "configSchema": {
      "summary": "自定义源码扫描单文件体积上限、高熵启发式密钥检测开关与默认环境模板文件名",
      "fields": [
        {
          "key": "maxFileSizeKB",
          "label": "单文件最大扫描体积（KB）",
          "description": "超过该体积的文本文件将被安全跳过以保证扫描性能",
          "type": "number",
          "required": false,
          "default": 512
        },
        {
          "key": "strictEntropyCheck",
          "label": "启用高熵启发式密钥检测",
          "description": "开启后除 15 类确定性密钥特征外，还会基于香农熵检出疑似硬编码高随机凭据",
          "type": "boolean",
          "required": false,
          "default": true
        },
        {
          "key": "exampleTemplateName",
          "label": "默认示例模板文件名",
          "description": "sync_env_example 与漂移比对的默认目标模板（须为 *.example / *.sample / *.template / *.dist）",
          "type": "string",
          "required": false,
          "default": ".env.example"
        }
      ]
    }
  },
  {
    "id": "arch-lens",
    "name": "代码架构与依赖透视",
    "version": "1.0.0",
    "reeveVersion": ">=0.1.020",
    "contractVersion": 1,
    "kind": "worker",
    "category": "质量保障",
    "tags": [
      "architecture",
      "dependency-graph",
      "circular-deps",
      "impact-analysis",
      "mermaid",
      "hotspots"
    ],
    "description": "零外部依赖、100% 纯只读离线的跨语言架构分析插件：支持 JS/TS、Go、Python、Rust 内部依赖图构建、Tarjan 循环依赖检测、变更爆炸半径分析、耦合热点体检与 Mermaid 图谱导出。",
    "permissions": [
      "fs:project-read"
    ],
    "permissionRisk": "low",
    "sha256": "feb1fa45df94c44a8f35bdae5b1665702ea77b4d1f2659bf3efdd6b37eecab84",
    "runtimeRequirements": [
      "开箱即用（零外部依赖，100% 只读离线分析）"
    ],
    "featured": true,
    "icon": "/assets/plugin-icons/arch-lens.svg",
    "mono": false,
    "tools": [
      {
        "name": "build_dependency_graph",
        "description": "只读解析项目内跨语言模块依赖图（JS/TS 含 tsconfig paths 与 barrel 重导出、Go go.mod 内部包、Python 相对导入、Rust mod/crate），支持按文件或目录聚合输出邻接关系、Fan-in/Fan-out 排行与 Mermaid 图源码。",
        "readOnly": true
      },
      {
        "name": "analyze_impact",
        "description": "只读计算 1 个或多个目标文件/目录的变更爆炸半径（Blast Radius）：沿反向依赖边执行有界 BFS，输出分层直接/间接上游依赖方、受影响测试文件清单、下游依赖与风险评级。",
        "readOnly": true
      },
      {
        "name": "find_circular_deps",
        "description": "只读运行 Tarjan 强连通分量算法检测代码库中的循环依赖环，输出确定性闭环链与建议优先解耦的切入边（优先识别仅类型导入边）。",
        "readOnly": true
      },
      {
        "name": "scan_code_hotspots",
        "description": "只读扫描项目架构健康度与耦合热点：输出超大文件、高扇入核心枢纽、高扇出上帝文件、疑似孤立死文件（自动排除入口与测试）及分模块 TODO/FIXME/HACK 债务分布。",
        "readOnly": true
      }
    ],
    "slots": [
      {
        "slot": "right_panel",
        "id": "panel",
        "title": "代码架构透视",
        "description": "快速扫描项目模块依赖图、循环依赖与目标文件变更影响半径"
      },
      {
        "slot": "main",
        "id": "studio",
        "title": "架构图谱工作台",
        "description": "全幅模块耦合热力条形图、循环依赖诊断、影响半径查询与 Mermaid 导出工作台"
      },
      {
        "slot": "sidebar.nav",
        "id": "studio",
        "title": "架构图谱工作台",
        "description": "打开全幅代码架构与依赖透视工作台"
      }
    ],
    "skills": [
      {
        "name": "architecture-impact-review",
        "description": "指导智能体在 plan 规划或重构核心模块前定量评估变更爆炸半径、回归测试范围与循环依赖风险。"
      }
    ],
    "themes": [],
    "nameEn": "Architecture & Dependency Lens",
    "descriptionEn": "Offline, read-only architecture analyzer for JS/TS, Go, Python, and Rust repositories featuring dependency graphs, Tarjan cycle detection, change blast-radius tracing, coupling hotspots, and Mermaid export.",
    "runtimeRequirementsEn": [
      "Zero external dependencies — runs locally offline out of the box."
    ],
    "author": "Reeve Official",
    "addedAt": "2026-11-30T20:03:58+08:00",
    "detail": "## 核心能力\n\n- **跨语言模块依赖图谱**：离线解析 JS/TS（含 `tsconfig` 路径别名与 Barrel 重导出）、Go（`go.mod` 内部包）、Python 与 Rust 内部依赖关系，支持按目录或文件聚合输出 Fan-in/Fan-out 排行与 Mermaid 图源码。\n- **变更爆炸半径（Blast Radius）**：给定待改文件或目录，沿反向依赖边执行有界 BFS，分层列出直接与间接上游调用者、受影响测试文件清单及风险等级。\n- **Tarjan 循环依赖与耦合热点**：精准定位确定性循环依赖环并标出优先解耦的弱依赖边（如 `import type`），同步识别大文件、核心枢纽、上帝模块与技术债分布。\n- **100% 纯只读适配规划模式**：仅需 `fs:project-read` 权限，提供右侧伴随面板、全幅架构图谱工作台，以及扫描上限、扩散深度与是否纳入测试文件的灵活配置。",
    "detailEn": "## Key Capabilities\n\n- **Cross-Language Dependency Graphs**: Parses internal imports across JS/TS (including `tsconfig` paths and barrel re-exports), Go (`go.mod` packages), Python, and Rust, exporting directory- or file-level fan-in/fan-out rankings and Mermaid diagrams.\n- **Change Blast-Radius Analysis**: Runs bounded reverse-BFS from any target files or directories to identify direct and transitive callers, impacted test suites, and overall change risk.\n- **Tarjan Cycle & Hotspot Audits**: Surfaces deterministic circular dependency chains with low-cost break-edge hints (such as `import type`) alongside oversized files, high-fan-in hubs, god modules, and TODO/FIXME debt.\n- **100% Read-Only for Plan Mode**: Requests only `fs:project-read`, ships a right-side quick panel and full-width Architecture Studio, and supports configurable file limits, traversal depth, and test-file inclusion.",
    "locales": [
      "en",
      "zh"
    ],
    "previews": [
      "/assets/plugin-previews/arch-lens-panel.svg"
    ],
    "configSchema": {
      "summary": "自定义架构依赖图最大索引文件数、变更影响分析默认深度以及是否纳入测试文件",
      "fields": [
        {
          "key": "maxFiles",
          "label": "最大扫描源码文件数",
          "description": "构建内部模块依赖图时的文件索引数量上限",
          "type": "number",
          "required": false,
          "default": 1500
        },
        {
          "key": "defaultImpactDepth",
          "label": "影响半径默认扩散深度",
          "description": "analyze_impact 未显式传入 maxDepth 时的反向 BFS 跳数上限",
          "type": "number",
          "required": false,
          "default": 4
        },
        {
          "key": "includeTestsInGraph",
          "label": "依赖图中包含测试文件",
          "description": "关闭后构建依赖图与分析时自动排除 *.test.* / *_test.go 等测试文件",
          "type": "boolean",
          "required": false,
          "default": true
        }
      ]
    }
  },
  {
    "id": "a2ui",
    "name": "Google A2UI 生成式 UI",
    "version": "1.1.0",
    "reeveVersion": ">=0.1.020",
    "contractVersion": 1,
    "kind": "worker",
    "category": "研发协同",
    "tags": [
      "a2ui",
      "genui",
      "generative-ui",
      "google",
      "json-pointer"
    ],
    "description": "兼容 Google A2UI（v0.8 / v0.9 / v1.0）生成式界面协议，提供多版本 JSONL 校验与导出、RFC 6901 数据绑定、Reeve 原生实时画布、render_ui 对话卡片编译及双向 userAction 闭环。",
    "permissions": [
      "fs:project-read",
      "fs:project-write",
      "network:a2ui"
    ],
    "permissionRisk": "high",
    "sha256": "912c57dd53fbda2ebf936b4701e693ed12370b7f8e97ec70a63ff51c21317339",
    "runtimeRequirements": [
      "开箱即用（纯本地即可使用；对接远端服务可选配置 A2UI_ENDPOINT_URL / A2UI_API_KEY）"
    ],
    "featured": true,
    "icon": "/assets/plugin-icons/a2ui.svg",
    "mono": false,
    "tools": [
      {
        "name": "get_catalog",
        "description": "查询 Google A2UI 标准组件目录（20 种组件，覆盖 Basic Catalog 核心组件及 v0.8/v0.9 兼容组件）、支持协议版本、内置示例模板及远端端点配置状态。",
        "readOnly": true
      },
      {
        "name": "validate_stream",
        "description": "只读校验 A2UI JSON / JSONL / Markdown 代码块消息流（支持 v0.8 / v0.9 / v1.0），检测组件循环引用、缺失根组件与目录合规性。",
        "readOnly": true
      },
      {
        "name": "apply_messages",
        "description": "解析并应用 A2UI 消息流（createSurface/beginRendering、updateComponents/surfaceUpdate、updateDataModel/dataModelUpdate、deleteSurface）到运行时 Surface 画布。",
        "readOnly": false
      },
      {
        "name": "list_surfaces",
        "description": "列出当前运行时所有活跃 A2UI Surface 摘要与组件数量。",
        "readOnly": true
      },
      {
        "name": "get_surface",
        "description": "读取指定 Surface 的完整归一化组件树、数据模型与最近用户交互事件日志。",
        "readOnly": true
      },
      {
        "name": "update_data_model",
        "description": "按 RFC 6901 JSON Pointer 路径增量更新或删除指定 Surface 的数据模型，触发界面重渲染。",
        "readOnly": false
      },
      {
        "name": "delete_surface",
        "description": "从当前运行时画布销毁并移除指定 A2UI Surface。",
        "readOnly": false
      },
      {
        "name": "compile_to_render_ui",
        "description": "将指定 A2UI Surface 智能编译为 Reeve 内置 render_ui 工具可直接渲染的 GenUISpec 结构体。",
        "readOnly": true
      },
      {
        "name": "export_jsonl",
        "description": "将指定 A2UI Surface 序列化为标准 v0.8、v0.9 或 v1.0 协议的 JSONL 文本。",
        "readOnly": true
      },
      {
        "name": "dispatch_user_action",
        "description": "模拟或触发一次 A2UI userAction 用户交互事件并记录到事件日志（若配置 A2UI_ENDPOINT_URL 则自动安全转发并应用回流更新）。",
        "readOnly": false
      },
      {
        "name": "load_template",
        "description": "一键加载内置 A2UI 示例模板（travel-booking / release-dashboard / incident-triage）到实时画布。",
        "readOnly": false
      },
      {
        "name": "save_surface_file",
        "description": "将指定 A2UI Surface 导出为 JSONL 并安全保存到当前项目工作区内（默认 .reeve/a2ui/<surfaceId>.a2ui.jsonl）。",
        "readOnly": false
      },
      {
        "name": "load_surface_file",
        "description": "只读读取并校验工作区内的 .a2ui.jsonl / .a2ui.json 文件内容，不直接修改运行时画布。",
        "readOnly": true
      }
    ],
    "slots": [
      {
        "slot": "right_panel",
        "id": "panel",
        "title": "A2UI 生成式画布",
        "description": "实时渲染 Google A2UI Surface 交互组件树与数据模型事件流"
      },
      {
        "slot": "main",
        "id": "studio",
        "title": "A2UI 工作台",
        "description": "全幅 A2UI Surface 调试画布、JSONL 流编辑器与 render_ui 编译器"
      },
      {
        "slot": "sidebar.nav",
        "id": "studio",
        "title": "A2UI 工作台",
        "description": "打开全幅 Google A2UI 生成式界面工作台"
      }
    ],
    "skills": [
      {
        "name": "a2ui-generative-ui",
        "description": "指导智能体使用 Google A2UI（v0.8 / v0.9 / v1.0）协议构建声明式交互界面并联动 Reeve render_ui 与原生画布。"
      }
    ],
    "themes": [],
    "nameEn": "Google A2UI Generative UI",
    "descriptionEn": "Native Google A2UI (v0.8 / v0.9 / v1.0) runtime with JSONL validation, RFC 6901 data-model binding, live Reeve canvas slots, render_ui card compilation, and bidirectional userAction round-trips.",
    "runtimeRequirementsEn": [
      "Zero external dependencies; configure A2UI_ENDPOINT_URL, A2UI_API_KEY when connecting remotely."
    ],
    "author": "Reeve Official",
    "addedAt": "2026-11-26T18:51:23+08:00",
    "detail": "## 核心能力\n\n- **多版本协议归一化**：原生支持 A2UI `v0.8`、`v0.9` 与 `v1.0` 消息流与跨版本 JSONL 导出，自动提取 Markdown 代码块与 SSE 流并检测组件环路及目录合规性。\n- **20 种标准交互组件**：覆盖布局容器、列表、分页 Tabs、表单输入、滑块、多选、日期选择与媒体组件，支持按 RFC 6901 JSON Pointer 增量更新数据模型。\n- **双目标原生渲染**：既可在 Reeve 右侧伴随面板与全幅 A2UI 工作台中实时交互并回传 `userAction`，也可通过 `compile_to_render_ui` 编译为对话内嵌 `render_ui` 卡片。\n- **内置模板与安全护栏**：自带行程预订、发布看板与故障工单 3 套开箱模板，工作区持久化严格阻断路径逃逸，远端回调内置 SSRF 与请求头防注入校验。",
    "detailEn": "## Key Capabilities\n\n- **Multi-Version Protocol Support**: Normalizes and exports A2UI `v0.8`, `v0.9`, and `v1.0` streams, extracting Markdown fenced JSONL and SSE payloads while validating component cycles and catalog compliance.\n- **20 Standard Catalog Components**: Renders layout containers, lists, tabbed views, forms, sliders, choice pickers, and media widgets bound to live RFC 6901 JSON Pointer data models.\n- **Dual Native Targets**: Interact live inside the Reeve side panel and full-width A2UI Studio with bidirectional `userAction` events, or compile any surface into an inline `render_ui` conversation card.\n- **Starter Templates & Security Guards**: Includes travel-booking, release-dashboard, and incident-triage templates, workspace-scoped persistence, and SSRF plus header-injection checks for remote endpoints.",
    "locales": [
      "en",
      "zh"
    ],
    "previews": [
      "/assets/plugin-previews/a2ui-panel.svg"
    ]
  },
  {
    "id": "wallpaper-engine",
    "name": "Wallpaper Engine 动态皮肤",
    "version": "1.1.0",
    "reeveVersion": ">=0.1.026",
    "contractVersion": 1,
    "kind": "worker",
    "category": "桌面外观",
    "tags": [
      "wallpaper",
      "wallpaper-engine",
      "skin",
      "theme",
      "gif",
      "video"
    ],
    "description": "为 Reeve 桌面工作台提供动态壁纸与液态玻璃皮肤引擎，内置 5 套零依赖程序化循环动效预设，支持扫描并应用本机 Steam Wallpaper Engine 创意工坊壁纸与一键还原默认外观。",
    "permissions": [
      "fs:project-read",
      "fs:project-write",
      "fs:desktop-preferences"
    ],
    "permissionRisk": "high",
    "sha256": "5baf4904c3f1350a1623437cc28801f64f46bac62d5dfdeee39dc0b4b7b90090",
    "runtimeRequirements": [
      "开箱即用（零依赖内置 GIF89a 引擎；可选联动本机 Steam Wallpaper Engine 创意工坊）"
    ],
    "featured": true,
    "icon": "/assets/plugin-icons/wallpaper-engine.svg",
    "mono": false,
    "tools": [
      {
        "name": "scan_workshop",
        "description": "扫描本机 Steam Wallpaper Engine 创意工坊目录（431960）以及项目 .reeve/wallpapers/ 目录，列出可用的动态视频、GIF 动图与壁纸资源。",
        "readOnly": true
      },
      {
        "name": "download_workshop_wallpaper",
        "description": "直接下载并使用 Steam 创意工坊壁纸：解析工坊链接/ID，本机已下载则直接应用；否则唤起 Steam 客户端订阅，轮询等待下载完成后自动复制进 $REEVE_HOME/wallpapers 并应用到桌面背景。",
        "readOnly": false
      },
      {
        "name": "list_presets",
        "description": "列出内置的 5 套 Wallpaper Engine 风格程序化动态皮肤预设及其推荐的液态玻璃参数。",
        "readOnly": true
      },
      {
        "name": "generate_animated_skin",
        "description": "零依赖程序化渲染并生成循环动态 GIF 壁纸文件，保存到稳定目录 $REEVE_HOME/wallpapers。",
        "readOnly": false
      },
      {
        "name": "apply_wallpaper_skin",
        "description": "应用动态皮肤到 Reeve 桌面偏好配置（专属「动态画布」wallpaper 主题，支持按预设自动生成或传入本地视频/GIF/图片路径），并联动可见度、模糊度、液态玻璃材质、画布深浅基调与随机轮播。",
        "readOnly": false
      },
      {
        "name": "restore_default_skin",
        "description": "清除当前动态背景壁纸并仅还原应用前的桌面外观/壁纸字段，不覆盖用户后续修改的字体、快捷键等其他偏好。",
        "readOnly": false
      }
    ],
    "slots": [
      {
        "slot": "main",
        "id": "studio",
        "title": "动态皮肤",
        "description": "Wallpaper Engine 动态壁纸生成与液态玻璃皮肤工作台"
      },
      {
        "slot": "sidebar.nav",
        "id": "studio",
        "title": "动态皮肤",
        "description": "打开 Wallpaper Engine 动态皮肤工作台"
      },
      {
        "slot": "right_panel",
        "id": "quick-skin",
        "title": "快捷换肤",
        "description": "一键切换动态皮肤预设与玻璃模糊参数"
      },
      {
        "slot": "conversation.header.utilities",
        "id": "skin-status",
        "title": "动态皮肤",
        "description": "查看当前动态皮肤状态并快速切换"
      }
    ],
    "skills": [
      {
        "name": "wallpaper-engine-skin",
        "description": "指导智能体为用户定制、生成、扫描或切换 Reeve 的 Wallpaper Engine 动态皮肤。"
      }
    ],
    "themes": [],
    "nameEn": "Wallpaper Engine Dynamic Skins",
    "descriptionEn": "Dynamic wallpaper and liquid-glass skin engine for Reeve desktop, featuring five procedural looping presets, local Steam Wallpaper Engine Workshop scanning and subscription, and non-destructive reset.",
    "runtimeRequirementsEn": [
      "Zero external dependencies — runs locally offline out of the box."
    ],
    "author": "Reeve Official",
    "addedAt": "2026-11-28T22:14:06+08:00",
    "detail": "## 核心能力\n\n- **零依赖程序化循环壁纸**：内置纯 JS GIF89a 编码器与自适应渐变色表，提供极光流动、赛博霓虹、深空星云、矩阵光雨与落日余晖 5 套循环动效预设，支持自定义三色配色与分辨率。\n- **Steam 创意工坊无缝联动**：自动探测本机与副盘 Steam 库（App ID `431960`）中的视频、动图与图片壁纸，亦支持粘贴工坊链接或 ID 唤起 Steam 订阅并自动持久化应用。\n- **液态玻璃材质精细调节**：与 Reeve 桌面端互斥「动态画布」主题协议严格对齐，联动可见度、模糊度、液态玻璃通透度、深浅基调与随机轮播，支持在全幅工作台与右侧快捷面板即时换肤。\n- **无损一键还原**：`restore_default_skin` 仅恢复换肤前的外观与壁纸字段，绝不覆盖用户后续修改的字体、快捷键等其他偏好设置。",
    "detailEn": "## Key Capabilities\n\n- **Zero-Dependency Procedural Loops**: Built-in pure-JS GIF89a encoder with adaptive gradient palettes ships five looping presets (Aurora, Cyberpunk, Nebula, Matrix, Sunset) with customizable color palettes and resolution.\n- **Steam Workshop Integration**: Scans primary and secondary Steam libraries (App ID `431960`) for playable videos, GIFs, and images, and supports subscribing to Workshop URLs or IDs with automatic persistence.\n- **Liquid Glass Material Controls**: Syncs directly with Reeve's native dynamic wallpaper theme protocol to tune opacity, blur, glass strength, light/dark canvas tone, and fixed or random rotation across full-studio and quick panels.\n- **Non-Destructive Reset**: `restore_default_skin` reverts only wallpaper and appearance fields while preserving fonts, shortcuts, and all other desktop preferences.",
    "locales": [
      "en",
      "zh"
    ],
    "previews": [
      "/assets/plugin-previews/wallpaper-engine-panel.svg"
    ]
  },
  {
    "id": "railway",
    "name": "Railway 云托管",
    "version": "1.0.0",
    "reeveVersion": ">=0.1.020",
    "contractVersion": 1,
    "kind": "worker",
    "category": "云服务与部署",
    "tags": [
      "railway",
      "deploy",
      "paas",
      "graphql",
      "logs",
      "devops"
    ],
    "description": "接入 Railway GraphQL API 与本地 railway.json / railway.toml 配置，提供项目与服务查询、部署列表监控、构建与运行日志排查（自动脱敏）、环境变量键名核查以及受控重部署能力。",
    "permissions": [
      "network:railway",
      "fs:project-read"
    ],
    "permissionRisk": "medium",
    "sha256": "45491f610527c9d65d5a3292564fe51dc95312ada4f2e0e77087f09ade5068ae",
    "runtimeRequirements": [
      "需配置环境变量 RAILWAY_TOKEN 或 RAILWAY_API_TOKEN"
    ],
    "featured": false,
    "icon": "/assets/plugin-icons/railway.svg",
    "mono": true,
    "tools": [
      {
        "name": "list_projects",
        "description": "列出当前 Railway 账号或工作区下的项目及其 Environments 与 Services 摘要。",
        "readOnly": true
      },
      {
        "name": "list_services",
        "description": "查询指定 Railway 项目的 Services 列表与最新部署概览。",
        "readOnly": true
      },
      {
        "name": "list_deployments",
        "description": "查询 Railway 项目、服务或环境下的最近部署记录与状态。",
        "readOnly": true
      },
      {
        "name": "get_deployment_logs",
        "description": "拉取指定 Railway 部署的构建日志（build）或运行日志（deploy），自动对敏感凭据脱敏。",
        "readOnly": true
      },
      {
        "name": "list_variables",
        "description": "只读列出 Railway 项目/环境/服务的环境变量键名列表（严格脱敏，绝不返回明文值）。",
        "readOnly": true
      },
      {
        "name": "trigger_redeploy",
        "description": "受控触发指定部署的重部署（deploymentRedeploy）或指定服务的最新部署。",
        "readOnly": false
      }
    ],
    "slots": [
      {
        "slot": "right_panel",
        "id": "panel",
        "title": "Railway 部署",
        "description": "识别本地 Railway 配置并同步云端项目、服务与最近部署状态"
      }
    ],
    "skills": [
      {
        "name": "railway-deploy-workflow",
        "description": "指导智能体安全排查 Railway 项目部署状态、构建/运行日志、环境变量键名与执行受控重部署。"
      }
    ],
    "themes": [],
    "nameEn": "Railway Cloud Hosting",
    "descriptionEn": "Connects to Railway GraphQL API and local railway.json/toml for project/service listing, deployment monitoring, redacted build & runtime logs, env key checks, and redeploy.",
    "runtimeRequirementsEn": [
      "Requires environment variable(s): RAILWAY_TOKEN, RAILWAY_API_TOKEN (or project config)."
    ],
    "author": "Reeve Official",
    "addedAt": "2026-11-30T20:03:58+08:00",
    "auth": {
      "summary": "通过 Railway CLI 浏览器一键授权，或加密保存 Railway API Token",
      "docsUrl": "https://docs.railway.com/guides/public-api",
      "defaultMethod": "railway",
      "methods": [
        {
          "type": "cli_session",
          "id": "railway",
          "label": "Railway CLI 浏览器授权",
          "provider": "railway",
          "fieldsCount": 1,
          "envNames": [
            "RAILWAY_PROJECT_ID"
          ]
        },
        {
          "type": "token",
          "id": "api-token",
          "label": "API Token 连接",
          "fieldsCount": 2,
          "envNames": [
            "RAILWAY_TOKEN",
            "RAILWAY_PROJECT_ID"
          ]
        }
      ]
    }
  },
  {
    "id": "fly-io",
    "name": "Fly.io 边缘机器",
    "version": "1.0.0",
    "reeveVersion": ">=0.1.020",
    "contractVersion": 1,
    "kind": "worker",
    "category": "云服务与部署",
    "tags": [
      "fly-io",
      "machines",
      "edge",
      "containers",
      "deploy",
      "devops"
    ],
    "description": "接入 Fly.io Machines API 与本地 fly.toml 配置，提供应用查询、Machines 状态与多区域分布巡检、单机健康检查与事件诊断、脱敏 Secrets 键名核查以及受控启停重启能力。",
    "permissions": [
      "network:fly-io",
      "fs:project-read"
    ],
    "permissionRisk": "medium",
    "sha256": "f3e03710d26a2fe88db8248c03cf11168538f06f358e066697b84b89e688a75d",
    "runtimeRequirements": [
      "需配置环境变量 FLY_API_TOKEN（可选配置 FLY_ORG）"
    ],
    "featured": false,
    "icon": "/assets/plugin-icons/fly-io.svg",
    "mono": false,
    "tools": [
      {
        "name": "inspect_local_config",
        "description": "读取项目根目录本地 fly.toml 配置（app、primary_region、http_service.internal_port 等）与环境令牌就绪状态。",
        "readOnly": true
      },
      {
        "name": "list_apps",
        "description": "列出指定 Fly.io 组织（orgSlug 或环境变量 FLY_ORG）下的应用列表。",
        "readOnly": true
      },
      {
        "name": "list_machines",
        "description": "列出指定 Fly App 的 Machines 运行状态、Regions、镜像与配置摘要（省略 appName 时从本地 fly.toml 推导）。",
        "readOnly": true
      },
      {
        "name": "get_machine",
        "description": "查看指定 Fly Machine 的详细配置（环境变量已脱敏）、健康检查与最近生命周期事件。",
        "readOnly": true
      },
      {
        "name": "list_secrets",
        "description": "只读列出指定 Fly App 的 Secrets 键名、类型与摘要哈希（严格脱敏，绝不暴露明文值）。",
        "readOnly": true
      },
      {
        "name": "control_machine",
        "description": "受控执行单台 Fly Machine 的启动、停止或重启操作（start / stop / restart）。",
        "readOnly": false
      }
    ],
    "slots": [
      {
        "slot": "right_panel",
        "id": "panel",
        "title": "Fly.io 机器",
        "description": "识别本地 fly.toml 配置并同步 Fly.io 应用与 Machines 运行状态"
      }
    ],
    "skills": [
      {
        "name": "fly-io-machines-workflow",
        "description": "指导智能体识别本地 fly.toml、巡检 Fly.io Machines 健康状态与事件、核对脱敏 Secrets 并受控启停机器。"
      }
    ],
    "themes": [],
    "nameEn": "Fly.io Edge Machines",
    "descriptionEn": "Connects to Fly.io Machines API and local fly.toml for app lookups, multi-region Machine inspection, health checks, redacted secret key audits, and controlled start/stop/restart.",
    "runtimeRequirementsEn": [
      "Requires environment variable(s): FLY_API_TOKEN, FLY_ORG (or project config)."
    ],
    "author": "Reeve Official",
    "addedAt": "2026-11-30T20:03:58+08:00",
    "auth": {
      "summary": "通过 Flyctl 浏览器一键授权，或加密保存 Fly.io API Token",
      "docsUrl": "https://fly.io/docs/machines/api/",
      "defaultMethod": "flyctl",
      "methods": [
        {
          "type": "cli_session",
          "id": "flyctl",
          "label": "Flyctl 浏览器授权",
          "provider": "flyctl",
          "fieldsCount": 1,
          "envNames": [
            "FLY_ORG"
          ]
        },
        {
          "type": "token",
          "id": "api-token",
          "label": "API Token 连接",
          "fieldsCount": 2,
          "envNames": [
            "FLY_API_TOKEN",
            "FLY_ORG"
          ]
        }
      ]
    }
  },
  {
    "id": "netlify",
    "name": "Netlify 部署连接",
    "version": "1.0.0",
    "reeveVersion": ">=0.1.020",
    "contractVersion": 1,
    "kind": "worker",
    "category": "云服务与部署",
    "tags": [
      "netlify",
      "deploy",
      "jamstack",
      "functions",
      "devops"
    ],
    "description": "接入 Netlify REST API 与本地 netlify.toml / .netlify/state.json 配置，提供站点查询、部署状态监控、构建日志脱敏排查、环境变量元数据检查（严禁明文）以及受控触发构建与版本回滚能力。",
    "permissions": [
      "network:netlify",
      "fs:project-read"
    ],
    "permissionRisk": "medium",
    "sha256": "af02afb625f64c09f80f7429edfa6e223c2ac1529a9602d10c79040989a13c1d",
    "runtimeRequirements": [
      "需配置环境变量 NETLIFY_AUTH_TOKEN（或 NETLIFY_TOKEN）"
    ],
    "featured": false,
    "icon": "/assets/plugin-icons/netlify.svg",
    "mono": false,
    "tools": [
      {
        "name": "list_sites",
        "description": "列出当前 Netlify 账号或团队下的站点列表，包含线上域名、自定义域名与生产分支。",
        "readOnly": true
      },
      {
        "name": "list_deploys",
        "description": "列出指定 Netlify 站点的最近部署记录与状态（省略 siteId 时自动回退本地 .netlify/state.json 或 NETLIFY_SITE_ID）。",
        "readOnly": true
      },
      {
        "name": "get_deploy_log",
        "description": "获取指定 Deploy 详情及错误/构建日志摘要（支持 /deploys/{id} 与 /deploys/{id}/log，自动脱敏凭据并限长）。",
        "readOnly": true
      },
      {
        "name": "list_env_vars",
        "description": "只读列出 Netlify 账号或站点的环境变量键名、Scope 与 Context（严禁暴露明文值，强制标记 redacted: true）。",
        "readOnly": true
      },
      {
        "name": "trigger_build",
        "description": "受控触发指定 Netlify 站点的新一次构建（POST /sites/{site_id}/builds，支持选择清理构建缓存）。",
        "readOnly": false
      },
      {
        "name": "restore_deploy",
        "description": "受控将历史 Deploy 恢复并发布为指定站点的当前线上版本（POST /sites/{site_id}/deploys/{deploy_id}/restore）。",
        "readOnly": false
      }
    ],
    "slots": [
      {
        "slot": "right_panel",
        "id": "panel",
        "title": "Netlify 部署",
        "description": "识别本地 netlify.toml 与 .netlify/state.json 并同步站点部署概览"
      }
    ],
    "skills": [
      {
        "name": "netlify-deploy-workflow",
        "description": "指导智能体安全排查 Netlify 构建失败、核对脱敏环境变量并执行受控构建或回滚。"
      }
    ],
    "themes": [],
    "nameEn": "Netlify Deployments",
    "descriptionEn": "Connects to Netlify REST API and local netlify.toml/.netlify/state.json for site & deploy monitoring, redacted build logs, env metadata checks, and controlled builds or rollbacks.",
    "runtimeRequirementsEn": [
      "Requires environment variable(s): NETLIFY_AUTH_TOKEN, NETLIFY_TOKEN (or project config)."
    ],
    "author": "Reeve Official",
    "addedAt": "2026-11-30T20:03:58+08:00",
    "auth": {
      "summary": "加密托管 Netlify Personal Access Token，配合本地 netlify.toml 管理站点与部署",
      "docsUrl": "https://docs.netlify.com/api/get-started/",
      "defaultMethod": "api-token",
      "methods": [
        {
          "type": "token",
          "id": "api-token",
          "label": "Personal Access Token 连接",
          "fieldsCount": 2,
          "envNames": [
            "NETLIFY_AUTH_TOKEN",
            "NETLIFY_SITE_ID"
          ]
        }
      ]
    }
  },
  {
    "id": "render",
    "name": "Render 云服务连接",
    "version": "1.0.0",
    "reeveVersion": ">=0.1.020",
    "contractVersion": 1,
    "kind": "worker",
    "category": "云服务与部署",
    "tags": [
      "render",
      "paas",
      "deploy",
      "blueprint",
      "devops"
    ],
    "description": "接入 Render REST API v1 与本地 render.yaml 蓝图配置，提供蓝图解析、云服务检索、部署历史监控、环境变量键名脱敏巡检以及受控触发重新部署能力。",
    "permissions": [
      "network:render",
      "fs:project-read"
    ],
    "permissionRisk": "medium",
    "sha256": "be69179e1fe2068ae7a9f3b5efbee478b54626e01eac08d478b43575f57d4165",
    "runtimeRequirements": [
      "需配置环境变量 RENDER_API_KEY（或 RENDER_TOKEN）"
    ],
    "featured": false,
    "icon": "/assets/plugin-icons/render.svg",
    "mono": true,
    "tools": [
      {
        "name": "inspect_blueprint",
        "description": "解析项目根目录 render.yaml 服务蓝图（提取 name/type/env/runtime/region/branch）并检查 Render 令牌就绪态。",
        "readOnly": true
      },
      {
        "name": "list_services",
        "description": "列出 Render 账号下的云服务列表（GET /services），支持按服务类型、名称与条数过滤。",
        "readOnly": true
      },
      {
        "name": "list_deploys",
        "description": "列出指定 Render 服务的部署历史、状态与 Git 提交摘要（GET /services/{serviceId}/deploys）。",
        "readOnly": true
      },
      {
        "name": "list_env_vars",
        "description": "只读列出指定 Render 服务的环境变量键名列表（GET /services/{serviceId}/env-vars，严禁返回明文值，强制标记 redacted: true）。",
        "readOnly": true
      },
      {
        "name": "trigger_deploy",
        "description": "受控触发指定 Render 服务的重新部署（POST /services/{serviceId}/deploys，可选 clearCache）。",
        "readOnly": false
      }
    ],
    "slots": [
      {
        "slot": "right_panel",
        "id": "panel",
        "title": "Render 服务",
        "description": "解析本地 render.yaml 蓝图并同步 Render 服务与部署概览"
      }
    ],
    "skills": [
      {
        "name": "render-deploy-workflow",
        "description": "指导智能体核对本地 render.yaml 蓝图、巡检 Render 服务与部署历史并执行受控重部署。"
      }
    ],
    "themes": [],
    "nameEn": "Render Cloud Services",
    "descriptionEn": "Connects to Render REST API v1 and local render.yaml blueprints for blueprint parsing, service discovery, deploy history, redacted env keys, and controlled redeploy.",
    "runtimeRequirementsEn": [
      "Requires environment variable(s): RENDER_API_KEY, RENDER_TOKEN (or project config)."
    ],
    "author": "Reeve Official",
    "addedAt": "2026-11-30T20:03:58+08:00",
    "auth": {
      "summary": "加密托管 Render API Key，配合本地 render.yaml 蓝图管理服务与部署",
      "docsUrl": "https://docs.render.com/api",
      "defaultMethod": "api-token",
      "methods": [
        {
          "type": "token",
          "id": "api-token",
          "label": "API Key 连接",
          "fieldsCount": 1,
          "envNames": [
            "RENDER_API_KEY"
          ]
        }
      ]
    }
  },
  {
    "id": "clerk",
    "name": "Clerk 身份认证连接",
    "version": "1.0.0",
    "reeveVersion": ">=0.1.020",
    "contractVersion": 1,
    "kind": "worker",
    "category": "研发协同",
    "tags": [
      "clerk",
      "auth",
      "users",
      "organizations",
      "sessions",
      "iam"
    ],
    "description": "接入 Clerk Backend API v1，提供用户检索与详情、组织与成员列表、Session 会话状态排查，以及受控吊销 Session 与发起组织邀请能力。",
    "permissions": [
      "network:clerk"
    ],
    "permissionRisk": "medium",
    "sha256": "aa1ba7691944d69491740652d2d2328c7f3d898367b5e911ea5fcba2f933f060",
    "runtimeRequirements": [
      "需配置环境变量 CLERK_SECRET_KEY"
    ],
    "featured": false,
    "icon": "/assets/plugin-icons/clerk.svg",
    "mono": false,
    "tools": [
      {
        "name": "list_users",
        "description": "检索或分页列出 Clerk 用户摘要（含主邮箱、禁用/锁定状态、MFA 与最近登录时间）。",
        "readOnly": true
      },
      {
        "name": "get_user",
        "description": "读取单个 Clerk 用户的完整资料、邮箱验证态、外部登录源与安全状态（自动剔除敏感密钥字段）。",
        "readOnly": true
      },
      {
        "name": "list_organizations",
        "description": "列出或搜索 Clerk 组织列表及成员规模统计。",
        "readOnly": true
      },
      {
        "name": "list_organization_members",
        "description": "列出指定 Clerk 组织的成员列表、角色标识与加入时间。",
        "readOnly": true
      },
      {
        "name": "list_sessions",
        "description": "排查 Clerk 会话列表（支持按 userId、clientId 与状态筛选，绝不返回会话明文 Token）。",
        "readOnly": true
      },
      {
        "name": "revoke_session",
        "description": "受控吊销指定的 Clerk 活跃 Session，强制对应终端退出登录。",
        "readOnly": false
      },
      {
        "name": "create_organization_invitation",
        "description": "受控向指定邮箱发送 Clerk 组织邀请并分配目标角色。",
        "readOnly": false
      }
    ],
    "slots": [
      {
        "slot": "right_panel",
        "id": "panel",
        "title": "Clerk 认证",
        "description": "检查 Clerk Secret Key 环境态、诊断用户与组织连通性并快捷排查 Session"
      }
    ],
    "skills": [
      {
        "name": "clerk-auth-ops",
        "description": "指导智能体使用 Clerk 插件排查用户登录异常、组织权限归属与受控吊销风险会话。"
      }
    ],
    "themes": [],
    "nameEn": "Clerk Authentication",
    "descriptionEn": "Connects to Clerk Backend API v1 for user search & profiles, organization & member lists, Session inspection, and controlled session revocation or org invitations.",
    "runtimeRequirementsEn": [
      "Requires environment variable(s): CLERK_SECRET_KEY (or project config)."
    ],
    "author": "Reeve Official",
    "addedAt": "2026-11-30T20:03:58+08:00",
    "auth": {
      "summary": "加密托管 Clerk Backend Secret Key，安全排查用户、组织与活跃会话",
      "docsUrl": "https://clerk.com/docs/reference/backend-api",
      "defaultMethod": "api-token",
      "methods": [
        {
          "type": "token",
          "id": "api-token",
          "label": "Secret Key 连接",
          "fieldsCount": 1,
          "envNames": [
            "CLERK_SECRET_KEY"
          ]
        }
      ]
    }
  },
  {
    "id": "auth0",
    "name": "Auth0 身份治理连接",
    "version": "1.0.0",
    "reeveVersion": ">=0.1.020",
    "contractVersion": 1,
    "kind": "worker",
    "category": "研发协同",
    "tags": [
      "auth0",
      "auth",
      "rbac",
      "iam",
      "audit",
      "oauth"
    ],
    "description": "接入 Auth0 Management API v2（支持直接令牌与 M2M Client Credentials 自动换取内存缓存），提供只读用户检索、角色与权限审计、应用 Clients 脱敏列表及 Tenant 认证日志异常登录排查。",
    "permissions": [
      "network:auth0"
    ],
    "permissionRisk": "medium",
    "sha256": "1c6c73143e5686d9dbcdf3e5d03149b527262126707a3820575193d30f164a97",
    "runtimeRequirements": [
      "需配置 AUTH0_DOMAIN 及 AUTH0_MGMT_TOKEN（或 AUTH0_CLIENT_ID + AUTH0_CLIENT_SECRET）"
    ],
    "featured": false,
    "icon": "/assets/plugin-icons/auth0.svg",
    "mono": false,
    "tools": [
      {
        "name": "search_users",
        "description": "按 Lucene 语法检索 Auth0 Tenant 用户列表（自动剥离第三方身份令牌与敏感凭据）。",
        "readOnly": true
      },
      {
        "name": "list_roles",
        "description": "列出 Auth0 Tenant 中的 RBAC 角色清单（支持按名称筛选）。",
        "readOnly": true
      },
      {
        "name": "get_role_permissions",
        "description": "查询指定 Auth0 角色绑定的全部 API 权限（Permissions）明细。",
        "readOnly": true
      },
      {
        "name": "list_clients",
        "description": "列出 Auth0 应用（Clients）元信息，严格剥离 client_secret 与签名私钥仅返回安全配置摘要。",
        "readOnly": true
      },
      {
        "name": "list_logs",
        "description": "排查 Auth0 Tenant 认证与审计日志，支持快捷过滤失败/异常登录事件（onlyErrors: true）。",
        "readOnly": true
      }
    ],
    "slots": [
      {
        "slot": "right_panel",
        "id": "panel",
        "title": "Auth0 认证",
        "description": "检查 Auth0 鉴权模式（直连 Token / M2M 自动换取）并一键诊断 Tenant 异常登录日志"
      }
    ],
    "skills": [
      {
        "name": "auth0-tenant-audit",
        "description": "指导智能体通过 Auth0 插件只读审计用户、RBAC 角色权限、应用回调白名单与异常登录日志。"
      }
    ],
    "themes": [],
    "nameEn": "Auth0 Identity Governance",
    "descriptionEn": "Connects to Auth0 Management API v2 (token or M2M Client Credentials) for read-only user search, role/permission audits, redacted client lists, and tenant login anomaly logs.",
    "runtimeRequirementsEn": [
      "Requires environment variable(s): AUTH0_DOMAIN, AUTH0_MGMT_TOKEN, AUTH0_CLIENT_ID, AUTH0_CLIENT_SECRET (or project config)."
    ],
    "author": "Reeve Official",
    "addedAt": "2026-11-30T20:03:58+08:00"
  },
  {
    "id": "resend",
    "name": "Resend 邮件与域名诊断",
    "version": "1.0.0",
    "reeveVersion": ">=0.1.020",
    "contractVersion": 1,
    "kind": "worker",
    "category": "消息通知",
    "tags": [
      "resend",
      "email",
      "dkim",
      "spf",
      "dmarc",
      "notifications"
    ],
    "description": "接入 Resend REST API，提供发信域名与 DKIM/SPF/DMARC 记录验证诊断、发信历史与退信/投递事件查询、API Keys 脱敏元信息，以及受控发送测试或通知邮件能力。",
    "permissions": [
      "network:resend"
    ],
    "permissionRisk": "medium",
    "sha256": "5d11ffb81e5bef2eaeaf389a90a1fc85a8d46dd5aa485bcd0cc2f84cee58477e",
    "runtimeRequirements": [
      "需配置环境变量 RESEND_API_KEY（可选 RESEND_FROM_EMAIL）"
    ],
    "featured": false,
    "icon": "/assets/plugin-icons/resend.svg",
    "mono": true,
    "tools": [
      {
        "name": "list_domains",
        "description": "列出 Resend 发信域名状态；传入 domainId 时进一步检查该域名的 DKIM/SPF/DMARC DNS 记录验证明细。",
        "readOnly": true
      },
      {
        "name": "list_emails",
        "description": "查询近期 Resend 发信历史列表与投递状态（delivered/bounced/complained 等）。",
        "readOnly": true
      },
      {
        "name": "get_email",
        "description": "读取单封 Resend 邮件的投递/退信事件详情（自动脱敏链接查询凭据并截断超长正文）。",
        "readOnly": true
      },
      {
        "name": "list_api_keys",
        "description": "列出 Resend 账户下的 API Keys 元信息（仅返回 ID、名称与创建时间，绝不回传密钥明文）。",
        "readOnly": true
      },
      {
        "name": "send_email",
        "description": "受控通过 Resend 发送测试邮件或告警通知（需至少提供 text 或 html 正文，单次最多 20 位收件人）。",
        "readOnly": false
      }
    ],
    "slots": [
      {
        "slot": "right_panel",
        "id": "panel",
        "title": "Resend 邮件",
        "description": "检查发信域名 DKIM/SPF 验证状态、排查退信事件并快速发送测试邮件"
      }
    ],
    "skills": [
      {
        "name": "resend-email-ops",
        "description": "指导智能体通过 Resend 插件诊断 DKIM/SPF 域名验证、排查退信事件并受控发送测试邮件。"
      }
    ],
    "themes": [],
    "nameEn": "Resend Email & DNS",
    "descriptionEn": "Connects to Resend REST API for sending domain DKIM/SPF/DMARC diagnostics, email delivery/bounce history, redacted API key metadata, and controlled test/notification emails.",
    "runtimeRequirementsEn": [
      "Requires environment variable(s): RESEND_API_KEY, RESEND_FROM_EMAIL (or project config)."
    ],
    "author": "Reeve Official",
    "addedAt": "2026-11-30T20:03:58+08:00",
    "auth": {
      "summary": "加密托管 Resend API Key，用于诊断域名 DNS 验证、邮件投递与测试发信",
      "docsUrl": "https://resend.com/docs/dashboard/api-keys/introduction",
      "defaultMethod": "api-token",
      "methods": [
        {
          "type": "token",
          "id": "api-token",
          "label": "Resend API Key 连接",
          "fieldsCount": 2,
          "envNames": [
            "RESEND_API_KEY",
            "RESEND_FROM_EMAIL"
          ]
        }
      ]
    }
  },
  {
    "id": "lemonsqueezy",
    "name": "Lemon Squeezy 支付与订阅",
    "version": "1.0.0",
    "reeveVersion": ">=0.1.020",
    "contractVersion": 1,
    "kind": "worker",
    "category": "业务与支付",
    "tags": [
      "lemonsqueezy",
      "billing",
      "payments",
      "subscriptions",
      "licenses",
      "webhooks"
    ],
    "description": "接入 Lemon Squeezy JSON:API v1，提供店铺、商品与价格变体、订单、订阅状态、脱敏 License Key 与 Webhook 端点只读排查能力。",
    "permissions": [
      "network:lemonsqueezy"
    ],
    "permissionRisk": "medium",
    "sha256": "5d1d092f2c5aa6528254cf2d782b92885cf3f1380e5480c5b6cc8a38f0c0443f",
    "runtimeRequirements": [
      "需配置环境变量 LEMONSQUEEZY_API_KEY"
    ],
    "featured": false,
    "icon": "/assets/plugin-icons/lemonsqueezy.svg",
    "mono": false,
    "tools": [
      {
        "name": "list_stores",
        "description": "列出 Lemon Squeezy 账号下的店铺（Stores）及货币、域名与模式信息。",
        "readOnly": true
      },
      {
        "name": "list_products",
        "description": "列出 Lemon Squeezy 商品（Products），支持按店铺过滤并关联展开价格变体（Variants）。",
        "readOnly": true
      },
      {
        "name": "list_orders",
        "description": "列出 Lemon Squeezy 订单（Orders），支持按店铺 ID 或客户邮箱检索金额、税费、退款与支付状态。",
        "readOnly": true
      },
      {
        "name": "list_subscriptions",
        "description": "列出 Lemon Squeezy 订阅（Subscriptions），支持按店铺、订单、状态（active/past_due/paused/cancelled 等）与客户邮箱排查续费异常。",
        "readOnly": true
      },
      {
        "name": "list_license_keys",
        "description": "列出 Lemon Squeezy License Keys 激活配额与有效期状态（自动脱敏密钥明文）。",
        "readOnly": true
      },
      {
        "name": "list_webhooks",
        "description": "列出 Lemon Squeezy Webhook 端点、订阅事件与最近推送时间（自动脱敏 URL 凭据与查询签名，绝不返回签名密钥）。",
        "readOnly": true
      }
    ],
    "slots": [
      {
        "slot": "right_panel",
        "id": "panel",
        "title": "Lemon Squeezy",
        "description": "检查 Lemon Squeezy API Key 状态、探测店铺与 Webhook 概览并快捷排查逾期订阅"
      }
    ],
    "skills": [
      {
        "name": "lemonsqueezy-billing-ops",
        "description": "Lemon Squeezy 支付、订阅、License Key 与 Webhook 排查工作流。"
      }
    ],
    "themes": [],
    "nameEn": "Lemon Squeezy Billing",
    "descriptionEn": "Connects to Lemon Squeezy JSON:API v1 for read-only inspection of stores, products/variants, orders, subscriptions, redacted license keys, and Webhook endpoints.",
    "runtimeRequirementsEn": [
      "Requires environment variable(s): LEMONSQUEEZY_API_KEY (or project config)."
    ],
    "author": "Reeve Official",
    "addedAt": "2026-11-30T20:03:58+08:00"
  },
  {
    "id": "paddle",
    "name": "Paddle Billing 支付与订阅",
    "version": "1.0.0",
    "reeveVersion": ">=0.1.020",
    "contractVersion": 1,
    "kind": "worker",
    "category": "业务与支付",
    "tags": [
      "paddle",
      "billing",
      "payments",
      "subscriptions",
      "transactions",
      "webhooks"
    ],
    "description": "接入 Paddle Billing API v2（支持 Sandbox 与 Live 环境自动切换），提供商品与价格、客户、订阅、交易账单及 Notification 投递日志只读排查能力。",
    "permissions": [
      "network:paddle"
    ],
    "permissionRisk": "medium",
    "sha256": "f62f5582e9c90af85c500544b9d10406d5850bb9bbf0a2c239eaa05e309c3bc8",
    "runtimeRequirements": [
      "需配置环境变量 PADDLE_API_KEY（可选 PADDLE_ENV=sandbox|live）"
    ],
    "featured": false,
    "icon": "/assets/plugin-icons/paddle.svg",
    "mono": false,
    "tools": [
      {
        "name": "list_products",
        "description": "列出 Paddle Billing 商品（Products），支持按状态过滤并可联查其关联价格（Prices）。",
        "readOnly": true
      },
      {
        "name": "list_prices",
        "description": "列出 Paddle Billing 价格条目（Prices），支持按商品 ID 或状态过滤金额、币种与计费周期。",
        "readOnly": true
      },
      {
        "name": "list_customers",
        "description": "检索 Paddle Billing 客户（Customers），支持按邮箱精确查询或关键词搜索。",
        "readOnly": true
      },
      {
        "name": "list_subscriptions",
        "description": "列出 Paddle Billing 订阅（Subscriptions），支持按客户 ID 或状态（active/past_due/paused/trialing/canceled）排查续费与试用状态。",
        "readOnly": true
      },
      {
        "name": "list_transactions",
        "description": "列出 Paddle Billing 交易账单（Transactions），支持按客户 ID、订阅 ID 与状态排查支付与开票记录。",
        "readOnly": true
      },
      {
        "name": "list_notifications",
        "description": "列出 Paddle Billing Webhook Notification 投递日志，支持按投递状态（failed/needs_retry/delivered/not_attempted）与订阅配置 ID 排查回调故障。",
        "readOnly": true
      }
    ],
    "slots": [
      {
        "slot": "right_panel",
        "id": "panel",
        "title": "Paddle Billing",
        "description": "查看 Sandbox/Live 运行环境、探测活跃商品与失败 Webhook 通知并快捷排查账单"
      }
    ],
    "skills": [
      {
        "name": "paddle-billing-ops",
        "description": "Paddle Billing v2 商品定价、客户订阅、交易与 Webhook 投递排查工作流。"
      }
    ],
    "themes": [],
    "nameEn": "Paddle Billing",
    "descriptionEn": "Connects to Paddle Billing API v2 (auto Sandbox/Live switching) for read-only inspection of products, prices, customers, subscriptions, transactions, and webhook notifications.",
    "runtimeRequirementsEn": [
      "Requires environment variable(s): PADDLE_API_KEY, PADDLE_ENV (or project config)."
    ],
    "author": "Reeve Official",
    "addedAt": "2026-11-30T20:03:58+08:00"
  },
  {
    "id": "mongodb",
    "name": "MongoDB 连接",
    "version": "1.0.0",
    "reeveVersion": ">=0.1.020",
    "contractVersion": 1,
    "kind": "worker",
    "category": "数据存储",
    "tags": [
      "mongodb",
      "nosql",
      "atlas",
      "mongosh",
      "document-db"
    ],
    "description": "支持 MongoDB Atlas Admin/Data API 与本地 mongosh CLI（execFile 安全调用，无 CLI 自动降级），提供集群/库/集合自省、受控只读 find 与 aggregate 管道查询（严禁 $out/$merge/$where/$function）及索引与慢查询诊断。",
    "permissions": [
      "network:mongodb",
      "process:mongosh"
    ],
    "permissionRisk": "high",
    "sha256": "e55dfe071a859ab72224ba55d007c558d8a4ee09a177fb909b549e62afff02c8",
    "runtimeRequirements": [
      "配置 MONGODB_URI（本地需 mongosh CLI），或配置 Atlas Data API / Atlas Admin API 凭据"
    ],
    "featured": false,
    "icon": "/assets/plugin-icons/mongodb.svg",
    "mono": false,
    "tools": [
      {
        "name": "cluster_status",
        "description": "检测 MongoDB 连接配置（Atlas Admin API / Atlas Data API / 本地 mongosh）并返回集群拓扑、版本与健康摘要。",
        "readOnly": true
      },
      {
        "name": "list_databases",
        "description": "列出 MongoDB 实例下的数据库名称、存储体积与空库状态（通过本地 mongosh 执行只读 listDatabases）。",
        "readOnly": true
      },
      {
        "name": "list_collections",
        "description": "列出指定数据库中的集合名称、类型与只读元数据。",
        "readOnly": true
      },
      {
        "name": "find_documents",
        "description": "在指定集合执行只读 find 查询（支持 Atlas Data API 或 mongosh，自动拦截 $where/$function 并对敏感字段递归脱敏）。",
        "readOnly": true
      },
      {
        "name": "aggregate_readonly",
        "description": "执行受控只读聚合管道（深度递归拦截 $out / $merge / $where / $function / $accumulator 等写或脚本阶段，强制 $limit 并脱敏返回结果）。",
        "readOnly": true
      },
      {
        "name": "inspect_indexes_and_slow_queries",
        "description": "诊断指定集合的索引定义、索引命中统计，以及 system.profile 或 Atlas Admin API 慢查询摘要。",
        "readOnly": true
      }
    ],
    "slots": [
      {
        "slot": "right_panel",
        "id": "panel",
        "title": "MongoDB",
        "description": "查看 MongoDB 连接模式与集群健康，快捷自省集合、索引与慢查询"
      }
    ],
    "skills": [
      {
        "name": "mongodb-inspect-workflow",
        "description": "指导智能体安全自省 MongoDB 集群/集合、执行受控只读查询与排查索引慢查询。"
      }
    ],
    "themes": [],
    "nameEn": "MongoDB Connector",
    "descriptionEn": "Supports MongoDB Atlas Admin/Data API and local mongosh CLI (safe execFile) for cluster/db/collection introspection, strict read-only find/aggregate queries, and index/slow-query diagnostics.",
    "runtimeRequirementsEn": [
      "Requires environment variable(s): MONGODB_URI (or project config)."
    ],
    "author": "Reeve Official",
    "addedAt": "2026-11-30T20:03:58+08:00"
  },
  {
    "id": "elasticsearch",
    "name": "Elasticsearch / OpenSearch 连接",
    "version": "1.0.0",
    "reeveVersion": ">=0.1.020",
    "contractVersion": 1,
    "kind": "worker",
    "category": "数据存储",
    "tags": [
      "elasticsearch",
      "opensearch",
      "search",
      "logs",
      "dsl"
    ],
    "description": "兼容 Elasticsearch 与 OpenSearch REST API 的只读检索与运维诊断插件：支持集群健康检查、索引与分片状态巡检、Mapping 字段自省、受控只读 _search DSL 查询（禁用脚本与自动脱敏）及文档计数。",
    "permissions": [
      "network:elasticsearch"
    ],
    "permissionRisk": "medium",
    "sha256": "2216b11c6574e4a011ee0e997d6d73e54fdc95cac7ab3995aff7918adf4031b0",
    "runtimeRequirements": [
      "需配置 ELASTICSEARCH_URL（或 OPENSEARCH_URL）及对应 ApiKey / Bearer / Basic 凭据"
    ],
    "featured": false,
    "icon": "/assets/plugin-icons/elasticsearch.svg",
    "mono": false,
    "tools": [
      {
        "name": "cluster_health",
        "description": "检查 Elasticsearch / OpenSearch 集群健康状态（green / yellow / red）、版本、节点数及活跃与未分配分片指标。",
        "readOnly": true
      },
      {
        "name": "list_indices",
        "description": "列出索引的健康度、开关状态、主副分片数、文档总数与存储字节数（调用 /_cat/indices）。",
        "readOnly": true
      },
      {
        "name": "list_shards",
        "description": "诊断集群分片分配状态、主副角色、所在节点与未分配原因（调用 /_cat/shards）。",
        "readOnly": true
      },
      {
        "name": "get_mapping",
        "description": "自省指定索引的 Mapping 字段定义与基础分片/副本设置。",
        "readOnly": true
      },
      {
        "name": "search_readonly",
        "description": "在指定索引上执行受控只读 _search DSL 查询（禁用 script / script_fields，支持 query/aggs/sort/_source，敏感字段自动脱敏）。",
        "readOnly": true
      },
      {
        "name": "count_documents",
        "description": "统计指定索引满足可选 Query DSL 条件的文档总数（调用 /_count）。",
        "readOnly": true
      }
    ],
    "slots": [
      {
        "slot": "right_panel",
        "id": "panel",
        "title": "Elasticsearch / OpenSearch",
        "description": "查看集群健康、分片状态、Mapping 自省与只读 DSL 检索"
      }
    ],
    "skills": [
      {
        "name": "elasticsearch-inspect-workflow",
        "description": "指导智能体安全巡检 Elasticsearch / OpenSearch 集群健康、未分配分片、Mapping 结构与只读 DSL 检索。"
      }
    ],
    "themes": [],
    "nameEn": "Elasticsearch / OpenSearch",
    "descriptionEn": "Read-only diagnostics for Elasticsearch & OpenSearch REST APIs: cluster health, index & shard inspection, mapping introspection, script-free redacted _search DSL, and document counts.",
    "runtimeRequirementsEn": [
      "Requires environment variable(s): ELASTICSEARCH_URL, OPENSEARCH_URL (or project config)."
    ],
    "author": "Reeve Official",
    "addedAt": "2026-11-30T20:03:58+08:00"
  },
  {
    "id": "meilisearch",
    "name": "Meilisearch 连接",
    "version": "1.0.0",
    "reeveVersion": ">=0.1.020",
    "contractVersion": 1,
    "kind": "worker",
    "category": "数据存储",
    "tags": [
      "meilisearch",
      "search",
      "fulltext",
      "tasks",
      "index"
    ],
    "description": "接入 Meilisearch REST API 的零依赖只读检索引擎插件：提供服务健康/版本/全局统计、索引列表与 Settings 自省、受控只读全文检索以及异步 Tasks 队列与错误排查能力。",
    "permissions": [
      "network:meilisearch"
    ],
    "permissionRisk": "medium",
    "sha256": "576220bce12028bed08c8ddce611435a16455d7de3df18cf6c9c4d27ce5e2653",
    "runtimeRequirements": [
      "需配置 MEILISEARCH_URL（或 MEILI_HOST），生产环境建议配置 MEILISEARCH_API_KEY"
    ],
    "featured": false,
    "icon": "/assets/plugin-icons/meilisearch.svg",
    "mono": false,
    "tools": [
      {
        "name": "health_and_stats",
        "description": "获取 Meilisearch 服务健康状态（/health）、引擎版本（/version）与全局数据库体积及各索引文档统计（/stats）。",
        "readOnly": true
      },
      {
        "name": "list_indexes",
        "description": "分页列出 Meilisearch 中的索引 UID、主键字段与创建/更新时间。",
        "readOnly": true
      },
      {
        "name": "get_index_settings",
        "description": "自省指定索引的 Settings（可检索/过滤/排序字段、排名规则、停用词、同义词）与字段分布统计。",
        "readOnly": true
      },
      {
        "name": "search_documents",
        "description": "在指定索引执行只读全文/过滤/分面搜索，命中结果自动对敏感字段脱敏。",
        "readOnly": true
      },
      {
        "name": "list_tasks",
        "description": "查询 Meilisearch 异步任务队列（支持按状态、类型与索引过滤），用于排查索引构建堆积或失败原因。",
        "readOnly": true
      },
      {
        "name": "get_task",
        "description": "按任务 UID 查询单条 Meilisearch 异步任务的完整耗时、参数摘要与错误详情。",
        "readOnly": true
      }
    ],
    "slots": [
      {
        "slot": "right_panel",
        "id": "panel",
        "title": "Meilisearch",
        "description": "查看 Meilisearch 健康与版本统计、索引配置及异步任务队列状态"
      }
    ],
    "skills": [
      {
        "name": "meilisearch-inspect-workflow",
        "description": "指导智能体排查 Meilisearch 健康度、索引 Settings 配置、搜索相关性与失败的异步 Tasks。"
      }
    ],
    "themes": [],
    "nameEn": "Meilisearch Engine",
    "descriptionEn": "Zero-dependency read-only Meilisearch REST plugin for health/version/stats, index & settings introspection, safe full-text search, and async Tasks queue troubleshooting.",
    "runtimeRequirementsEn": [
      "Requires environment variable(s): MEILISEARCH_URL, MEILI_HOST, MEILISEARCH_API_KEY (or project config)."
    ],
    "author": "Reeve Official",
    "addedAt": "2026-11-30T20:03:58+08:00"
  },
  {
    "id": "clickhouse",
    "name": "ClickHouse 连接",
    "version": "1.0.0",
    "reeveVersion": ">=0.1.020",
    "contractVersion": 1,
    "kind": "worker",
    "category": "数据存储",
    "tags": [
      "clickhouse",
      "olap",
      "analytics",
      "sql",
      "mergetree"
    ],
    "description": "零依赖原生 ClickHouse HTTP 接口只读分析与诊断插件：支持库表与分区/Parts 自省、白名单门禁+服务端 readonly=1 双重防护的只读 SELECT 查询，以及 system.query_log 慢查询与 system.merges 合并积压诊断。",
    "permissions": [
      "network:clickhouse"
    ],
    "permissionRisk": "medium",
    "sha256": "5e9e99fe0c3345fb5382a6b8085bc3aad92415b5b5d230ae156a4b58b3485862",
    "runtimeRequirements": [
      "需配置 CLICKHOUSE_URL（或 CLICKHOUSE_HOST），可选 CLICKHOUSE_USER / CLICKHOUSE_PASSWORD"
    ],
    "featured": false,
    "icon": "/assets/plugin-icons/clickhouse.svg",
    "mono": false,
    "tools": [
      {
        "name": "server_status",
        "description": "探测 ClickHouse HTTP 连通性（/ping），并返回版本、运行时长、当前库与活跃查询摘要。",
        "readOnly": true
      },
      {
        "name": "list_databases_and_tables",
        "description": "自省 ClickHouse 数据库列表及指定数据库下的表引擎、行数、磁盘体积、分区键与排序键（基于 system.databases 与 system.tables）。",
        "readOnly": true
      },
      {
        "name": "inspect_table_partitions",
        "description": "自省指定 ClickHouse 表的列定义（system.columns）及活跃分区/Parts 体积、行数与压缩比分布（system.parts）。",
        "readOnly": true
      },
      {
        "name": "query_readonly",
        "description": "执行严格白名单校验的只读 ClickHouse SQL（仅允许单条 SELECT / WITH / EXPLAIN / SHOW / DESCRIBE / EXISTS，禁止 DDL/DML/SETTINGS/INTO OUTFILE 及外部表函数，服务端叠加 readonly=1 并对敏感列脱敏）。",
        "readOnly": true
      },
      {
        "name": "diagnose_slow_queries",
        "description": "基于 system.query_log 排查最近慢查询与异常报错查询，展示耗时、读取行数、内存峰值及脱敏后的 SQL 摘要。",
        "readOnly": true
      },
      {
        "name": "inspect_merges",
        "description": "基于 system.merges 与 system.mutations 诊断后台 Merge 合并进度、内存消耗与未完成 Mutation 积压风险。",
        "readOnly": true
      }
    ],
    "slots": [
      {
        "slot": "right_panel",
        "id": "panel",
        "title": "ClickHouse",
        "description": "原生 HTTP 只读自省 ClickHouse 库表、分区、慢查询与 Merge 状态"
      }
    ],
    "skills": [
      {
        "name": "clickhouse-inspect-workflow",
        "description": "指导智能体安全排查 ClickHouse 表结构、分区/Parts 碎片、慢查询与后台 Merge 积压。"
      }
    ],
    "themes": [],
    "nameEn": "ClickHouse Analytics",
    "descriptionEn": "Zero-dependency native ClickHouse HTTP read-only analyzer: database/table/parts introspection, allowlist + server readonly=1 SELECT queries, and system.query_log / merges diagnostics.",
    "runtimeRequirementsEn": [
      "Requires environment variable(s): CLICKHOUSE_URL, CLICKHOUSE_HOST, CLICKHOUSE_USER, CLICKHOUSE_PASSWORD (or project config)."
    ],
    "author": "Reeve Official",
    "addedAt": "2026-11-30T20:03:58+08:00"
  },
  {
    "id": "neon",
    "name": "Neon Postgres 连接",
    "version": "1.0.0",
    "reeveVersion": ">=0.1.020",
    "contractVersion": 1,
    "kind": "worker",
    "category": "数据存储",
    "tags": [
      "neon",
      "postgres",
      "serverless",
      "branching",
      "database"
    ],
    "description": "接入 Neon Serverless Postgres REST API v2：提供 Projects、Branches 分支拓扑、Endpoints 计算节点与 Databases 只读自省，以及受控创建与重置开发分支（硬拦截主分支/受保护分支误重置，凭据全脱敏）。",
    "permissions": [
      "network:neon"
    ],
    "permissionRisk": "medium",
    "sha256": "9d97a66ccc1d12c6b61149829735b3e227b2d872d9925d0d400eb5daaeb65d51",
    "runtimeRequirements": [
      "需配置 NEON_API_KEY（可选 NEON_PROJECT_ID / NEON_ORG_ID）"
    ],
    "featured": false,
    "icon": "/assets/plugin-icons/neon.svg",
    "mono": false,
    "tools": [
      {
        "name": "list_projects",
        "description": "列出当前 Neon 账号或组织下的 Serverless Postgres 项目、区域、PG 版本与默认项目状态。",
        "readOnly": true
      },
      {
        "name": "list_branches",
        "description": "列出指定 Neon 项目的全部分支并生成父子分支拓扑树（标注主分支、受保护分支、状态与逻辑体积）。",
        "readOnly": true
      },
      {
        "name": "list_endpoints",
        "description": "列出指定 Neon 项目的计算节点（Endpoints）状态、自动扩缩容 CU 范围、自动挂起时长与连接主机名。",
        "readOnly": true
      },
      {
        "name": "list_databases",
        "description": "列出指定分支下的数据库与角色名称概览（严禁返回数据库密码明文）。",
        "readOnly": true
      },
      {
        "name": "create_dev_branch",
        "description": "受控创建 Neon 开发或预览分支（可选附带低规格只读/读写计算节点，对返回中的连接凭据自动脱敏）。",
        "readOnly": false
      },
      {
        "name": "reset_dev_branch",
        "description": "受控重置非受保护开发分支到父分支最新状态（前置强校验：严禁重置 primary / default / protected 分支；支持重置前备份旧分支）。",
        "readOnly": false
      }
    ],
    "slots": [
      {
        "slot": "right_panel",
        "id": "panel",
        "title": "Neon Postgres",
        "description": "查看 Neon 项目、分支拓扑、计算节点及开发分支快捷管理"
      }
    ],
    "skills": [
      {
        "name": "neon-branch-workflow",
        "description": "指导智能体安全排查 Neon 项目/分支拓扑与计算节点，并规范执行开发分支创建与重置。"
      }
    ],
    "themes": [],
    "nameEn": "Neon Serverless Postgres",
    "descriptionEn": "Connects to Neon REST API v2 for read-only Projects, Branches, Endpoints, and Databases introspection, plus controlled dev-branch creation/reset (hard-blocking protected branches).",
    "runtimeRequirementsEn": [
      "Requires environment variable(s): NEON_API_KEY, NEON_PROJECT_ID, NEON_ORG_ID (or project config)."
    ],
    "author": "Reeve Official",
    "addedAt": "2026-11-30T20:03:58+08:00"
  },
  {
    "id": "upstash",
    "name": "Upstash Redis / QStash 连接",
    "version": "1.0.0",
    "reeveVersion": ">=0.1.020",
    "contractVersion": 1,
    "kind": "worker",
    "category": "数据存储",
    "tags": [
      "upstash",
      "redis",
      "qstash",
      "serverless",
      "dlq",
      "queue"
    ],
    "description": "接入 Upstash Serverless Redis REST API 与 QStash REST API：提供 Redis 只读状态/内存指标、非阻塞 SCAN 键扫描、多类型脱敏值查询，以及 QStash 定时任务、消息投递事件与死信队列（DLQ）排查能力。",
    "permissions": [
      "network:upstash"
    ],
    "permissionRisk": "medium",
    "sha256": "ad18d0760d160c250f95bb3743e16d137fc13c7770db6bfef356e50e6f3f9a5b",
    "runtimeRequirements": [
      "按需配置 UPSTASH_REDIS_REST_URL / UPSTASH_REDIS_REST_TOKEN 和/或 QSTASH_TOKEN"
    ],
    "featured": false,
    "icon": "/assets/plugin-icons/upstash.svg",
    "mono": false,
    "tools": [
      {
        "name": "status_overview",
        "description": "检查 Upstash Redis 与 QStash 环境变量就绪状态，并对已配置的服务执行只读健康与规模探测。",
        "readOnly": true
      },
      {
        "name": "redis_info",
        "description": "通过 Upstash Redis REST API 执行 PING、DBSIZE 与 INFO，获取版本、内存占用、键总数与吞吐摘要。",
        "readOnly": true
      },
      {
        "name": "redis_scan_keys",
        "description": "通过 Upstash Redis REST API 执行非阻塞 SCAN，返回匹配的键名、数据类型与 TTL。",
        "readOnly": true
      },
      {
        "name": "redis_get_value",
        "description": "只读获取 Upstash Redis 指定 Key 的类型、TTL 与内容（自动识别 string / hash / list / set / zset 并对敏感键/字段脱敏）。",
        "readOnly": true
      },
      {
        "name": "qstash_list_schedules",
        "description": "列出 QStash 定时任务（Schedule ID、Cron 表达式、脱敏目标 URL、重试次数、暂停态与下次调度时间）。",
        "readOnly": true
      },
      {
        "name": "qstash_inspect_messages_and_dlq",
        "description": "排查 QStash 死信队列（dlq）、消息投递事件流（events）或单条消息详情（message），请求头与敏感载荷自动脱敏。",
        "readOnly": true
      }
    ],
    "slots": [
      {
        "slot": "right_panel",
        "id": "panel",
        "title": "Upstash",
        "description": "查看 Upstash Serverless Redis 键空间与 QStash 定时任务/死信队列状态"
      }
    ],
    "skills": [
      {
        "name": "upstash-inspect-workflow",
        "description": "指导智能体安全排查 Upstash Serverless Redis 键空间与 QStash 定时任务、消息投递事件及死信队列。"
      }
    ],
    "themes": [],
    "nameEn": "Upstash Redis & QStash",
    "descriptionEn": "Connects to Upstash Serverless Redis & QStash REST APIs for Redis metrics, non-blocking SCAN, redacted value reads, plus QStash schedules, delivery events, and DLQ inspection.",
    "runtimeRequirementsEn": [
      "Requires environment variable(s): UPSTASH_REDIS_REST_URL, UPSTASH_REDIS_REST_TOKEN, QSTASH_TOKEN (or project config)."
    ],
    "author": "Reeve Official",
    "addedAt": "2026-11-30T20:03:58+08:00"
  },
  {
    "id": "kafka",
    "name": "Kafka 消息队列诊断",
    "version": "1.0.0",
    "reeveVersion": ">=0.1.020",
    "contractVersion": 1,
    "kind": "worker",
    "category": "基础设施",
    "tags": [
      "kafka",
      "messaging",
      "queue",
      "consumer-lag",
      "kcat",
      "devops"
    ],
    "description": "支持 Kafka REST Proxy HTTP API 与本地 kcat / kafka-topics / kafka-consumer-groups CLI 双模诊断：查询 Brokers 与 Topics 分区副本健康、分析 Consumer Groups 与消费滞后（Lag）并提供受控只读消息采样。",
    "permissions": [
      "network:kafka",
      "process:kafka-cli"
    ],
    "permissionRisk": "high",
    "sha256": "08497c0c92c32588762bd114571d60ae676ae3df41f02f9581fa97fbd66724e8",
    "runtimeRequirements": [
      "需配置 KAFKA_REST_URL（Kafka REST Proxy）或 KAFKA_BROKERS 并安装 kcat / kafka-* CLI"
    ],
    "featured": false,
    "icon": "/assets/plugin-icons/kafka.svg",
    "mono": true,
    "tools": [
      {
        "name": "cluster_overview",
        "description": "探测 Kafka 集群连通性、活跃连接模式（REST Proxy 或本地 CLI）以及 Brokers 与 Topic 汇总信息。",
        "readOnly": true
      },
      {
        "name": "list_topics",
        "description": "列出 Kafka 集群中的 Topics 及分区概况，支持按名称过滤与排除内部 __ 前缀主题。",
        "readOnly": true
      },
      {
        "name": "describe_topic",
        "description": "查看指定 Topic 的分区分布、Leader、Replicas、ISR 同步副本集合与缺副本/无 Leader 告警。",
        "readOnly": true
      },
      {
        "name": "list_consumer_groups",
        "description": "列出 Kafka Consumer Groups 及其运行状态，支持按名称子串过滤。",
        "readOnly": true
      },
      {
        "name": "inspect_consumer_lag",
        "description": "诊断指定 Consumer Group 在各 Topic/Partition 上的当前位点、日志末端位点与消费滞后量（Lag），自动定位高积压分区。",
        "readOnly": true
      },
      {
        "name": "sample_messages",
        "description": "安全只读采样指定 Topic 的少量消息（自动脱敏常见凭据与截断长载荷，支持 kcat 只读偏移读取或 REST Proxy 临时只读实例采样并自动销毁）。",
        "readOnly": true
      }
    ],
    "slots": [
      {
        "slot": "right_panel",
        "id": "panel",
        "title": "Kafka 诊断",
        "description": "查看 Kafka REST Proxy / CLI 连接状态、Topics 概况与消费组 Lag 快捷诊断"
      }
    ],
    "skills": [
      {
        "name": "kafka-lag-diagnostics",
        "description": "指导智能体有序诊断 Kafka 集群可用性、Topic 副本健康、消费组滞后（Lag）与安全只读消息采样。"
      }
    ],
    "themes": [],
    "nameEn": "Kafka Queue Diagnostics",
    "descriptionEn": "Dual-mode Kafka REST Proxy & local kcat/kafka-* CLI diagnostics: Broker & Topic partition health, Consumer Group lag analysis, and controlled read-only message sampling.",
    "runtimeRequirementsEn": [
      "Requires environment variable(s): KAFKA_REST_URL, KAFKA_BROKERS (or project config)."
    ],
    "author": "Reeve Official",
    "addedAt": "2026-11-30T20:03:58+08:00"
  },
  {
    "id": "rabbitmq",
    "name": "RabbitMQ 队列诊断",
    "version": "1.0.0",
    "reeveVersion": ">=0.1.020",
    "contractVersion": 1,
    "kind": "worker",
    "category": "基础设施",
    "tags": [
      "rabbitmq",
      "amqp",
      "messaging",
      "queue",
      "dlq",
      "devops"
    ],
    "description": "接入 RabbitMQ Management HTTP API，提供集群节点与内存/磁盘告警巡检、Queues 积压与死信排查、Exchanges/Bindings 路由拓扑、Connections 阻塞诊断、只读 Peek 消息采样及受控 Purge 清空能力。",
    "permissions": [
      "network:rabbitmq"
    ],
    "permissionRisk": "medium",
    "sha256": "f9e0e066f05509782c56a5fa9abe4da938903ba24c608b31082f15a69c3117c9",
    "runtimeRequirements": [
      "需配置 RABBITMQ_URL 与 RABBITMQ_USERNAME / RABBITMQ_PASSWORD（或 RABBITMQ_TOKEN）"
    ],
    "featured": false,
    "icon": "/assets/plugin-icons/rabbitmq.svg",
    "mono": false,
    "tools": [
      {
        "name": "cluster_overview",
        "description": "查询 RabbitMQ Management API 概览与节点运行状态（版本、集群名、收发速率、队列/连接总数及内存/磁盘告警）。",
        "readOnly": true
      },
      {
        "name": "list_queues",
        "description": "列出指定或全部 vhost 下的队列，按积压消息数降序排列，自动标注无消费者队列、未确认堆积与死信队列（DLQ / x-dead-letter-exchange）。",
        "readOnly": true
      },
      {
        "name": "list_exchanges_bindings",
        "description": "查询指定 vhost 的 Exchanges 与 Bindings 路由绑定关系，便于排查消息路由丢失与死信转发拓扑。",
        "readOnly": true
      },
      {
        "name": "list_connections",
        "description": "列出当前活跃的 RabbitMQ 客户端连接及状态（running / blocked / blocking）、通道数与流量统计。",
        "readOnly": true
      },
      {
        "name": "peek_messages",
        "description": "受控只读 Peek 指定队列的消息样本（强制使用 ack_requeue_true 不消费不丢消息，截断载荷并自动脱敏凭据）。",
        "readOnly": true
      },
      {
        "name": "purge_queue",
        "description": "受控清空指定队列的全部就绪消息（写操作，必须显式传入与 queue 一致的 confirmQueueName 二次确认防误清）。",
        "readOnly": false
      }
    ],
    "slots": [
      {
        "slot": "right_panel",
        "id": "panel",
        "title": "RabbitMQ 诊断",
        "description": "查看 RabbitMQ Management 连接状态、节点健康与 Top 积压/死信队列"
      }
    ],
    "skills": [
      {
        "name": "rabbitmq-queue-diagnostics",
        "description": "指导智能体通过 RabbitMQ Management API 有序排查队列积压、死信队列、节点告警与受控清空操作。"
      }
    ],
    "themes": [],
    "nameEn": "RabbitMQ Diagnostics",
    "descriptionEn": "Connects to RabbitMQ Management HTTP API for node memory/disk alarms, Queue backlogs & DLX checks, Exchanges/Bindings topology, blocked connections, read-only Peek, and controlled Purge.",
    "runtimeRequirementsEn": [
      "Requires environment variable(s): RABBITMQ_URL, RABBITMQ_USERNAME, RABBITMQ_PASSWORD, RABBITMQ_TOKEN (or project config)."
    ],
    "author": "Reeve Official",
    "addedAt": "2026-11-30T20:03:58+08:00"
  },
  {
    "id": "nats",
    "name": "NATS 与 JetStream 诊断",
    "version": "1.0.0",
    "reeveVersion": ">=0.1.020",
    "contractVersion": 1,
    "kind": "worker",
    "category": "基础设施",
    "tags": [
      "nats",
      "jetstream",
      "messaging",
      "monitoring",
      "streams",
      "devops"
    ],
    "description": "接入 NATS HTTP Monitoring（/varz、/jsz、/connz、/subsz）与本地 nats CLI，提供服务器健康与慢消费者诊断、客户端连接与主题订阅巡检以及 JetStream Streams/Consumers 滞后分析。",
    "permissions": [
      "network:nats",
      "process:nats-cli"
    ],
    "permissionRisk": "high",
    "sha256": "53b9b79e59fd805ce4c4b59705d9d81f6d5da3c00c1f84f7d0973b72db706a23",
    "runtimeRequirements": [
      "需配置 NATS_MONITOR_URL（HTTP Monitoring）或安装 nats CLI 并配置 NATS_URL / NATS_CONTEXT"
    ],
    "featured": false,
    "icon": "/assets/plugin-icons/nats.svg",
    "mono": false,
    "tools": [
      {
        "name": "server_health",
        "description": "通过 NATS HTTP Monitoring（/varz 与可选 /healthz）获取服务器版本、运行时间、连接/订阅总数、慢消费者计数及内存与 CPU 指标。",
        "readOnly": true
      },
      {
        "name": "list_connections",
        "description": "通过 /connz 列出活跃 NATS 客户端连接，支持按待发字节（pending）或订阅数排序并筛出慢消费者与高积压连接。",
        "readOnly": true
      },
      {
        "name": "list_subscriptions",
        "description": "通过 /subsz 查询服务器订阅表与路由缓存命中率，支持按主题关键字过滤并汇总队列组分布。",
        "readOnly": true
      },
      {
        "name": "jetstream_overview",
        "description": "查询 JetStream 内存与存储使用量、Stream/Consumer 总数、API 错误统计与账户配额健康（支持 HTTP /jsz 或本地 nats CLI）。",
        "readOnly": true
      },
      {
        "name": "list_streams",
        "description": "列出 JetStream Streams 的消息数、存储字节量、主题模式、保留策略及消费者计数。",
        "readOnly": true
      },
      {
        "name": "inspect_consumers",
        "description": "诊断 JetStream Consumers 的未消费滞后量（num_pending）、待确认积压（num_ack_pending）与重投递异常（num_redelivered），自动按风险降序排列。",
        "readOnly": true
      }
    ],
    "slots": [
      {
        "slot": "right_panel",
        "id": "panel",
        "title": "NATS 诊断",
        "description": "查看 NATS HTTP Monitoring 健康指标、慢消费者告警与 JetStream 滞后概览"
      }
    ],
    "skills": [
      {
        "name": "nats-jetstream-diagnostics",
        "description": "指导智能体使用 NATS HTTP Monitoring 与 CLI 排查慢消费者、连接积压与 JetStream 消费滞后。"
      }
    ],
    "themes": [],
    "nameEn": "NATS & JetStream",
    "descriptionEn": "Connects to NATS HTTP Monitoring (/varz, /jsz, /connz, /subsz) and local nats CLI for server health, slow consumers, client/subscription inspection, and JetStream lag analysis.",
    "runtimeRequirementsEn": [
      "Requires environment variable(s): NATS_MONITOR_URL, NATS_URL, NATS_CONTEXT (or project config)."
    ],
    "author": "Reeve Official",
    "addedAt": "2026-11-30T20:03:58+08:00"
  },
  {
    "id": "terraform",
    "name": "Terraform / OpenTofu IaC 审计",
    "version": "1.0.0",
    "reeveVersion": ">=0.1.020",
    "contractVersion": 1,
    "kind": "worker",
    "category": "基础设施",
    "tags": [
      "terraform",
      "opentofu",
      "iac",
      "hcl",
      "drift",
      "devops"
    ],
    "description": "封装本机 terraform / tofu CLI 并内置零依赖本地 .tf / .tfvars 静态扫描器（自动脱敏敏感变量），提供工作区与版本检查、State 资源清单、只读 validate 与 plan 漂移检测以及 Provider/模块依赖审计。",
    "permissions": [
      "fs:project-read",
      "process:terraform"
    ],
    "permissionRisk": "high",
    "sha256": "99f86cb945500ec9dd167bb1aa6df68bd667837857de6d61fe9165cf7c339bf3",
    "runtimeRequirements": [
      "本地 .tf / .tfvars 与依赖静态审计开箱即用；State / validate / plan 漂移检测需安装 terraform 或 tofu CLI"
    ],
    "featured": true,
    "icon": "/assets/plugin-icons/terraform.svg",
    "mono": false,
    "tools": [
      {
        "name": "version_and_workspace",
        "description": "检测本机 terraform / tofu CLI 版本、当前工作区与全部 Workspace 列表；若未安装 CLI 则优雅降级并返回本地 .tf 配置统计。",
        "readOnly": true
      },
      {
        "name": "scan_hcl_config",
        "description": "纯本地零依赖静态扫描目录内 .tf 与 .tfvars/.tfvars.json 文件：提取 Backend、Resources、Data Sources、Variables、Outputs 及脱敏变量审计告警（绝不暴露明文密钥）。",
        "readOnly": true
      },
      {
        "name": "audit_providers_modules",
        "description": "纯本地零依赖审计 required_providers 版本约束、.terraform.lock.hcl 锁定状态与 module 引用来源（检测未锁版本与漂移风险）。",
        "readOnly": true
      },
      {
        "name": "list_state_resources",
        "description": "通过 terraform/tofu state list 列出当前 State 管理的资源地址清单（不导出敏感属性明文），支持按资源类型或名称过滤。",
        "readOnly": true
      },
      {
        "name": "validate_config",
        "description": "运行只读 terraform/tofu validate -json 校验配置语法、类型与引用一致性，结构化返回诊断错误与警告。",
        "readOnly": true
      },
      {
        "name": "plan_drift",
        "description": "运行只读无锁 terraform/tofu plan（-input=false -no-color -lock=false -detailed-exitcode）检测配置漂移与拟变更计划（输出自动脱敏，绝不执行 apply）。",
        "readOnly": true
      }
    ],
    "slots": [
      {
        "slot": "right_panel",
        "id": "panel",
        "title": "Terraform IaC",
        "description": "零依赖扫描本地 .tf / .tfvars 配置风险、Provider/模块依赖与工作区漂移状态"
      }
    ],
    "skills": [
      {
        "name": "terraform-iac-audit",
        "description": "指导智能体有序完成 Terraform/OpenTofu 静态安全审计、依赖锁校验与只读漂移诊断。"
      }
    ],
    "themes": [],
    "nameEn": "Terraform / OpenTofu IaC",
    "descriptionEn": "Wraps local terraform/tofu CLI with a zero-dep .tf/.tfvars static scanner (redacting secrets) for workspaces, State inventory, read-only validate & plan drift, and provider/module audits.",
    "runtimeRequirementsEn": [
      "Zero external dependencies — runs locally offline out of the box."
    ],
    "author": "Reeve Official",
    "addedAt": "2026-11-30T20:03:58+08:00"
  },
  {
    "id": "helm",
    "name": "Helm Chart 与发布审计",
    "version": "1.0.0",
    "reeveVersion": ">=0.1.020",
    "contractVersion": 1,
    "kind": "worker",
    "category": "基础设施",
    "tags": [
      "helm",
      "kubernetes",
      "charts",
      "k8s",
      "release",
      "devops"
    ],
    "description": "封装本机 helm CLI 并内置零依赖本地 Chart.yaml / values.yaml 静态检查：支持 Releases 列表与历史修订追踪、自动脱敏 Values 审阅、helm lint 校验及 Secret 自动脱敏的 Manifest 渲染预览。",
    "permissions": [
      "fs:project-read",
      "process:helm"
    ],
    "permissionRisk": "high",
    "sha256": "bb21e750477752de63a5c8d572df1d569a4e994c93eafe06fa8d148eb51c3ac0",
    "runtimeRequirements": [
      "本地 Chart.yaml / values.yaml 静态检查开箱即用；Releases 查询与模板渲染需安装本机 helm 3 CLI"
    ],
    "featured": false,
    "icon": "/assets/plugin-icons/helm.svg",
    "mono": false,
    "tools": [
      {
        "name": "inspect_local_chart",
        "description": "纯本地零依赖静态检查 Chart.yaml、values.yaml 与 templates/ 结构：校验 Chart 元数据、SemVer、依赖锁定、镜像 :latest 风险与硬编码敏感默认值（全程自动脱敏）。",
        "readOnly": true
      },
      {
        "name": "list_releases",
        "description": "通过 helm list 列出集群中的 Helm Releases、命名空间、修订号、状态与 Chart 版本，标注失败或挂起发布。",
        "readOnly": true
      },
      {
        "name": "release_history",
        "description": "通过 helm history 查看指定 Release 的历史修订记录、更新时间、Chart 版本与部署说明。",
        "readOnly": true
      },
      {
        "name": "get_release_values",
        "description": "通过 helm get values 读取指定 Release 的配置值并强制递归脱敏所有敏感键（password/secret/token/key/tls/dsn 等），绝不暴露明文凭据。",
        "readOnly": true
      },
      {
        "name": "lint_chart",
        "description": "对项目工作区内的 Helm Chart 运行只读 helm lint 校验，结构化输出 ERROR/WARNING/INFO 诊断条目。",
        "readOnly": true
      },
      {
        "name": "render_template",
        "description": "本地只读运行 helm template 渲染 Kubernetes Manifest 预览，汇总所有渲染出的资源清单并自动遮蔽 Secret 资源的 data/stringData 与常见凭据。",
        "readOnly": true
      }
    ],
    "slots": [
      {
        "slot": "right_panel",
        "id": "panel",
        "title": "Helm 发布审计",
        "description": "离线检查本地 Chart.yaml 健康度、审阅 Releases 修订与渲染 Manifest 预览"
      }
    ],
    "skills": [
      {
        "name": "helm-release-review",
        "description": "指导智能体有序完成 Helm Chart 本地静态审计、lint 校验、模板渲染预览与线上 Release 排查。"
      }
    ],
    "themes": [],
    "nameEn": "Helm Chart & Releases",
    "descriptionEn": "Wraps local helm CLI with zero-dep Chart.yaml/values.yaml checks: release lists & revisions, redacted values review, helm lint, and Secret-redacted manifest rendering.",
    "runtimeRequirementsEn": [
      "Zero external dependencies — runs locally offline out of the box."
    ],
    "author": "Reeve Official",
    "addedAt": "2026-11-30T20:03:58+08:00"
  },
  {
    "id": "argocd",
    "name": "ArgoCD GitOps 交付诊断",
    "version": "1.0.0",
    "reeveVersion": ">=0.1.020",
    "contractVersion": 1,
    "kind": "worker",
    "category": "基础设施",
    "tags": [
      "argocd",
      "gitops",
      "kubernetes",
      "cd",
      "sync",
      "devops"
    ],
    "description": "接入 ArgoCD REST API（Bearer Token），提供 Applications 健康与同步状态巡检、资源树与 Live/Target Diff 漂移分析（Secret 自动脱敏）、同步历史与操作日志追溯以及受控触发 Refresh / Sync 能力。",
    "permissions": [
      "network:argocd"
    ],
    "permissionRisk": "medium",
    "sha256": "9445dc6b26e419d076fec2e4fca93b1a1cfabb1a2570320205ceb6bccda8971e",
    "runtimeRequirements": [
      "需配置环境变量 ARGOCD_SERVER（或 ARGOCD_URL）与 ARGOCD_AUTH_TOKEN（或 ARGOCD_TOKEN）"
    ],
    "featured": true,
    "icon": "/assets/plugin-icons/argocd.svg",
    "mono": false,
    "tools": [
      {
        "name": "list_applications",
        "description": "列出 ArgoCD Applications 的同步状态（Synced / OutOfSync）与健康状态（Healthy / Degraded / Progressing），支持按项目、状态或名称过滤。",
        "readOnly": true
      },
      {
        "name": "get_application",
        "description": "查看单个 ArgoCD Application 的 Git 源配置、目标集群与命名空间、同步/健康状态、异常 Conditions 与资源状态汇总。",
        "readOnly": true
      },
      {
        "name": "get_resource_tree_diff",
        "description": "查询指定应用的 Kubernetes 资源树（resource-tree）与托管资源 Live/Target Diff 漂移清单（Secret 差异自动脱敏，仅返回非对称变更摘要）。",
        "readOnly": true
      },
      {
        "name": "get_sync_history",
        "description": "查看指定应用的部署修订历史（status.history）及最近一次同步操作阶段与资源同步结果日志。",
        "readOnly": true
      },
      {
        "name": "refresh_application",
        "description": "受控触发指定应用的 Refresh 刷新（normal 或 hard 清缓存），强制 ArgoCD 重新拉取 Git 声明并与集群状态比对。",
        "readOnly": false
      },
      {
        "name": "sync_application",
        "description": "受控触发 ArgoCD Application Sync 同步操作：支持 dryRun 预演、指定 revision 或资源子集；非 dryRun 真实同步必须传入与 name 一致的 confirmAppName 二次确认。",
        "readOnly": false
      }
    ],
    "slots": [
      {
        "slot": "right_panel",
        "id": "panel",
        "title": "ArgoCD GitOps",
        "description": "实时巡检 ArgoCD 应用同步/健康状态、漂移告警与受控交付指引"
      }
    ],
    "skills": [
      {
        "name": "argocd-gitops-workflow",
        "description": "指导智能体使用 ArgoCD REST API 排查 OutOfSync 漂移、Degraded 降级根因并安全执行 Refresh / Dry-Run Sync。"
      }
    ],
    "themes": [],
    "nameEn": "ArgoCD GitOps Diagnostics",
    "descriptionEn": "Connects to ArgoCD REST API (Bearer Token) for Application health & sync triage, resource trees & Secret-redacted Live/Target Diffs, sync history, and controlled Refresh/Sync.",
    "runtimeRequirementsEn": [
      "Requires environment variable(s): ARGOCD_SERVER, ARGOCD_URL, ARGOCD_AUTH_TOKEN, ARGOCD_TOKEN (or project config)."
    ],
    "author": "Reeve Official",
    "addedAt": "2026-11-30T20:03:58+08:00"
  },
  {
    "id": "aws",
    "name": "AWS 云诊断连接",
    "version": "1.0.0",
    "reeveVersion": ">=0.1.020",
    "contractVersion": 1,
    "kind": "worker",
    "category": "云服务与部署",
    "tags": [
      "aws",
      "sigv4",
      "sts",
      "lambda",
      "cloudwatch",
      "ecs",
      "ec2"
    ],
    "description": "零依赖原生 AWS SigV4 签名实现，提供 STS 身份自检、Lambda 函数列表与脱敏配置查看、CloudWatch Logs 日志组与关键词过滤检索、ECS 集群/服务概览及 EC2 实例状态诊断能力。",
    "permissions": [
      "network:aws"
    ],
    "permissionRisk": "medium",
    "sha256": "7df0acc31e9ad322681a2c7f71eaed61cbb208c5c3b9921ce0b4088056ee39c9",
    "runtimeRequirements": [
      "需配置 AWS_ACCESS_KEY_ID 与 AWS_SECRET_ACCESS_KEY（可选 AWS_SESSION_TOKEN / AWS_REGION）"
    ],
    "featured": true,
    "icon": "/assets/plugin-icons/aws.svg",
    "mono": true,
    "tools": [
      {
        "name": "get_caller_identity",
        "description": "调用 AWS STS GetCallerIdentity 验证当前 IAM 凭据与账号归属，返回脱敏后的账号 ID、ARN 与 UserId。",
        "readOnly": true
      },
      {
        "name": "list_lambda_functions",
        "description": "只读列出指定区域下的 AWS Lambda 函数概览（运行时、内存、超时与状态）。",
        "readOnly": true
      },
      {
        "name": "get_lambda_config",
        "description": "只读查看指定 Lambda 函数的运行时配置、VPC/层摘要与环境变量键名列表（环境变量值自动脱敏隐藏）。",
        "readOnly": true
      },
      {
        "name": "list_log_groups",
        "description": "只读列出 AWS CloudWatch Logs 日志组及其保留周期与存储量。",
        "readOnly": true
      },
      {
        "name": "filter_log_events",
        "description": "按关键词或过滤模式检索 AWS CloudWatch Logs 日志事件（自动脱敏日志中的凭据片段）。",
        "readOnly": true
      },
      {
        "name": "list_ecs_overview",
        "description": "只读查询 AWS ECS 集群概览以及目标集群下的服务运行状态与任务副本数。",
        "readOnly": true
      },
      {
        "name": "describe_ec2_instances",
        "description": "只读查询 AWS EC2 实例状态、规格、可用区与内外网 IP 信息。",
        "readOnly": true
      }
    ],
    "slots": [
      {
        "slot": "right_panel",
        "id": "panel",
        "title": "AWS 诊断",
        "description": "零依赖 SigV4 自检 STS 身份并浏览 Lambda、ECS 与 CloudWatch 概览"
      }
    ],
    "skills": [
      {
        "name": "aws-cloud-diagnostics",
        "description": "指导智能体安全排查 AWS 账号身份、Lambda、CloudWatch Logs、ECS 与 EC2 实例状态。"
      }
    ],
    "themes": [],
    "nameEn": "AWS Cloud Diagnostics",
    "descriptionEn": "Zero-dependency native AWS SigV4 client for STS identity checks, Lambda listings & redacted configs, CloudWatch Logs filtering, ECS cluster/service overviews, and EC2 status.",
    "runtimeRequirementsEn": [
      "Requires environment variable(s): AWS_ACCESS_KEY_ID, AWS_SECRET_ACCESS_KEY, AWS_SESSION_TOKEN, AWS_REGION (or project config)."
    ],
    "author": "Reeve Official",
    "addedAt": "2026-11-30T20:03:58+08:00",
    "auth": {
      "summary": "加密托管 AWS IAM 最小只读访问密钥（支持 STS 临时会话令牌），用于原生 SigV4 诊断",
      "docsUrl": "https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_access-keys.html",
      "defaultMethod": "api-token",
      "methods": [
        {
          "type": "token",
          "id": "api-token",
          "label": "IAM 访问密钥连接",
          "fieldsCount": 4,
          "envNames": [
            "AWS_ACCESS_KEY_ID",
            "AWS_SECRET_ACCESS_KEY",
            "AWS_REGION",
            "AWS_SESSION_TOKEN"
          ]
        }
      ]
    }
  },
  {
    "id": "gcp",
    "name": "Google Cloud（GCP）诊断",
    "version": "1.0.0",
    "reeveVersion": ">=0.1.020",
    "contractVersion": 1,
    "kind": "worker",
    "category": "云服务与部署",
    "tags": [
      "gcp",
      "google-cloud",
      "cloud-run",
      "cloud-logging",
      "gke",
      "compute",
      "gcloud"
    ],
    "description": "支持 GCP REST API（Bearer / Access Token）与本机 gcloud CLI（execFile 安全调用）双路径，提供项目与身份自检、Cloud Run 服务与修订版排查、Cloud Logging 日志过滤检索、GKE 集群与 Compute Engine 实例概览能力。",
    "permissions": [
      "network:gcp",
      "process:gcloud"
    ],
    "permissionRisk": "high",
    "sha256": "9b28af1b8556a6d282dfd203c4a2c1660a0a72c9f1f43c484fcbc996585b24d3",
    "runtimeRequirements": [
      "需配置 GCP_ACCESS_TOKEN + GCP_PROJECT，或本机已登录 gcloud CLI"
    ],
    "featured": true,
    "icon": "/assets/plugin-icons/gcp.svg",
    "mono": false,
    "tools": [
      {
        "name": "project_identity_check",
        "description": "自检当前 GCP 凭据、激活账号与默认项目配置（支持 REST API Token 校验与 gcloud CLI 双路径）。",
        "readOnly": true
      },
      {
        "name": "list_cloud_run_services",
        "description": "只读列出 GCP Cloud Run 服务列表、访问地址、最新就绪修订版与健康状态。",
        "readOnly": true
      },
      {
        "name": "list_cloud_run_revisions",
        "description": "只读查询指定区域或 Cloud Run 服务下的修订版（Revisions）镜像、就绪状态与创建时间。",
        "readOnly": true
      },
      {
        "name": "query_cloud_logging",
        "description": "按过滤条件与严重级别检索 GCP Cloud Logging 日志条目（自动脱敏日志中的凭据信息）。",
        "readOnly": true
      },
      {
        "name": "list_gke_clusters",
        "description": "只读查询 GCP GKE（Google Kubernetes Engine）集群列表、版本、节点数与运行状态。",
        "readOnly": true
      },
      {
        "name": "list_compute_instances",
        "description": "只读查询 GCP Compute Engine（GCE）虚拟机实例状态、机型、可用区与内外网 IP。",
        "readOnly": true
      }
    ],
    "slots": [
      {
        "slot": "right_panel",
        "id": "panel",
        "title": "GCP 诊断",
        "description": "支持 Bearer Token REST API 与本机 gcloud CLI 双路径诊断 Cloud Run、GKE 与日志"
      }
    ],
    "skills": [
      {
        "name": "gcp-cloud-diagnostics",
        "description": "指导智能体通过 REST API 或本机 gcloud CLI 安全排查 GCP 项目、Cloud Run、Cloud Logging、GKE 与 Compute 实例。"
      }
    ],
    "themes": [],
    "nameEn": "Google Cloud (GCP)",
    "descriptionEn": "Dual-path GCP REST API & local gcloud CLI (safe execFile) for project/identity checks, Cloud Run services & revisions, Cloud Logging queries, GKE clusters, and Compute Engine.",
    "runtimeRequirementsEn": [
      "Requires environment variable(s): GCP_ACCESS_TOKEN, GCP_PROJECT (or project config)."
    ],
    "author": "Reeve Official",
    "addedAt": "2026-11-30T20:03:58+08:00",
    "auth": {
      "summary": "通过 gcloud CLI 浏览器一键授权，或保存 GCP Project 与 Access Token",
      "docsUrl": "https://cloud.google.com/docs/authentication",
      "defaultMethod": "gcloud",
      "methods": [
        {
          "type": "cli_session",
          "id": "gcloud",
          "label": "gcloud 浏览器授权",
          "provider": "gcloud",
          "fieldsCount": 2,
          "envNames": [
            "GCP_PROJECT",
            "GCP_REGION"
          ]
        },
        {
          "type": "token",
          "id": "api-token",
          "label": "Access Token 连接",
          "fieldsCount": 3,
          "envNames": [
            "GCP_PROJECT",
            "GCP_ACCESS_TOKEN",
            "GCP_REGION"
          ]
        }
      ]
    }
  },
  {
    "id": "aliyun",
    "name": "阿里云诊断连接",
    "version": "1.0.0",
    "reeveVersion": ">=0.1.020",
    "contractVersion": 1,
    "kind": "worker",
    "category": "云服务与部署",
    "tags": [
      "aliyun",
      "alibaba-cloud",
      "acs3",
      "ecs",
      "fc",
      "sls",
      "dns",
      "cdn"
    ],
    "description": "零依赖原生阿里云 ACS3-HMAC-SHA256 / OpenAPI 签名实现，提供 STS 账号配置自检、ECS 实例状态查询、函数计算 FC 函数列表、日志服务 SLS 日志检索以及云解析 DNS 与 CDN 域名概览能力。",
    "permissions": [
      "network:aliyun"
    ],
    "permissionRisk": "medium",
    "sha256": "da058be222c2c89d6928970e6b0e48ce6aaacc19cb50da6a7c480f15149ef088",
    "runtimeRequirements": [
      "需配置 ALIBABA_CLOUD_ACCESS_KEY_ID 与 ALIBABA_CLOUD_ACCESS_KEY_SECRET（可选 ALIBABA_CLOUD_REGION_ID）"
    ],
    "featured": true,
    "icon": "/assets/plugin-icons/aliyun.svg",
    "mono": false,
    "tools": [
      {
        "name": "account_self_check",
        "description": "调用阿里云 STS GetCallerIdentity 校验当前 AccessKey / 临时安全令牌与账号归属。",
        "readOnly": true
      },
      {
        "name": "describe_ecs_instances",
        "description": "只读查询阿里云 ECS 实例运行状态、规格、可用区、内外网 IP 与到期时间。",
        "readOnly": true
      },
      {
        "name": "list_fc_functions",
        "description": "只读列出阿里云函数计算 FC（3.0 OpenAPI）函数列表、运行时、规格与状态。",
        "readOnly": true
      },
      {
        "name": "query_sls_logs",
        "description": "按查询语句与时间范围只读检索阿里云日志服务 SLS 日志（自动脱敏凭据片段）。",
        "readOnly": true
      },
      {
        "name": "describe_dns_domains",
        "description": "只读查询阿里云云解析 DNS 域名列表；传入 domainName 时查询该域名下的解析记录。",
        "readOnly": true
      },
      {
        "name": "describe_cdn_domains",
        "description": "只读查询阿里云 CDN 加速域名列表、CNAME、加速状态、HTTPS 配置与回源信息。",
        "readOnly": true
      }
    ],
    "slots": [
      {
        "slot": "right_panel",
        "id": "panel",
        "title": "阿里云诊断",
        "description": "零依赖 ACS3-HMAC-SHA256 自检账号身份并巡检 ECS、FC、SLS、DNS 与 CDN"
      }
    ],
    "skills": [
      {
        "name": "aliyun-cloud-diagnostics",
        "description": "指导智能体安全排查阿里云账号身份、ECS 实例、函数计算 FC、SLS 日志、云解析 DNS 与 CDN 域名状态。"
      }
    ],
    "themes": [],
    "nameEn": "Alibaba Cloud (Aliyun)",
    "descriptionEn": "Zero-dependency native ACS3-HMAC-SHA256 OpenAPI client for STS checks, ECS instances, Function Compute (FC) lists, SLS log search, and Aliyun DNS & CDN domain overviews.",
    "runtimeRequirementsEn": [
      "Requires environment variable(s): ALIBABA_CLOUD_ACCESS_KEY_ID, ALIBABA_CLOUD_ACCESS_KEY_SECRET, ALIBABA_CLOUD_REGION_ID (or project config)."
    ],
    "author": "Reeve Official",
    "addedAt": "2026-11-30T20:03:58+08:00",
    "auth": {
      "summary": "加密托管阿里云 RAM 只读 AccessKey（支持 STS 临时令牌），用于原生 ACS3 签名诊断",
      "docsUrl": "https://help.aliyun.com/zh/ram/user-guide/create-an-accesskey-pair",
      "defaultMethod": "api-token",
      "methods": [
        {
          "type": "token",
          "id": "api-token",
          "label": "RAM AccessKey 连接",
          "fieldsCount": 5,
          "envNames": [
            "ALIBABA_CLOUD_ACCESS_KEY_ID",
            "ALIBABA_CLOUD_ACCESS_KEY_SECRET",
            "ALIBABA_CLOUD_REGION_ID",
            "ALIBABA_CLOUD_SECURITY_TOKEN",
            "ALIBABA_CLOUD_ACCOUNT_ID"
          ]
        }
      ]
    }
  },
  {
    "id": "tencent-cloud",
    "name": "腾讯云诊断连接",
    "version": "1.0.0",
    "reeveVersion": ">=0.1.020",
    "contractVersion": 1,
    "kind": "worker",
    "category": "云服务与部署",
    "tags": [
      "tencent-cloud",
      "qcloud",
      "tc3",
      "scf",
      "cls",
      "cvm",
      "dnspod"
    ],
    "description": "零依赖原生腾讯云 TC3-HMAC-SHA256 签名实现，提供 STS 账号配置自检、云函数 SCF 列表、日志服务 CLS 日志检索、CVM 云服务器实例状态查询与 DNSPod 域名解析诊断能力。",
    "permissions": [
      "network:tencent-cloud"
    ],
    "permissionRisk": "medium",
    "sha256": "4f20cb9e03ed5851c2285a987b142e06fd2595d0c331c816173db9e0749082f2",
    "runtimeRequirements": [
      "需配置 TENCENTCLOUD_SECRET_ID 与 TENCENTCLOUD_SECRET_KEY（可选 TENCENTCLOUD_REGION）"
    ],
    "featured": true,
    "icon": "/assets/plugin-icons/tencent-cloud.svg",
    "mono": false,
    "tools": [
      {
        "name": "account_self_check",
        "description": "调用腾讯云 STS GetCallerIdentity 校验当前 SecretId / SecretKey / 临时 Token 与主账号归属。",
        "readOnly": true
      },
      {
        "name": "list_scf_functions",
        "description": "只读列出腾讯云云函数 SCF 列表、运行时、状态与更新时间。",
        "readOnly": true
      },
      {
        "name": "search_cls_logs",
        "description": "按 TopicId、检索语句与时间范围只读查询腾讯云日志服务 CLS 日志（自动脱敏凭据片段）。",
        "readOnly": true
      },
      {
        "name": "describe_cvm_instances",
        "description": "只读查询腾讯云 CVM 云服务器实例状态、机型配置、可用区、内外网 IP 与到期时间。",
        "readOnly": true
      },
      {
        "name": "diagnose_dnspod_records",
        "description": "只读诊断腾讯云 DNSPod 域名列表与解析记录；传入 domain 时查询该域名解析记录，省略时列出账号域名。",
        "readOnly": true
      }
    ],
    "slots": [
      {
        "slot": "right_panel",
        "id": "panel",
        "title": "腾讯云诊断",
        "description": "零依赖 TC3-HMAC-SHA256 自检账号身份并排查 SCF、CLS、CVM 与 DNSPod"
      }
    ],
    "skills": [
      {
        "name": "tencent-cloud-diagnostics",
        "description": "指导智能体安全排查腾讯云账号身份、云函数 SCF、日志服务 CLS、CVM 云服务器与 DNSPod 解析记录。"
      }
    ],
    "themes": [],
    "nameEn": "Tencent Cloud",
    "descriptionEn": "Zero-dependency native TC3-HMAC-SHA256 client for STS checks, SCF serverless functions, CLS log search, CVM instance status, and DNSPod DNS diagnostics.",
    "runtimeRequirementsEn": [
      "Requires environment variable(s): TENCENTCLOUD_SECRET_ID, TENCENTCLOUD_SECRET_KEY, TENCENTCLOUD_REGION (or project config)."
    ],
    "author": "Reeve Official",
    "addedAt": "2026-11-30T20:03:58+08:00",
    "auth": {
      "summary": "加密托管腾讯云 CAM 子账号只读密钥（支持临时 Token），用于原生 TC3 签名诊断",
      "docsUrl": "https://cloud.tencent.com/document/product/598/40488",
      "defaultMethod": "api-token",
      "methods": [
        {
          "type": "token",
          "id": "api-token",
          "label": "CAM API 密钥连接",
          "fieldsCount": 4,
          "envNames": [
            "TENCENTCLOUD_SECRET_ID",
            "TENCENTCLOUD_SECRET_KEY",
            "TENCENTCLOUD_REGION",
            "TENCENTCLOUD_TOKEN"
          ]
        }
      ]
    }
  },
  {
    "id": "langfuse",
    "name": "Langfuse LLM 可观测",
    "version": "1.0.0",
    "reeveVersion": ">=0.1.020",
    "contractVersion": 1,
    "kind": "worker",
    "category": "AI 工程",
    "tags": [
      "langfuse",
      "llm",
      "observability",
      "traces",
      "prompts",
      "evals"
    ],
    "description": "接入 Langfuse REST API v2（支持 Cloud 与自部署实例），提供连通性检查、Traces 检索与详情脱敏、Observations 耗时与 Token 统计、Prompts 版本查询与 Scores 评测指标聚合能力。",
    "permissions": [
      "network:langfuse"
    ],
    "permissionRisk": "medium",
    "sha256": "9f2d07850cff7d5a616958c15047e11dd154bc649e4551da760d17b1abfd06fb",
    "runtimeRequirements": [
      "需配置 LANGFUSE_PUBLIC_KEY 与 LANGFUSE_SECRET_KEY（可选 LANGFUSE_BASE_URL）"
    ],
    "featured": true,
    "icon": "/assets/plugin-icons/langfuse.svg",
    "mono": false,
    "tools": [
      {
        "name": "check_connection",
        "description": "检查 Langfuse 凭据配置与目标端点连通性（Basic Auth）。",
        "readOnly": true
      },
      {
        "name": "list_traces",
        "description": "按名称、用户、会话、标签与时间窗口分页查询 Langfuse Traces 列表。",
        "readOnly": true
      },
      {
        "name": "get_trace",
        "description": "获取单条 Langfuse Trace 详情与自动脱敏的输入输出摘要。",
        "readOnly": true
      },
      {
        "name": "list_observations",
        "description": "查询 Langfuse 链路节点（GENERATION / SPAN / EVENT），并汇总总耗时、Prompt/Completion/Total Token 与费用统计。",
        "readOnly": true
      },
      {
        "name": "list_prompts",
        "description": "列出 Langfuse 中托管的 Prompt 列表及其版本、标签与最近更新时间。",
        "readOnly": true
      },
      {
        "name": "get_prompt",
        "description": "按名称（可选指定 version 或 label）读取 Langfuse Prompt 模板内容与模型配置。",
        "readOnly": true
      },
      {
        "name": "list_scores",
        "description": "查询 Langfuse Scores 评测打分明细，并自动按指标名称分组计算计数与均值统计。",
        "readOnly": true
      }
    ],
    "slots": [
      {
        "slot": "right_panel",
        "id": "panel",
        "title": "Langfuse 可观测",
        "description": "检查 Langfuse 凭据与端点状态，快速排查 LLM Traces、Token 耗时与评测 Scores"
      }
    ],
    "skills": [
      {
        "name": "langfuse-llm-observability",
        "description": "指导智能体利用 Langfuse 的 Traces、Observations、Prompts 与 Scores 定位 LLM 应用延迟、成本与质量问题。"
      }
    ],
    "themes": [],
    "nameEn": "Langfuse LLM Ops",
    "descriptionEn": "Connects to Langfuse REST API v2 (Cloud & self-hosted) for connectivity checks, redacted Traces search, Observations latency/token metrics, Prompt versions, and Score aggregation.",
    "runtimeRequirementsEn": [
      "Requires environment variable(s): LANGFUSE_PUBLIC_KEY, LANGFUSE_SECRET_KEY, LANGFUSE_BASE_URL (or project config)."
    ],
    "author": "Reeve Official",
    "addedAt": "2026-11-30T20:03:58+08:00"
  },
  {
    "id": "langsmith",
    "name": "LangSmith 链路与评测",
    "version": "1.0.0",
    "reeveVersion": ">=0.1.020",
    "contractVersion": 1,
    "kind": "worker",
    "category": "AI 工程",
    "tags": [
      "langsmith",
      "langchain",
      "llm",
      "tracing",
      "datasets",
      "evals"
    ],
    "description": "接入 LangSmith REST API（支持 Cloud 与自部署实例），提供 API Key 连通校验、Tracing Projects 统计、Runs 链路查询与异常堆栈脱敏、Datasets 评测集与 Feedback 评分聚合分析能力。",
    "permissions": [
      "network:langsmith"
    ],
    "permissionRisk": "medium",
    "sha256": "46cb4dce9513a7f03dbb6aea22d243b6a57fb2910d1b03774d4058ac457ca0d6",
    "runtimeRequirements": [
      "需配置 LANGSMITH_API_KEY（或 LANGCHAIN_API_KEY，可选 LANGSMITH_BASE_URL）"
    ],
    "featured": true,
    "icon": "/assets/plugin-icons/langsmith.svg",
    "mono": true,
    "tools": [
      {
        "name": "check_connection",
        "description": "验证 LangSmith API Key 与目标端点的连通性。",
        "readOnly": true
      },
      {
        "name": "list_projects",
        "description": "查询 LangSmith Tracing Projects（/api/v1/sessions）列表及其运行数、错误率、延迟与 Token 统计摘要。",
        "readOnly": true
      },
      {
        "name": "query_runs",
        "description": "通过 /api/v1/runs/query 检索链路 Runs，支持按项目、类型、错误状态与 FQL 表达式筛选，返回脱敏状态、耗时、错误摘要与 Token 汇总。",
        "readOnly": true
      },
      {
        "name": "get_run",
        "description": "获取单条 LangSmith Run 详情，自动脱敏返回输入输出摘要、Token 成本与异常堆栈。",
        "readOnly": true
      },
      {
        "name": "list_datasets",
        "description": "列出 LangSmith 评测 Datasets 及其样例数量与创建时间。",
        "readOnly": true
      },
      {
        "name": "list_feedback",
        "description": "查询 LangSmith Feedback 评测记录，并按指标 key 分组输出平均分与计数统计。",
        "readOnly": true
      }
    ],
    "slots": [
      {
        "slot": "right_panel",
        "id": "panel",
        "title": "LangSmith 追踪",
        "description": "检查 LangSmith 凭据状态与 Tracing Projects 概览，快速排查失败 Runs 与评测反馈"
      }
    ],
    "skills": [
      {
        "name": "langsmith-trace-eval-workflow",
        "description": "指导智能体利用 LangSmith 的 Projects、Runs、Datasets 与 Feedback 定位 LangChain/Agent 链路异常与评测回归。"
      }
    ],
    "themes": [],
    "nameEn": "LangSmith Tracing & Evals",
    "descriptionEn": "Connects to LangSmith REST API (Cloud & self-hosted) for Tracing Projects stats, Runs search & redacted stack traces, Datasets, and Feedback score aggregation.",
    "runtimeRequirementsEn": [
      "Requires environment variable(s): LANGSMITH_API_KEY, LANGCHAIN_API_KEY, LANGSMITH_BASE_URL (or project config)."
    ],
    "author": "Reeve Official",
    "addedAt": "2026-11-30T20:03:58+08:00"
  },
  {
    "id": "huggingface",
    "name": "Hugging Face 模型与空间",
    "version": "1.0.0",
    "reeveVersion": ">=0.1.020",
    "contractVersion": 1,
    "kind": "worker",
    "category": "AI 工程",
    "tags": [
      "huggingface",
      "models",
      "datasets",
      "spaces",
      "inference",
      "ai"
    ],
    "description": "接入 Hugging Face Hub 与 Inference Endpoints REST API（无 Token 也可检索公开模型、数据集与 Spaces），提供模型检索、Model Card 摘要读取、数据集查询、Spaces 运行态查看与 Inference Endpoints 概览能力。",
    "permissions": [
      "network:huggingface"
    ],
    "permissionRisk": "medium",
    "sha256": "16d39f3b5cd78104e26867eb6efd4cddd445ac2ea87378e166c3a9864078d5d4",
    "runtimeRequirements": [
      "开箱即用检索公开资源（访问私有仓库或 Inference Endpoints 需配置 HF_TOKEN）"
    ],
    "featured": true,
    "icon": "/assets/plugin-icons/huggingface.svg",
    "mono": false,
    "tools": [
      {
        "name": "search_models",
        "description": "检索 Hugging Face Hub 模型列表（无 Token 也可查公开模型），返回下载量、点赞数、标签与 pipeline_tag。",
        "readOnly": true
      },
      {
        "name": "get_model_info",
        "description": "读取指定 Hugging Face 模型的完整元信息，并可按需拉取 README.md（Model Card）截断摘要。",
        "readOnly": true
      },
      {
        "name": "search_datasets",
        "description": "检索 Hugging Face Hub 公开或私有数据集（无 Token 也可查公开数据集）。",
        "readOnly": true
      },
      {
        "name": "list_spaces",
        "description": "查询 Hugging Face Spaces 列表，或传入 repoId 读取单个 Space 的运行态（runtime.stage、hardware、sdk）。",
        "readOnly": true
      },
      {
        "name": "list_inference_endpoints",
        "description": "查询指定命名空间下的 Hugging Face Inference Endpoints 运行状态与算力配置（需要 HF_TOKEN 与 namespace 或 HF_NAMESPACE）。",
        "readOnly": true
      }
    ],
    "slots": [
      {
        "slot": "right_panel",
        "id": "panel",
        "title": "Hugging Face",
        "description": "检索开源模型与 Model Card、数据集、Spaces 运行态与 Inference Endpoints 概览"
      }
    ],
    "skills": [
      {
        "name": "huggingface-hub-workflow",
        "description": "指导智能体利用 Hugging Face Hub 检索选型开源模型、核对 Model Card 参数与许可证，并巡检 Spaces 与 Inference Endpoints 状态。"
      }
    ],
    "themes": [],
    "nameEn": "Hugging Face Hub & Spaces",
    "descriptionEn": "Connects to Hugging Face Hub & Inference Endpoints REST APIs (works without token for public repos) for model search, Model Cards, datasets, Spaces runtime status, and Endpoints.",
    "runtimeRequirementsEn": [
      "Zero external dependencies; configure HF_TOKEN when connecting remotely."
    ],
    "author": "Reeve Official",
    "addedAt": "2026-11-30T20:03:58+08:00"
  },
  {
    "id": "openapi",
    "name": "OpenAPI 契约治理",
    "version": "1.0.0",
    "reeveVersion": ">=0.1.020",
    "contractVersion": 1,
    "kind": "worker",
    "category": "接口调试",
    "tags": [
      "openapi",
      "swagger",
      "api-contract",
      "yaml",
      "breaking-changes",
      "lint"
    ],
    "description": "零外部依赖纯本地 OpenAPI 3.x / Swagger 2.0 规范治理插件（原生支持 JSON 与内建 YAML 解析）：提供规范结构与 $ref 校验、端点检索、两版本 Breaking Change 破坏性变更检测以及鉴权与文档覆盖率体检。",
    "permissions": [
      "fs:project-read"
    ],
    "permissionRisk": "low",
    "sha256": "4309965aa04712d676aceab645efab6bc75d9874c33364f4320a2acefbcf999d",
    "runtimeRequirements": [
      "开箱即用（零外部依赖，100% 纯本地离线解析 JSON/YAML）"
    ],
    "featured": true,
    "icon": "/assets/plugin-icons/openapi.svg",
    "mono": false,
    "tools": [
      {
        "name": "validate_spec",
        "description": "只读解析并校验本地 OpenAPI 3.x / Swagger 2.0（JSON 或 YAML）规范：检测必填元数据、HTTP 方法、重复 operationId、断裂的本地 $ref 引用及缺失路径参数声明。",
        "readOnly": true
      },
      {
        "name": "list_endpoints",
        "description": "只读列出并搜索 OpenAPI 规范中的所有接口端点、方法、标签、鉴权要求、参数与响应状态码。",
        "readOnly": true
      },
      {
        "name": "diff_specs",
        "description": "只读对比两个版本的 OpenAPI / Swagger 规范文件，精准识别破坏性变更（删端点、新增必填入参、放宽/收窄类型、删响应字段、删枚举值、新增强制鉴权）与兼容变更。",
        "readOnly": true
      },
      {
        "name": "audit_spec_quality",
        "description": "只读体检 OpenAPI 规范的鉴权覆盖、文档完整度（summary/description/operationId/tags）、错误响应规范与未引用 Schema，并输出治理评分（0~100）。",
        "readOnly": true
      }
    ],
    "slots": [
      {
        "slot": "right_panel",
        "id": "panel",
        "title": "OpenAPI 契约治理",
        "description": "纯本地校验 OpenAPI/Swagger（JSON/YAML）、检测 Breaking Changes 与鉴权文档覆盖体检"
      }
    ],
    "skills": [
      {
        "name": "openapi-contract-governance",
        "description": "指导智能体在 API 设计、修改或发版前完成 OpenAPI 规范校验、两版本破坏性变更比对与鉴权文档覆盖检查。"
      }
    ],
    "themes": [],
    "nameEn": "OpenAPI Contract Audit",
    "descriptionEn": "Zero-dependency offline OpenAPI 3.x / Swagger 2.0 linter (JSON & built-in YAML parser): validates $ref structure, searches endpoints, detects breaking changes, and scores auth/doc coverage.",
    "runtimeRequirementsEn": [
      "Zero external dependencies — runs locally offline out of the box."
    ],
    "author": "Reeve Official",
    "addedAt": "2026-11-30T20:03:58+08:00"
  },
  {
    "id": "graphql",
    "name": "GraphQL 契约与查询调试",
    "version": "1.0.0",
    "reeveVersion": ">=0.1.020",
    "contractVersion": 1,
    "kind": "worker",
    "category": "接口调试",
    "tags": [
      "graphql",
      "sdl",
      "schema",
      "introspection",
      "breaking-changes",
      "query"
    ],
    "description": "零外部依赖的 GraphQL SDL 静态解析、两版本 Schema Breaking Change 检测以及远端 Introspection 与严格只读 Query 调试插件（硬拦截 mutation 与 subscription 保障只读门禁）。",
    "permissions": [
      "fs:project-read",
      "network:graphql"
    ],
    "permissionRisk": "medium",
    "sha256": "f1344bc74e6306abf2811b773e0433cec0a56823ed72bea20edffd8b6e28db95",
    "runtimeRequirements": [
      "本地 SDL 解析与比对开箱即用；远端调试需配置 GRAPHQL_ENDPOINT（可选 GRAPHQL_AUTH_TOKEN）"
    ],
    "featured": false,
    "icon": "/assets/plugin-icons/graphql.svg",
    "mono": false,
    "tools": [
      {
        "name": "parse_schema",
        "description": "只读解析项目内本地 .graphql / .gql SDL 文件（或目录内全部 SDL 文件），提取 Query/Mutation/Subscription、类型、字段、参数、枚举、联合与未定义类型引用告警。",
        "readOnly": true
      },
      {
        "name": "diff_schemas",
        "description": "只读对比两个本地 GraphQL SDL 文件（或目录），精准识别破坏性变更（删除类型/字段/参数/枚举值/联合体成员、新增非空无默认参数或输入字段、变更类型签名等）。",
        "readOnly": true
      },
      {
        "name": "introspect_endpoint",
        "description": "只读向环境变量 GRAPHQL_ENDPOINT 指向的 GraphQL 服务发送标准 Introspection 自省查询，返回根操作类型、自定义对象/输入/枚举列表与字段摘要。",
        "readOnly": true
      },
      {
        "name": "run_query",
        "description": "只读向 GRAPHQL_ENDPOINT 发送严格受控的 GraphQL query 查询（词法级硬拦截所有 mutation 与 subscription，并对返回结果中的敏感字段脱敏）。",
        "readOnly": true
      }
    ],
    "slots": [
      {
        "slot": "right_panel",
        "id": "panel",
        "title": "GraphQL 契约调试",
        "description": "解析本地 GraphQL SDL、检测 Schema Breaking Changes 及安全执行只读 Query"
      }
    ],
    "skills": [
      {
        "name": "graphql-contract-governance",
        "description": "指导智能体进行本地 GraphQL SDL 结构审查、Schema 破坏性变更检测及远端只读 Introspection / Query 调试。"
      }
    ],
    "themes": [],
    "nameEn": "GraphQL Schema & Query",
    "descriptionEn": "Zero-dependency offline GraphQL SDL parser, two-version breaking-change detector, remote Introspection, and strict read-only Query debugger (hard-blocking mutations/subscriptions).",
    "runtimeRequirementsEn": [
      "Zero external dependencies; configure GRAPHQL_ENDPOINT, GRAPHQL_AUTH_TOKEN when connecting remotely."
    ],
    "author": "Reeve Official",
    "addedAt": "2026-11-30T20:03:58+08:00"
  },
  {
    "id": "grpc",
    "name": "gRPC 与 Protobuf 契约治理",
    "version": "1.0.0",
    "reeveVersion": ">=0.1.020",
    "contractVersion": 1,
    "kind": "worker",
    "category": "接口调试",
    "tags": [
      "grpc",
      "protobuf",
      "proto",
      "rpc",
      "breaking-changes",
      "grpcurl"
    ],
    "description": "零外部依赖纯本地 .proto（proto2/proto3）解析、Service/RPC/Message/Enum 清单提取、向后兼容性 Breaking Change 检测，以及可选本机 grpcurl（execFile）只读反射探测插件。",
    "permissions": [
      "fs:project-read",
      "process:grpcurl"
    ],
    "permissionRisk": "high",
    "sha256": "32fae8a1219adab7e257e605694518305c76b5c960732ca41d6ce384024670e5",
    "runtimeRequirements": [
      "本地 .proto 解析与兼容性检测开箱即用；远端反射探测需本机安装 grpcurl"
    ],
    "featured": false,
    "icon": "/assets/plugin-icons/grpc.svg",
    "mono": true,
    "tools": [
      {
        "name": "parse_protos",
        "description": "只读解析项目内单个 .proto 文件或目录中全部 proto2/proto3 定义，提取 package、Service/RPC、Message（含嵌套与 oneof/map/reserved）、Enum 及重复字段编号/保留冲突等结构问题。",
        "readOnly": true
      },
      {
        "name": "list_services",
        "description": "只读列出并搜索项目内全部 gRPC Service 与 RPC 方法签名（含 unary / client_streaming / server_streaming / bidi_streaming 模式及请求/响应类型）。",
        "readOnly": true
      },
      {
        "name": "check_breaking_changes",
        "description": "只读对比两个版本的 .proto 文件或目录，精准检测 Protobuf 线协议与源码向后不兼容变更（删字段/字段编号改类型/改名/改 repeated、删枚举值、删服务或 RPC、改流式签名或入参出参类型）。",
        "readOnly": true
      },
      {
        "name": "reflect_endpoint",
        "description": "只读调用本机 grpcurl（execFile 参数数组，禁止 shell 拼接）对支持 Server Reflection 的 gRPC 服务执行 list 或 describe 反射探测；未安装 grpcurl 时给出明确提示。",
        "readOnly": true
      }
    ],
    "slots": [
      {
        "slot": "right_panel",
        "id": "panel",
        "title": "gRPC / Protobuf",
        "description": "解析 .proto 定义、检测 Protobuf Breaking Changes 及本机 grpcurl 反射探测"
      }
    ],
    "skills": [
      {
        "name": "grpc-proto-governance",
        "description": "指导智能体审查 .proto 契约、检测 Protobuf 线协议 Breaking Changes 及安全使用本机 grpcurl 只读反射。"
      }
    ],
    "themes": [],
    "nameEn": "gRPC & Protobuf Audit",
    "descriptionEn": "Zero-dependency local .proto (proto2/proto3) parser extracting Service/RPC/Message/Enum inventories, backward-compatibility breaking-change checks, and optional read-only grpcurl reflection.",
    "runtimeRequirementsEn": [
      "Zero dependencies for local .proto analysis; optional local grpcurl CLI for remote reflection."
    ],
    "author": "Reeve Official",
    "addedAt": "2026-11-30T20:03:58+08:00"
  },
  {
    "id": "db-migrations",
    "name": "数据库迁移安全审计",
    "version": "1.0.0",
    "reeveVersion": ">=0.1.020",
    "contractVersion": 1,
    "kind": "worker",
    "category": "质量保障",
    "tags": [
      "migrations",
      "sql",
      "ddl",
      "prisma",
      "drizzle",
      "goose",
      "flyway",
      "alembic",
      "audit"
    ],
    "description": "100% 只读零外部依赖的本地数据库迁移审计插件：自动识别 Prisma / Drizzle / Goose / Flyway / Alembic / TypeORM / Knex / SQL 迁移目录，检测高危锁表与破坏性 DDL、版本序号冲突及回滚脚本覆盖率。",
    "permissions": [
      "fs:project-read"
    ],
    "permissionRisk": "low",
    "sha256": "9362452003ebc72d4f03b47388528dc2b6d233fbb5fa6cbe4a25a9e6b45a5cc7",
    "runtimeRequirements": [
      "开箱即用（零外部依赖，100% 纯本地离线只读审计）"
    ],
    "featured": true,
    "icon": "/assets/plugin-icons/db-migrations.svg",
    "mono": false,
    "tools": [
      {
        "name": "discover_migrations",
        "description": "只读扫描项目工作区，自动识别 Prisma / Drizzle / Goose / Flyway / Alembic / TypeORM / Knex / SQL 迁移目录与版本文件清单。",
        "readOnly": true
      },
      {
        "name": "audit_ddl_safety",
        "description": "只读审计迁移脚本中的高危锁表与破坏性 DDL/DML（无 CONCURRENTLY 建删索引、DROP TABLE/COLUMN、TRUNCATE、无默认值 ADD COLUMN NOT NULL、ALTER COLUMN TYPE、无 WHERE 全表 UPDATE/DELETE、RENAME 及未加 NOT VALID 约束）。",
        "readOnly": true
      },
      {
        "name": "check_migration_sequence",
        "description": "只读校验数据库迁移版本序号一致性：检测重复版本号、命名格式混用以及 Alembic down_revision 分叉/断链问题。",
        "readOnly": true
      },
      {
        "name": "check_rollback_coverage",
        "description": "只读统计各迁移框架的回滚脚本覆盖率（up/down 配对、Goose Down 块、Flyway U 脚本、Alembic downgrade、TypeORM/Knex down 方法），并标注高危缺回滚迁移。",
        "readOnly": true
      }
    ],
    "slots": [
      {
        "slot": "right_panel",
        "id": "panel",
        "title": "迁移安全审计",
        "description": "离线审计 SQL/ORM 迁移的高危锁表 DDL、版本序号冲突与回滚覆盖率"
      }
    ],
    "skills": [
      {
        "name": "db-migration-safety-audit",
        "description": "指导智能体在合入或发布数据库迁移前执行零停机 DDL 锁表审计、版本号冲突检查与回滚就绪度评估。"
      }
    ],
    "themes": [],
    "nameEn": "DB Migration Safety Audit",
    "descriptionEn": "100% read-only offline migration auditor auto-detecting Prisma, Drizzle, Goose, Flyway, Alembic, TypeORM, Knex, and SQL folders to flag locking/destructive DDL, version collisions, and rollback gaps.",
    "runtimeRequirementsEn": [
      "Zero external dependencies — runs locally offline out of the box."
    ],
    "author": "Reeve Official",
    "addedAt": "2026-11-30T20:03:58+08:00",
    "configSchema": {
      "summary": "自定义数据库迁移审计的默认 SQL 方言与是否启用严格锁表 DDL 告警级别",
      "fields": [
        {
          "key": "defaultDialect",
          "label": "默认数据库方言",
          "description": "用于针对性适配并发索引与锁表建议（SQLite 下自动跳过 CONCURRENTLY 提示）",
          "type": "select",
          "required": false,
          "default": "auto"
        },
        {
          "key": "strictLockChecks",
          "label": "启用严格锁表检查",
          "description": "开启时将无 CONCURRENTLY 建/删索引标为高危；关闭时降级为中危提示（破坏性删表/清表仍拦截）",
          "type": "boolean",
          "required": false,
          "default": true
        }
      ]
    }
  },
  {
    "id": "firebase",
    "name": "Firebase 移动与后端连接",
    "version": "1.0.0",
    "reeveVersion": ">=0.1.020",
    "contractVersion": 1,
    "kind": "worker",
    "category": "移动开发",
    "tags": [
      "firebase",
      "firestore",
      "hosting",
      "remote-config",
      "mobile"
    ],
    "description": "自动识别本地 firebase.json 与 .firebaserc（经 lstat/realpath 防符号链接越界），零依赖接入 Firebase REST API，提供项目与本地配置自检、Firestore 只读文档/集合查询、Hosting 站点与发布版本查询、Remote Config 模板拉取以及 Auth 用户概览能力。",
    "permissions": [
      "network:firebase",
      "fs:project-read",
      "fs:user-credentials"
    ],
    "permissionRisk": "high",
    "sha256": "f05752921c58c62babc7b281e97b6dad7150b6b586d98dea175c9789bcc3937f",
    "runtimeRequirements": [
      "本地配置自检开箱即用；云端查询需配置 FIREBASE_ACCESS_TOKEN 或 Service Account（FIREBASE_SERVICE_ACCOUNT_JSON / GOOGLE_APPLICATION_CREDENTIALS）"
    ],
    "featured": true,
    "icon": "/assets/plugin-icons/firebase.svg",
    "mono": false,
    "tools": [
      {
        "name": "inspect_local_config",
        "description": "离线自检当前项目根目录下的 firebase.json 与 .firebaserc 配置（经 lstat/realpath 严防符号链接越界），输出默认项目、别名、Firestore/Hosting/Functions/Emulators 模块摘要及健康诊断建议。",
        "readOnly": true
      },
      {
        "name": "get_project_overview",
        "description": "结合本地配置与 Firebase Management API 获取云端项目详情、iOS/Android/Web 应用清单及鉴权就绪状态。",
        "readOnly": true
      },
      {
        "name": "query_firestore",
        "description": "通过 Firestore REST API v1 只读查询单个文档或分页列出指定集合下的文档，自动将 Firestore 字段解包为可读 JSON 并对敏感字段脱敏。",
        "readOnly": true
      },
      {
        "name": "list_hosting_releases",
        "description": "通过 Firebase Hosting API 查询项目下的站点清单与指定站点的最近发布版本（Releases）、版本状态与上线文件数。",
        "readOnly": true
      },
      {
        "name": "get_remote_config",
        "description": "拉取 Firebase Remote Config 当前生效模板，返回版本号、条件规则、参数分组与参数键摘要（对敏感键名自动脱敏）。",
        "readOnly": true
      },
      {
        "name": "list_auth_users",
        "description": "通过 Firebase Auth（Identity Toolkit API）只读查询项目用户列表或按邮箱定向查找用户元数据，严格剥离密码哈希与 Refresh Token。",
        "readOnly": true
      }
    ],
    "slots": [
      {
        "slot": "right_panel",
        "id": "panel",
        "title": "Firebase 连接",
        "description": "识别本地 firebase.json / .firebaserc 配置并只读巡检 Firestore、Hosting、Remote Config 与 Auth 概览"
      }
    ],
    "skills": [
      {
        "name": "firebase-mobile-diagnostics",
        "description": "指导智能体结合本地 firebase.json/.firebaserc 与云端 REST API 只读排查移动端 Firebase 后端配置、Firestore 数据、Hosting 发布与 Remote Config。"
      }
    ],
    "themes": [],
    "nameEn": "Firebase Backend & Mobile",
    "descriptionEn": "Auto-detects local firebase.json & .firebaserc (symlink-safe) and connects via REST API for project checks, read-only Firestore queries, Hosting releases, Remote Config, and Auth overviews.",
    "runtimeRequirementsEn": [
      "Zero external dependencies; configure FIREBASE_ACCESS_TOKEN, FIREBASE_SERVICE_ACCOUNT_JSON, GOOGLE_APPLICATION_CREDENTIALS when connecting remotely."
    ],
    "author": "Reeve Official",
    "addedAt": "2026-11-30T20:03:58+08:00",
    "auth": {
      "summary": "通过 Firebase CLI 浏览器一键授权，或保存项目 ID 与访问凭据",
      "docsUrl": "https://firebase.google.com/docs/reference/rest",
      "defaultMethod": "firebase",
      "methods": [
        {
          "type": "cli_session",
          "id": "firebase",
          "label": "Firebase CLI 浏览器授权",
          "provider": "firebase",
          "fieldsCount": 1,
          "envNames": [
            "FIREBASE_PROJECT_ID"
          ]
        },
        {
          "type": "token",
          "id": "api-token",
          "label": "令牌 / 服务账号连接",
          "fieldsCount": 4,
          "envNames": [
            "FIREBASE_ACCESS_TOKEN",
            "FIREBASE_SERVICE_ACCOUNT_JSON",
            "GOOGLE_APPLICATION_CREDENTIALS",
            "FIREBASE_PROJECT_ID"
          ]
        }
      ]
    }
  },
  {
    "id": "app-store-connect",
    "name": "App Store Connect 连接",
    "version": "1.0.0",
    "reeveVersion": ">=0.1.020",
    "contractVersion": 1,
    "kind": "worker",
    "category": "移动开发",
    "tags": [
      "app-store-connect",
      "ios",
      "testflight",
      "apple",
      "mobile"
    ],
    "description": "零依赖原生 node:crypto ES256 JWT（P-256 .p8 私钥签名）接入 App Store Connect API v1，提供 Apps 列表、Builds 与 TestFlight 处理状态、App Store 版本审核状态、Beta 测试组概览以及受控构建下线能力。",
    "permissions": [
      "network:app-store-connect",
      "fs:user-credentials"
    ],
    "permissionRisk": "high",
    "sha256": "219875b2bf96ef9028efc78be1d319b501063bb80f7f9d4fd8b96965c3d81b33",
    "runtimeRequirements": [
      "需配置 APP_STORE_CONNECT_ISSUER_ID、APP_STORE_CONNECT_KEY_ID 与 P-256 .p8 私钥（APP_STORE_CONNECT_PRIVATE_KEY / _BASE64 / _PATH）"
    ],
    "featured": true,
    "icon": "/assets/plugin-icons/app-store-connect.svg",
    "mono": false,
    "tools": [
      {
        "name": "check_auth_status",
        "description": "离线检查 App Store Connect API 凭据配置完整性（Issuer ID、Key ID、P-256 .p8 私钥可解析性与本地 ES256 签名自检，绝不输出私钥或 JWT 原文）。",
        "readOnly": true
      },
      {
        "name": "list_apps",
        "description": "列出当前 App Store Connect 账号下的 iOS/macOS/tvOS/visionOS 应用列表，支持按 Bundle ID、SKU 或名称过滤。",
        "readOnly": true
      },
      {
        "name": "list_builds",
        "description": "查询指定应用或账号下的 Builds 构建列表与 TestFlight 处理状态（PROCESSING/FAILED/INVALID/VALID）、营销版本号、内外测分发状态与过期状态。",
        "readOnly": true
      },
      {
        "name": "get_build_beta_detail",
        "description": "查询单个 Build 的详细信息、TestFlight 内外测分发状态（internalBuildState / externalBuildState）、加密合规声明与关联测试组。",
        "readOnly": true
      },
      {
        "name": "list_app_store_versions",
        "description": "查询指定应用的 App Store 版本列表与审核状态（如 PREPARE_FOR_SUBMISSION、WAITING_FOR_REVIEW、IN_REVIEW、READY_FOR_SALE、REJECTED 等）。",
        "readOnly": true
      },
      {
        "name": "list_beta_groups",
        "description": "查询 TestFlight Beta 测试组概览（区分内部测试组与外部测试组、公开邀请链接状态及人数上限）。",
        "readOnly": true
      },
      {
        "name": "expire_build",
        "description": "受控将指定 TestFlight Build 标记为已过期（expired: true），用于紧急下线存在严重缺陷的测试构建。",
        "readOnly": false
      }
    ],
    "slots": [
      {
        "slot": "right_panel",
        "id": "panel",
        "title": "App Store Connect",
        "description": "基于原生 ES256 JWT 监控 iOS/macOS 应用、TestFlight 构建处理状态与 App Store 审核进度"
      }
    ],
    "skills": [
      {
        "name": "app-store-connect-release-ops",
        "description": "指导智能体通过 App Store Connect API 排查 TestFlight 构建处理状态、App Store 审核进度与 Beta 测试组分发问题。"
      }
    ],
    "themes": [],
    "nameEn": "App Store Connect",
    "descriptionEn": "Zero-dependency native node:crypto ES256 JWT (.p8 key) client for App Store Connect API v1: Apps list, Builds & TestFlight status, App Store review states, Beta groups, and controlled build expiry.",
    "runtimeRequirementsEn": [
      "Requires environment variable(s): APP_STORE_CONNECT_ISSUER_ID, APP_STORE_CONNECT_KEY_ID, APP_STORE_CONNECT_PRIVATE_KEY (or project config)."
    ],
    "author": "Reeve Official",
    "addedAt": "2026-11-30T20:03:58+08:00"
  },
  {
    "id": "google-play",
    "name": "Google Play 发布连接",
    "version": "1.0.0",
    "reeveVersion": ">=0.1.020",
    "contractVersion": 1,
    "kind": "worker",
    "category": "移动开发",
    "tags": [
      "google-play",
      "android",
      "aab",
      "release",
      "mobile"
    ],
    "description": "零依赖原生 node:crypto Service Account RS256 JWT 换取 OAuth2 Access Token（内存缓存）接入 Android Publisher API v3，提供发布轨道状态查询、版本号与版本码聚合检查、App Bundles 检查、编辑态只读巡检与受控灰度暂停能力。",
    "permissions": [
      "network:google-play",
      "fs:user-credentials"
    ],
    "permissionRisk": "high",
    "sha256": "f0566b27a681cc681f6a3b62e046321f37ebc29fbadecd69f7c40a2d771dc1a4",
    "runtimeRequirements": [
      "需配置 Google Play Service Account（GOOGLE_PLAY_SERVICE_ACCOUNT_JSON / _PATH / GOOGLE_APPLICATION_CREDENTIALS）与 Android 包名 GOOGLE_PLAY_PACKAGE_NAME"
    ],
    "featured": true,
    "icon": "/assets/plugin-icons/google-play.svg",
    "mono": false,
    "tools": [
      {
        "name": "check_service_account",
        "description": "离线检查 Google Play Service Account 凭据完整性（client_email、RSA 私钥可解析性与本地 RS256 签名自检、默认 packageName 与内存缓存状态，绝不泄露私钥或 Access Token）。",
        "readOnly": true
      },
      {
        "name": "list_tracks",
        "description": "在只读临时 Edit 事务内查询应用的发布轨道（internal/alpha/beta/production 及自定义轨道）状态、版本号、灰度比例与发布说明，完成后自动销毁临时 Edit（零提交）。",
        "readOnly": true
      },
      {
        "name": "get_track",
        "description": "查询指定发布轨道（如 internal、alpha、beta、production）的详细发布记录与版本码清单（自动创建并清理只读临时 Edit）。",
        "readOnly": true
      },
      {
        "name": "inspect_version_codes",
        "description": "聚合扫描应用全部发布轨道中的版本名与 versionCode，计算最高 versionCode、下一个建议递增版本号并标出正在灰度或已暂停的轨道。",
        "readOnly": true
      },
      {
        "name": "list_bundles",
        "description": "通过只读临时 Edit 查询当前已上传的 Android App Bundles（.aab）清单及 SHA-256 / SHA-1 摘要信息。",
        "readOnly": true
      },
      {
        "name": "inspect_edit_overview",
        "description": "执行一次完整的 Google Play 编辑态只读巡检：同步读取应用详情（details）、全轨道发布状态与已上传 Bundles 汇总，结束后强制清理临时 Edit（不提交任何变更）。",
        "readOnly": true
      },
      {
        "name": "halt_track_release",
        "description": "受控暂停（halted）指定轨道上正在灰度推送（inProgress）的版本发布并提交 Edit，用于线上紧急止损；执行异常时自动销毁 Edit 回滚。",
        "readOnly": false
      }
    ],
    "slots": [
      {
        "slot": "right_panel",
        "id": "panel",
        "title": "Google Play",
        "description": "基于原生 Service Account RS256 OAuth2 监控 Android 应用发布轨道、版本码与 App Bundles 状态"
      }
    ],
    "skills": [
      {
        "name": "google-play-release-ops",
        "description": "指导智能体安全排查 Google Play 各轨道发布状态、versionCode 冲突、App Bundles 完整性与紧急灰度止损流程。"
      }
    ],
    "themes": [],
    "nameEn": "Google Play Console",
    "descriptionEn": "Zero-dependency Service Account RS256 JWT client for Android Publisher API v3: release tracks, versionCode checks, App Bundles, read-only edit audits, and controlled staged-rollout halt.",
    "runtimeRequirementsEn": [
      "Requires environment variable(s): GOOGLE_PLAY_SERVICE_ACCOUNT_JSON, GOOGLE_APPLICATION_CREDENTIALS, GOOGLE_PLAY_PACKAGE_NAME (or project config)."
    ],
    "author": "Reeve Official",
    "addedAt": "2026-11-30T20:03:58+08:00"
  },
  {
    "id": "expo-eas",
    "name": "Expo 与 EAS 构建连接",
    "version": "1.0.0",
    "reeveVersion": ">=0.1.020",
    "contractVersion": 1,
    "kind": "worker",
    "category": "移动开发",
    "tags": [
      "expo",
      "eas",
      "react-native",
      "ota-update",
      "mobile"
    ],
    "description": "零依赖检查本地 eas.json 与 app.json 配置健康度（经 lstat/realpath 严防符号链接越界），结合 Expo GraphQL API 与本机 eas CLI（execFile），提供 Builds 构建列表与详情、EAS Update 渠道与分支状态、Submit 提审记录及受控云端构建能力。",
    "permissions": [
      "network:expo",
      "fs:project-read",
      "process:eas"
    ],
    "permissionRisk": "high",
    "sha256": "9800e0639e81a756bcd03a779ce071fdbf8fe46eb084e3872ff97332407ea57d",
    "runtimeRequirements": [
      "本地 eas.json / app.json 健康检查开箱即用；云端查询需配置 EXPO_TOKEN 或本机安装并登录 eas CLI"
    ],
    "featured": true,
    "icon": "/assets/plugin-icons/expo-eas.svg",
    "mono": true,
    "tools": [
      {
        "name": "inspect_local_config",
        "description": "离线检查当前项目根目录的 eas.json、app.json（及 package.json Expo SDK 版本）配置健康状态（经 lstat/realpath 阻断符号链接），输出 projectId、Bundle/Package 标识、构建 Profiles、脱敏环境变量键名与配置一致性告警。",
        "readOnly": true
      },
      {
        "name": "list_builds",
        "description": "查询 Expo/EAS 构建列表，支持按平台（ios/android/all）、构建状态与 Profile 过滤；配置 EXPO_TOKEN 时直连 Expo API，亦可安全通过本机 eas CLI（execFile）获取。",
        "readOnly": true
      },
      {
        "name": "get_build",
        "description": "获取单个 EAS Build 的详细信息，包括状态、App 版本/Build 号、渠道、产物元信息、日志地址与脱敏后的失败错误摘要。",
        "readOnly": true
      },
      {
        "name": "list_update_channels",
        "description": "查询 EAS Update 渠道（Channels）与分支（Branches）映射关系及最新 OTA Update 发布组信息（runtimeVersion、平台、消息与发布时间）。",
        "readOnly": true
      },
      {
        "name": "list_submissions",
        "description": "查询 EAS Submit 应用商店提审记录（iOS App Store / Android Google Play 提审状态、关联 Build、提交时间与脱敏错误详情）。",
        "readOnly": true
      },
      {
        "name": "trigger_build",
        "description": "通过受控本机 eas CLI（execFile，--non-interactive --no-wait --json）触发指定平台与 Profile 的云端构建任务。",
        "readOnly": false
      }
    ],
    "slots": [
      {
        "slot": "right_panel",
        "id": "panel",
        "title": "Expo / EAS",
        "description": "检查本地 eas.json / app.json 健康度并监控 EAS Builds、Update 渠道与 Submit 提审状态"
      }
    ],
    "skills": [
      {
        "name": "expo-eas-mobile-workflow",
        "description": "指导智能体排查 Expo/EAS 本地配置健康度、云端构建失败、EAS Update 渠道分支漂移与商店提审异常。"
      }
    ],
    "themes": [],
    "nameEn": "Expo & EAS Builds",
    "descriptionEn": "Offline eas.json & app.json health checks combined with Expo GraphQL API and local eas CLI for Builds inspection, EAS Update channels/branches, Submit history, and controlled cloud builds.",
    "runtimeRequirementsEn": [
      "Zero external dependencies; configure EXPO_TOKEN when connecting remotely."
    ],
    "author": "Reeve Official",
    "addedAt": "2026-11-30T20:03:58+08:00",
    "auth": {
      "summary": "优先加密托管 Expo Access Token；亦可检测本机 EAS CLI 登录态并查看终端登录指引",
      "docsUrl": "https://docs.expo.dev/accounts/programmatic-access/",
      "defaultMethod": "api-token",
      "methods": [
        {
          "type": "cli_session",
          "id": "eas",
          "label": "本机 EAS CLI 登录态检测",
          "provider": "eas",
          "fieldsCount": 1,
          "envNames": [
            "EXPO_PROJECT_ID"
          ]
        },
        {
          "type": "token",
          "id": "api-token",
          "label": "Expo Token 连接",
          "fieldsCount": 2,
          "envNames": [
            "EXPO_TOKEN",
            "EXPO_PROJECT_ID"
          ]
        }
      ]
    }
  },
  {
    "id": "blue-gradient-theme",
    "name": "蔚蓝渐变",
    "version": "1.1.0",
    "reeveVersion": ">=0.1.020",
    "contractVersion": 1,
    "kind": "theme",
    "category": "主题皮肤",
    "tags": [
      "theme",
      "skin",
      "appearance",
      "blue-gradient-theme"
    ],
    "description": "通透清澈的晴空天蓝渐变主题，支持浅色晨雾与深色星空靛蓝双模式及悬浮玻璃侧栏。",
    "permissions": [],
    "permissionRisk": "low",
    "sha256": "c2ec9cc245269583622ae9e811c1774ebb1f2a287fd734ffeddf6fc58618d65c",
    "runtimeRequirements": [],
    "featured": true,
    "icon": "/assets/plugin-icons/blue-gradient-theme.svg",
    "mono": false,
    "tools": [],
    "slots": [],
    "skills": [],
    "themes": [
      {
        "id": "azure-breeze",
        "name": "晴空蔚蓝",
        "accentDark": "#3B82F6",
        "accentLight": "#2563EB"
      }
    ],
    "nameEn": "Azure Sky Gradient",
    "descriptionEn": "Crisp sky-blue gradient theme pairing morning-mist light surfaces with deep indigo night glass and a floating translucent sidebar.",
    "runtimeRequirementsEn": [],
    "author": "Reeve Official",
    "addedAt": "2026-11-24T13:09:57+08:00"
  },
  {
    "id": "ocean-teal-theme",
    "name": "碧海青澜",
    "version": "1.0.0",
    "reeveVersion": ">=0.1.020",
    "contractVersion": 1,
    "kind": "theme",
    "category": "主题皮肤",
    "tags": [
      "theme",
      "skin",
      "appearance",
      "ocean-teal-theme"
    ],
    "description": "清冽海盐青调渐变主题，结合深海琉璃微光，呈现舒展透亮的专注空间。",
    "permissions": [],
    "permissionRisk": "low",
    "sha256": "3e48d39ad6dc57dc6223d5e43ba5368156dece3455a1a8b348849b26e1d78e6f",
    "runtimeRequirements": [],
    "featured": false,
    "icon": "/assets/plugin-icons/ocean-teal-theme.svg",
    "mono": false,
    "tools": [],
    "slots": [],
    "skills": [],
    "themes": [
      {
        "id": "ocean-teal",
        "name": "碧海青澜",
        "accentDark": "#22D3EE",
        "accentLight": "#0891B2"
      }
    ],
    "nameEn": "Ocean Teal Glass",
    "descriptionEn": "Cool sea-salt teal gradient with deep-water specular shimmer crafted for calm, focused engineering sessions.",
    "runtimeRequirementsEn": [],
    "author": "Reeve Official",
    "addedAt": "2026-11-24T13:09:57+08:00"
  },
  {
    "id": "aurora-mint-theme",
    "name": "极光翠雾",
    "version": "1.0.0",
    "reeveVersion": ">=0.1.020",
    "contractVersion": 1,
    "kind": "theme",
    "category": "主题皮肤",
    "tags": [
      "theme",
      "skin",
      "appearance",
      "aurora-mint-theme"
    ],
    "description": "柔和护眼的极光松青渐变主题，兼顾长时间编码与写作的清新呼吸感。",
    "permissions": [],
    "permissionRisk": "low",
    "sha256": "fa91fb7535eeb4df8020438650b53f157532184f408a85ab7e0e9bfc6a5c1613",
    "runtimeRequirements": [],
    "featured": false,
    "icon": "/assets/plugin-icons/aurora-mint-theme.svg",
    "mono": false,
    "tools": [],
    "slots": [],
    "skills": [],
    "themes": [
      {
        "id": "aurora-mint",
        "name": "极光松青",
        "accentDark": "#34D399",
        "accentLight": "#0F8A61"
      }
    ],
    "nameEn": "Aurora Mint Mist",
    "descriptionEn": "Eye-friendly pine-mint gradient designed for long coding and writing sessions with gentle contrast.",
    "runtimeRequirementsEn": [],
    "author": "Reeve Official",
    "addedAt": "2026-11-24T13:09:57+08:00"
  },
  {
    "id": "sunset-amber-theme",
    "name": "落日鎏金",
    "version": "1.0.0",
    "reeveVersion": ">=0.1.020",
    "contractVersion": 1,
    "kind": "theme",
    "category": "主题皮肤",
    "tags": [
      "theme",
      "skin",
      "appearance",
      "sunset-amber-theme"
    ],
    "description": "温润暖杏与暮色琥珀渐变主题，带来纸感阅读的柔和暖意。",
    "permissions": [],
    "permissionRisk": "low",
    "sha256": "c610a2b3b31680f89d610f0cfeb1120fc22ae7952619abd06c2ed39a47b67cbf",
    "runtimeRequirements": [],
    "featured": false,
    "icon": "/assets/plugin-icons/sunset-amber-theme.svg",
    "mono": false,
    "tools": [],
    "slots": [],
    "skills": [],
    "themes": [
      {
        "id": "sunset-amber",
        "name": "暖杏落霞",
        "accentDark": "#F59E0B",
        "accentLight": "#C2610C"
      }
    ],
    "nameEn": "Sunset Amber Gold",
    "descriptionEn": "Warm apricot and twilight amber gradient offering soft, paper-like warmth across light and dark modes.",
    "runtimeRequirementsEn": [],
    "author": "Reeve Official",
    "addedAt": "2026-11-24T13:09:57+08:00"
  },
  {
    "id": "sakura-rose-theme",
    "name": "绯樱晨露",
    "version": "1.0.0",
    "reeveVersion": ">=0.1.020",
    "contractVersion": 1,
    "kind": "theme",
    "category": "主题皮肤",
    "tags": [
      "theme",
      "skin",
      "appearance",
      "sakura-rose-theme"
    ],
    "description": "柔和玫樱渐层主题，轻盈晨雾粉与低饱和暮玫瑰调让灵感空间更具情绪表达。",
    "permissions": [],
    "permissionRisk": "low",
    "sha256": "3efec1105a0a9d32436ad00e93ecf4021c28e48c1eea6cd36e71513a9771e13d",
    "runtimeRequirements": [],
    "featured": false,
    "icon": "/assets/plugin-icons/sakura-rose-theme.svg",
    "mono": false,
    "tools": [],
    "slots": [],
    "skills": [],
    "themes": [
      {
        "id": "sakura-rose",
        "name": "绯樱粉雾",
        "accentDark": "#F472B6",
        "accentLight": "#C8286B"
      }
    ],
    "nameEn": "Sakura Morning Rose",
    "descriptionEn": "Delicate rose-blossom gradient combining airy morning pink with muted dusk rose accents.",
    "runtimeRequirementsEn": [],
    "author": "Reeve Official",
    "addedAt": "2026-11-24T13:09:57+08:00"
  },
  {
    "id": "twilight-violet-theme",
    "name": "暮光星紫",
    "version": "1.0.0",
    "reeveVersion": ">=0.1.020",
    "contractVersion": 1,
    "kind": "theme",
    "category": "主题皮肤",
    "tags": [
      "theme",
      "skin",
      "appearance",
      "twilight-violet-theme"
    ],
    "description": "克制静谧的暮光薰衣紫渐变主题，兼顾夜间深邃星空紫与日间丁香浅雾质感。",
    "permissions": [],
    "permissionRisk": "low",
    "sha256": "aa6a6578a8aaaabc2b98d50af717f6c443b1fea743dec2d7ce0e51f75eacf19f",
    "runtimeRequirements": [],
    "featured": false,
    "icon": "/assets/plugin-icons/twilight-violet-theme.svg",
    "mono": false,
    "tools": [],
    "slots": [],
    "skills": [],
    "themes": [
      {
        "id": "twilight-violet",
        "name": "暮光薰衣",
        "accentDark": "#A78BFA",
        "accentLight": "#6D28D9"
      }
    ],
    "nameEn": "Twilight Starlight Violet",
    "descriptionEn": "Restrained lavender-violet gradient balancing deep starlight dark surfaces with soft lilac daylight mist.",
    "runtimeRequirementsEn": [],
    "author": "Reeve Official",
    "addedAt": "2026-11-24T13:09:57+08:00"
  },
  {
    "id": "aide-connectors",
    "name": "Aide 个人连接器",
    "version": "1.0.0",
    "reeveVersion": ">=0.1.050",
    "contractVersion": 1,
    "kind": "worker",
    "category": "消息通知",
    "tags": [
      "aide",
      "rss",
      "calendar",
      "ics",
      "telegram",
      "webhook",
      "email"
    ],
    "description": "面向 Cloud Aide 的个人外部信息流连接器：支持 RSS/Atom 订阅解析、iCalendar (.ics) 日历日程提取、Telegram 机器人消息发送，以及 GitHub/CI、Slack、飞书、邮件与通用 Webhook 签名校验。",
    "permissions": [
      "network:rss",
      "network:calendar",
      "network:telegram"
    ],
    "permissionRisk": "medium",
    "sha256": "9ba33ae884483218df591eca93fa3d2500ad37859f7ef4977b4beb0315995f70",
    "runtimeRequirements": [],
    "featured": true,
    "icon": "/assets/plugin-icons/aide-connectors.svg",
    "mono": true,
    "tools": [
      {
        "name": "parse_rss",
        "description": "解析 RSS 2.0 或 Atom 1.0 订阅内容（可直接传入 xml 文本，或传入 https url 拉取解析）。",
        "readOnly": true
      },
      {
        "name": "parse_calendar_ics",
        "description": "解析 RFC 5545 iCalendar (.ics) 日历事件列表（支持直接传 ics 文本或拉取 https 订阅地址）。",
        "readOnly": true
      },
      {
        "name": "telegram_send_message",
        "description": "通过 Telegram Bot API 向指定会话发送 Aide 通知或简报摘要。",
        "readOnly": false
      },
      {
        "name": "verify_webhook_signature",
        "description": "校验 GitHub (X-Hub-Signature-256)、Slack (v0) 或通用 Reeve (sha256) Webhook 签名是否合法。",
        "readOnly": true
      }
    ],
    "slots": [
      {
        "slot": "right_panel",
        "id": "aide-connectors-hub",
        "title": "Aide 个人连接器",
        "description": "快速查看邮件、日历、RSS、IM 机器人与 GitHub/CI Webhook 触发器状态与接入指南。"
      }
    ],
    "skills": [],
    "themes": [],
    "nameEn": "",
    "descriptionEn": "",
    "runtimeRequirementsEn": [],
    "author": "Reeve Official",
    "addedAt": "2026-11-30T12:00:00+08:00",
    "auth": {
      "summary": "可选加密托管 Telegram Bot Token，用于向个人或群聊主动推送 Aide 提醒与每日简报",
      "docsUrl": "https://core.telegram.org/bots#how-do-i-create-a-bot",
      "defaultMethod": "telegram-bot-token",
      "methods": [
        {
          "type": "token",
          "id": "telegram-bot-token",
          "label": "Telegram Bot Token",
          "fieldsCount": 1,
          "envNames": [
            "TELEGRAM_BOT_TOKEN"
          ]
        }
      ]
    },
    "configSchema": {
      "summary": "配置默认的 RSS/Atom 订阅源与 iCalendar (.ics) 日历链接，便于 Aide 一键巡检外部信息流",
      "fields": [
        {
          "key": "defaultRssUrl",
          "label": "默认 RSS 订阅地址",
          "description": "可选：默认拉取的 RSS 2.0 / Atom 1.0 订阅 URL",
          "type": "string",
          "required": false,
          "default": null
        },
        {
          "key": "defaultIcsUrl",
          "label": "默认日历 ICS 订阅地址",
          "description": "可选：默认拉取的公开或私有 iCalendar (.ics) 日程链接",
          "type": "string",
          "required": false,
          "default": null
        }
      ]
    }
  }
];
