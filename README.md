# AI Frontend Scaffold

🚀 面向 AI 代码生成的通用前端脚手架

[![Next.js](https://img.shields.io/badge/Next.js-15-black.svg)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-blue.svg)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue.svg)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-38B2AC.svg)](https://tailwindcss.com/)

## 📖 简介

这是一个专为 AI 代码生成优化的前端脚手架，融合了 `credit` 项目的业务架构和 `vibe-coding-starter` 的工程化规则体系。

### ✨ 核心特性

- 🤖 **AI 友好** - 完整的规则体系，确保 AI 生成代码风格一致
- 📁 **强约束目录** - credit 风格的分层架构，减少 AI 随意发散
- 🔌 **可插拔鉴权** - 支持 Cookie Session / Token / JWT 等多种策略
- 🔗 **统一联调** - 基于 rewrites 的同源 API 访问，后端语言无关
- 🎨 **现代 UI** - Tailwind CSS 4 + shadcn/ui + Radix UI

## 🏗️ 架构概览

```
┌─────────────────────────────────────────────────────────────┐
│                      AI Rules Layer                         │
│  (.cursor/rules/*.mdc + CLAUDE.md + .kiro/steering/*.md)   │
└─────────────────────────────────────────────────────────────┘
                              │
┌─────────────────────────────────────────────────────────────┐
│                     Application Layer                       │
│                        (app/)                               │
│         ┌──────────┬──────────┬──────────────┐             │
│         │ (auth)/  │(dashboard)│ (marketing)/ │             │
│         └──────────┴──────────┴──────────────┘             │
└─────────────────────────────────────────────────────────────┘
                              │
┌─────────────────────────────────────────────────────────────┐
│                     Components Layer                        │
│  ┌──────────┐  ┌──────────┐  ┌──────────────┐              │
│  │   ui/    │  │  layout/ │  │   common/    │              │
│  │(shadcn)  │  │(布局组件) │  │ (业务组件)   │              │
│  └──────────┘  └──────────┘  └──────────────┘              │
└─────────────────────────────────────────────────────────────┘
                              │
┌─────────────────────────────────────────────────────────────┐
│                      Service Layer                          │
│                    (lib/services/)                          │
│  ┌──────────────────────────────────────────────────────┐  │
│  │ core/ (api-client, base.service, errors, types)      │  │
│  ├──────────────────────────────────────────────────────┤  │
│  │ auth/ | user/ | ... (业务服务)                        │  │
│  └──────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
                              │
┌─────────────────────────────────────────────────────────────┐
│                      Backend (Any)                          │
│              (通过 rewrites 反代，语言无关)                   │
└─────────────────────────────────────────────────────────────┘
```

## 🛠️ 技术栈

| 类别  | 技术                  | 版本   |
| ----- | --------------------- | ------ |
| 框架  | Next.js (App Router)  | 15     |
| UI 库 | React                 | 19     |
| 类型  | TypeScript            | 5      |
| 样式  | Tailwind CSS          | 4      |
| 组件  | shadcn/ui + Radix UI  | latest |
| 图标  | lucide-react          | latest |
| 表单  | react-hook-form + zod | latest |
| 请求  | axios                 | latest |
| 通知  | sonner                | latest |

## 📋 快速开始

### 前置要求

- Node.js 20+
- pnpm 9+（项目已锁定 `packageManager: pnpm@9.15.0`）

### 1. 安装依赖

```bash
pnpm install
```

### 2. 配置环境变量

```bash
cp .env.example .env.local
```

编辑 `.env.local` 配置后端地址等。

### 3. 启动开发服务器

```bash
pnpm dev
```

### 4. 访问应用

- 前端: http://localhost:3000

### 可用脚本

```bash
pnpm dev          # 启动开发服务器
pnpm build        # 构建生产版本
pnpm start        # 启动生产服务器
pnpm lint         # 运行 ESLint 检查
pnpm lint:fix     # 自动修复 ESLint 问题
pnpm format       # 格式化代码
pnpm typecheck    # TypeScript 类型检查
```

## 🔧 工程化配置

项目集成了完整的代码质量工具链：

| 工具        | 用途                                 |
| ----------- | ------------------------------------ |
| ESLint      | 静态代码检查                         |
| Prettier    | 代码格式化（含 Tailwind class 排序） |
| husky       | Git hooks                            |
| lint-staged | 暂存区文件检查                       |

每次 `git commit` 时会自动运行 lint 和格式化检查。

## 📁 目录结构

```
ai-frontend-scaffold/
├── .github/workflows/       # CI/CD 配置
│   └── ci.yml               # GitHub Actions CI
├── .cursor/rules/           # Cursor AI 规则
│   ├── project-structure.mdc
│   ├── tech-stack.mdc
│   ├── typescript-style.mdc
│   ├── tailwind-styling.mdc
│   ├── ui-components.mdc
│   ├── backend-integration.mdc
│   ├── auth-strategies.mdc
│   ├── service-layer.mdc
│   └── self-improve.mdc
├── .kiro/steering/          # Kiro AI 规则
│   └── *.md
├── app/                     # Next.js App Router
│   ├── (auth)/              # 认证相关页面
│   ├── (dashboard)/         # 仪表板页面
│   ├── (marketing)/         # 营销页面（可选）
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── ui/                  # shadcn/ui 组件
│   ├── layout/              # 布局组件
│   └── common/              # 业务通用组件
├── lib/
│   ├── services/            # Service 层
│   │   ├── core/            # 核心模块
│   │   └── [domain]/        # 业务服务
│   ├── utils/               # 工具函数
│   └── utils.ts             # cn() 等通用工具
├── types/                   # 类型声明补丁
├── contexts/                # React Context
├── hooks/                   # 自定义 Hooks
├── CLAUDE.md                # AI 规则入口
└── AI.md                    # AI 规则入口（别名）
```

## 🤖 AI 使用指南

### 规则入口

AI 在开始工作前应先阅读：

- `CLAUDE.md` 或 `AI.md` - 规则索引入口
- `.cursor/rules/*.mdc` - 详细规则文件
- `.kiro/steering/*.md` - Kiro 专用规则

### 开发流程

1. 明确需求属于哪个层（页面/组件/服务）
2. 新增文件必须落在既定目录
3. UI 必须优先复用 `components/ui` 组件
4. API 调用必须走 `lib/services`
5. 不写死后端地址，统一走同源路径

## 📄 License

MIT License
