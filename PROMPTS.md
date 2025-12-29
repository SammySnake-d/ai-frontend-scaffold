# AI Prompt 模板

> 可直接复制给 AI 使用的 Prompt 模板，确保生成代码符合脚手架规范。

---

## 系统级 Prompt（建议放在 AI 工具的项目说明里）

```
你在一个 Next.js App Router + Tailwind CSS 4 + shadcn/ui 的前端脚手架项目中工作。

必须遵守：
- 目录结构：推荐分层为 app/、components/ui、components/layout、components/common、lib/services、lib/utils.ts、lib/env.ts、types/，禁止随意新增同类目录（如 utils2/、shared2/）
- 示例路由分组（如 app/(auth)、app/(main)）仅作为示例，按需创建
- 禁止创建空目录；只能创建"本次任务文件清单"里出现的目录
- UI primitives 只能从 components/ui 导入
- 图标只能使用 lucide-react
- API 调用必须通过 lib/services（禁止在组件/页面中直接写 axios/fetch）
- 后端联调通过 next.config.ts rewrites 实现，业务代码禁止写死后端域名/端口
- 导出使用 named exports，避免 default exports
- 优先使用对象参数（named parameters）
- 处理所有错误分支（try/catch 必须处理 error）

shadcn/ui 约束：
- 以项目根目录的 components.json 为准（输出目录、别名、cn 工具路径、样式入口等）
- 只有在确实需要某个 UI primitive 时才引入/生成，禁止一次性生成大量未使用组件

在开始编码前，请先说明你将创建/修改哪些文件，以及每个文件的职责。
```

---

## 设计规范生成 Prompt（Step 1: 从设计稿生成 JSONC 规范）

将设计稿转换为结构化的 JSONC 规范，让 AI 更准确地理解设计意图：

```
这是一个 {应用类型} 的 {页面类型}。

请分析这个设计并生成两个输出：

1. **设计简报**（Markdown 格式）：
   - 整体视觉风格和设计语言
   - 布局结构（导航、侧边栏、内容区域）
   - 颜色方案（主色、强调色、背景色、文字色）
   - 排版层级（标题、正文、标签）
   - 关键组件和交互模式
   - 响应式断点考虑
   - 亮色/暗色模式支持

2. **JSONC 设计规范**：
```

```jsonc
{
  // 全局主题定义
  "theme": {
    "mode": "dark", // 或 "light"
    "style": ["modern", "minimalist"], // 视觉风格关键词
  },

  // 布局结构
  "layout": {
    "type": "dashboard", // dashboard, marketing, auth, etc.
    "grid": "sidebar-content", // 布局模式
    "sidebarWidth": 240,
    "topbarHeight": 64,
    "contentPadding": 24,
  },

  // 颜色系统
  "colors": {
    "background": "#0B0D10",
    "foreground": "#FFFFFF",
    "primary": "#3B82F6",
    "secondary": "#6B7280",
    "accent": "#F5A623",
    "muted": "#374151",
    "success": "#22C55E",
    "danger": "#EF4444",
  },

  // 排版
  "typography": {
    "fontFamily": "Inter, system-ui, sans-serif",
    "sizes": {
      "h1": 24,
      "h2": 20,
      "h3": 16,
      "body": 14,
      "caption": 12,
    },
  },

  // 组件样式
  "components": {
    "card": {
      "borderRadius": 12,
      "shadow": "0 4px 6px rgba(0,0,0,0.1)",
    },
    "button": {
      "borderRadius": 8,
    },
  },
}
```

请确保规范涵盖：

- 亮色和暗色模式的颜色值
- 移动端和桌面端的布局差异
- 所有可见组件的样式定义

```

---

## UI 实现 Prompt（Step 2: 根据设计规范生成代码）

```

请根据以下设计规范实现 UI：

## 设计简报

{粘贴 Step 1 生成的设计简报}

## JSONC 设计规范

{粘贴 Step 1 生成的 JSONC 规范}

## 实现要求

### 必须遵守

1. **使用 Tailwind CSS 设计 tokens**：
   - 颜色使用 CSS 变量（如 `bg-background`、`text-foreground`）
   - 禁止硬编码 hex 值（如 `bg-[#0B0D10]`），除非是真正的一次性样式
   - 间距使用 Tailwind 标准值（`p-4`、`gap-6`）

2. **响应式设计**：
   - 移动优先（base → sm → md → lg → xl）
   - 必须在移动端和桌面端都能正常显示
   - 侧边栏在移动端应折叠或隐藏

3. **暗色/亮色模式**：
   - 使用 `dark:` 变体处理暗色模式
   - 确保两种模式下都有良好的对比度

4. **组件拆分**：
   - 可复用组件放在 `components/` 下
   - 示例数据放在单独的文件中（如 `data/sample-data.ts`）
   - 页面文件只做组装，不包含大量 UI 逻辑

5. **代码质量**：
   - 使用 TypeScript 类型
   - 组件使用 named export
   - 避免 any 类型

### 文件结构

请先列出将要创建的文件清单，然后再开始实现。

### 验证

实现完成后，请验证：

- [ ] 移动端布局正常
- [ ] 暗色模式正常
- [ ] 无 TypeScript 错误
- [ ] 无硬编码颜色值

```

---

## 任务级 Prompt：新增功能

```

请实现功能：{在这里描述需求}

约束：

- 遵守项目的目录与编码规范
- 仅在必要文件中改动，避免无关重构
- 输出前请自检：类型正确、无明显 lint 问题、无重复组件

请先给出：

1. 你将新增/修改的文件清单
2. 数据流与调用链（页面 -> 组件 -> service -> API 路径）
3. 再开始实现

```

---

## 任务级 Prompt：接入新后端

```

我有一个新后端服务（语言/框架不限），基础地址是：{BACKEND_URL}

目标：

- 前端仍然只请求同源 /api/\*
- 通过 next.config.ts rewrites 反代到该后端
- 不允许在业务代码中硬编码后端地址

请输出：

1. 需要新增的环境变量与 .env.example 示例
2. next.config.ts rewrites 规则建议
3. 前端 service 层如何组织（lib/services/...）

```

---

## 任务级 Prompt：新增业务页面

```

请新增「{页面名称}」页面，支持：

- {功能点1}
- {功能点2}
- {功能点3}

约束：

- 页面放在 app/(main)/{路由}/ 下
- 如需复用组件，放在 components/common/{模块}/ 下
- API 调用通过 lib/services/{模块}/ 封装
- 禁止在 page.tsx 里直接写 axios/fetch
- 使用 Tailwind 设计 tokens，禁止硬编码颜色值
- 必须支持响应式和暗色模式

请先给出文件清单和数据流，再开始实现。

```

---

## 任务级 Prompt：新增 UI 组件

```

请新增一个 {组件名称} 组件，要求：

- {功能描述}

约束：

- 如果是通用 UI primitive，放在 components/ui/
- 如果是业务组件，放在 components/common/
- 使用 Tailwind CSS + cn() 处理样式
- 使用 CVA 处理变体（如有）
- 图标只能用 lucide-react
- 支持 className 扩展
- 支持暗色模式

请先确认组件定位（ui/common），再开始实现。

````

---

## 常见错误与避坑指南

### ❌ 硬编码颜色值

```tsx
// ❌ Bad - 硬编码 hex 值
className="bg-[#0B0D10] text-[#FFFFFF]"

// ✅ Good - 使用 Tailwind 设计 tokens
className="bg-background text-foreground"
````

### ❌ 忽略响应式设计

```tsx
// ❌ Bad - 只考虑桌面端
<div className="flex gap-8 w-[1200px]">

// ✅ Good - 移动优先 + 响应式
<div className="flex flex-col gap-4 w-full md:flex-row md:gap-8 lg:max-w-6xl">
```

### ❌ 忽略暗色模式

```tsx
// ❌ Bad - 只有亮色样式
className = 'bg-white text-gray-900';

// ✅ Good - 支持暗色模式
className = 'bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100';
// 或使用语义化 tokens
className = 'bg-background text-foreground';
```

### ❌ 组件过于臃肿

```tsx
// ❌ Bad - 所有逻辑都在一个文件
// page.tsx 包含 500+ 行代码、样式、数据、逻辑

// ✅ Good - 合理拆分
// page.tsx - 页面组装
// components/feature/feature-card.tsx - UI 组件
// data/sample-data.ts - 示例数据
// lib/services/feature/feature.service.ts - API 调用
```

### ❌ 在页面中直接调用 API

```tsx
// ❌ Bad - 在组件中直接 fetch
const data = await fetch('http://localhost:8000/api/users');

// ✅ Good - 通过 service 层
import services from '@/lib/services';
const data = await services.user.getUsers();
```

### ❌ 创建空目录或冗余目录

```bash
# ❌ Bad - 创建空目录或重复目录
mkdir -p components/shared
mkdir -p utils
mkdir -p app/(dashboard)  # 但没有任何文件

# ✅ Good - 只创建有文件的目录
# 先确定文件清单，再创建必要的目录
```

---

## 设计风格参考

### 视觉风格关键词

根据项目类型选择合适的视觉风格：

| 风格         | 适用场景           | 特点                             |
| ------------ | ------------------ | -------------------------------- |
| `modern`     | SaaS、工具类产品   | 简洁、留白、圆角、微妙阴影       |
| `minimalist` | 内容型、文档站     | 极简、大量留白、专注内容         |
| `corporate`  | 企业官网、B2B      | 专业、稳重、品牌色突出           |
| `playful`    | 消费类、社交产品   | 活泼、渐变、动效丰富             |
| `dashboard`  | 管理后台、数据平台 | 信息密度高、卡片布局、数据可视化 |

### 布局模式

```jsonc
{
  "layout": {
    // 常见布局类型
    "type": "dashboard", // dashboard | marketing | auth | docs | settings

    // 布局结构
    "grid": "sidebar-content", // sidebar-content | topbar-content | full-width

    // 尺寸参考
    "sidebarWidth": 240, // 侧边栏宽度 (px)
    "topbarHeight": 64, // 顶栏高度 (px)
    "contentPadding": 24, // 内容区内边距 (px)
    "maxContentWidth": 1280, // 内容区最大宽度 (px)
  },
}
```

### 颜色主题参考

#### 暗色主题（Dark Theme）

```jsonc
{
  "colors": {
    "background": "#0B0D10", // 主背景
    "foreground": "#FFFFFF", // 主文字
    "card": "#1A1D23", // 卡片背景
    "cardForeground": "#F9FAFB", // 卡片文字
    "primary": "#3B82F6", // 主色（蓝色系）
    "primaryForeground": "#FFFFFF",
    "secondary": "#374151", // 次要色
    "muted": "#6B7280", // 弱化色
    "accent": "#F5A623", // 强调色
    "border": "#374151", // 边框
    "success": "#22C55E",
    "warning": "#F59E0B",
    "danger": "#EF4444",
  },
}
```

#### 亮色主题（Light Theme）

```jsonc
{
  "colors": {
    "background": "#FFFFFF",
    "foreground": "#111827",
    "card": "#F9FAFB",
    "cardForeground": "#111827",
    "primary": "#2563EB",
    "primaryForeground": "#FFFFFF",
    "secondary": "#E5E7EB",
    "muted": "#9CA3AF",
    "accent": "#F59E0B",
    "border": "#E5E7EB",
    "success": "#16A34A",
    "warning": "#D97706",
    "danger": "#DC2626",
  },
}
```

### 排版层级

```jsonc
{
  "typography": {
    "fontFamily": "Inter, system-ui, sans-serif",
    "sizes": {
      "h1": { "size": 24, "weight": 700, "lineHeight": 1.2 },
      "h2": { "size": 20, "weight": 600, "lineHeight": 1.3 },
      "h3": { "size": 16, "weight": 600, "lineHeight": 1.4 },
      "body": { "size": 14, "weight": 400, "lineHeight": 1.5 },
      "caption": { "size": 12, "weight": 400, "lineHeight": 1.4 },
    },
  },
}
```

### 间距系统

使用 Tailwind 标准间距值，保持一致性：

| 用途       | Tailwind 类      | 像素值 |
| ---------- | ---------------- | ------ |
| 紧凑间距   | `gap-2`, `p-2`   | 8px    |
| 标准间距   | `gap-4`, `p-4`   | 16px   |
| 宽松间距   | `gap-6`, `p-6`   | 24px   |
| 区块间距   | `gap-8`, `p-8`   | 32px   |
| 大区块间距 | `gap-12`, `p-12` | 48px   |

---
