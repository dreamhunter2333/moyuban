# AGENTS.md

本文件为所有在本仓库中协作的 AI Agent 提供通用的项目背景、开发命令与核心约束。

## 项目概览

**摸鱼办**（`https://moyu.awsl.icu`）是一个面向中文用户的在线日常提醒与轻量工具网站，包含每日摸鱼日历/倒计时、进度追踪以及实用工具集（密码生成、URL/Base64 编解码、内容分享），同时对外提供 Markdown / 纯文本 / JSON 格式的消息 API。

- **前端**：Bun (`1.4.4`) + Vite 8 + React 19 + TypeScript 6 + Tailwind CSS v4 + shadcn/ui + PWA（位于 `frontend/`）
- **后端**：Python 3.13 + FastAPI（入口 `main.py`，路由位于 `router/`）
- **部署**：推送至 GitHub `main` 分支触发 Vercel 自动部署（配置见 `vercel.json`）

## 目录结构

```text
.
├── main.py                # FastAPI 应用入口
├── config.py              # 后端配置
├── router/                # 后端路由与业务文案（moyuban.py、moyu_config.py、tools_router.py、models.py）
├── data/holidays.json     # 国务院办公厅通知来源的年度放假与补班数据
├── frontend/              # 当前活跃前端（React + Vite + TypeScript + Tailwind v4）
├── frontend-vue-backup/   # 旧版 Vue 前端备份，默认不要修改
├── PRODUCT.md             # 产品定位、能力范围与原则
├── DESIGN.md              # 视觉风格、主题色板与设计规范
└── .agents/               # 本地/通用 Agent 配置目录（*.local.json 已被 .gitignore 忽略）
```

## 常用命令

### 后端（仓库根目录）

```sh
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
DEV=1 uvicorn main:app --reload --port 8000
```

### 前端（`frontend/` 目录）

```sh
cd frontend
bun install --frozen-lockfile
bun run dev     # 启动开发服务器，自动将 /api 代理到本地后端
bun run check   # TypeScript 类型检查（tsc -b）
bun run lint    # ESLint 检查
bun run build   # 生产构建
```

## 核心约束

1. **包管理与锁定文件**：前端统一使用 `bun` 与 `frontend/bun.lock`，不要混用 npm/pnpm/yarn 生成额外 lockfile；TypeScript 版本保持在当前 ESLint 工具链兼容的 6.x 范围。
2. **Markdown 渲染链路**：首页与分享工具使用 `react-markdown` + `remark-gfm`。首页必须直接渲染接口返回的 Markdown 原文，仅做通用排版，不要按业务标题、段落位置或列表顺序拆分内容，也不要在前端硬编码工资、假期或倒计时数据。
3. **API 兼容性**：修改消息接口（`/api/moyu*`、`/api/palworld*`）时需保持 `day` 和 `show_salary` 参数语义及现有返回格式兼容；`show_salary=false` 时仅隐藏工资区并保留周六与节假日信息。
4. **产品与视觉规范**：调整页面、交互或样式前先查阅 `PRODUCT.md` 与 `DESIGN.md`；保持中文界面、深浅主题适配、响应式布局以及首页与工具集的同等可达性。
5. **节假日数据**：更新 `data/holidays.json` 时必须基于官方放假通知来源，倒计时以假期开始日期为准，并在 `README.md` 同步记录数据来源。
6. **变更验证**：修改前端代码后，提交前需至少运行 `bun run check`、`bun run lint` 和 `bun run build` 确认通过。
