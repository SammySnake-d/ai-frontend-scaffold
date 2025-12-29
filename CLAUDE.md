# AI Frontend Scaffold - AI 规则入口

> 本文档是 AI 代码生成的规则入口，请在开始工作前仔细阅读。

## 项目概述与结构

项目目录结构和组织方式的完整指南。

@.cursor/rules/project-structure.mdc

## 技术栈与依赖

项目使用的技术栈、框架、库和依赖的完整列表。

@.cursor/rules/tech-stack.mdc

## TypeScript 代码风格

TypeScript 编码规范，包括参数传递、类型安全、导入组织、函数式编程等。

@.cursor/rules/typescript-style.mdc

## Next.js 开发规范

React、Next.js App Router 相关的最佳实践，包括代码结构、命名规范、UI 样式、表单、错误处理等。

@.cursor/rules/nextjs.mdc

## UI 组件规范

使用 shadcn/ui 组件的指南，包括导入规范、组合方式和最佳实践。

@.cursor/rules/ui-components.mdc

## Tailwind CSS 样式规范

Tailwind CSS 编码规范，包括类名组织、响应式设计、颜色系统、布局模式等。

@.cursor/rules/tailwind-styling.mdc

## 后端联调规范

前后端联调规范，包括 rewrites 配置、环境变量、同源 API 访问约束。

@.cursor/rules/backend-integration.mdc

## 鉴权策略规范

可插拔鉴权方案的配置和使用指南。

@.cursor/rules/auth-strategies.mdc

## Service 层规范

服务层架构设计，包括 BaseService、错误处理、类型定义等。

@.cursor/rules/service-layer.mdc

## 代码质量规范

代码质量门槛和提交前检查流程，包括 ESLint、Prettier、husky、lint-staged。

@.cursor/rules/code-quality.mdc

## 规则自我改进

基于代码模式持续改进规则的指南。

@.cursor/rules/self-improve.mdc

---

## AI 开发流程

1. **明确需求**：页面/组件/服务/联调配置属于哪个层
2. **输出文件清单**：在开始编码前，先说明将创建/修改哪些文件
3. **按需创建目录**：禁止创建空目录，只创建文件清单中出现的目录
4. **UI 优先复用**：必须优先复用 `components/ui` 组件
5. **API 走 services**：禁止在组件/页面中直接写 axios/fetch
6. **同源路径**：不写死后端地址，统一走 rewrites 联调

## Prompt 模板

可直接复制给 AI 使用的 Prompt 模板，确保生成代码符合规范。

@PROMPTS.md

---

## Git 与版本控制

- 完成任务后自动添加并提交
- 使用描述性的提交信息，涵盖变更的完整范围

## 代码质量检查

**重要：完成任务前必须执行以下检查**

1. 使用 IDE 内置诊断工具检查 lint 和类型错误
2. 修复所有 lint 或类型错误后才能认为任务完成
3. 对每个创建或编辑的文件都执行此检查

这是一个**关键步骤**，在处理任何代码相关任务时**绝不能跳过**。

---

## 快速参考

### 目录约束

| 目录                 | 用途                                                  |
| -------------------- | ----------------------------------------------------- |
| `app/`               | 路由、布局、页面（推荐路由分组如 `(auth)`、`(main)`） |
| `components/ui/`     | shadcn/ui 基础组件                                    |
| `components/layout/` | 布局组件（按需创建）                                  |
| `components/common/` | 业务通用组件（按需创建）                              |
| `lib/services/`      | API 服务层                                            |
| `lib/utils.ts`       | 通用工具函数                                          |
| `types/`             | 类型声明补丁                                          |
| `contexts/`          | React Context（按需创建）                             |
| `hooks/`             | 自定义 Hooks（按需创建）                              |
| `public/`            | 静态资源                                              |

### 禁止新增的目录

- `src/` - 与 App Router 冲突
- `shared/` - 用 `components/common` 替代
- `helpers/` - 用 `lib/utils` 替代
- `services/` - 必须在 `lib/services` 下

### 编码规范速查

```typescript
// ✅ 使用 named export
export const Button = () => {};

// ❌ 避免 default export
export default Button;

// ✅ 使用对象参数
function createUser({ name, email }: { name: string; email: string }) {}

// ❌ 避免位置参数
function createUser(name: string, email: string) {}

// ✅ 多行 if 必须加花括号
if (condition) {
  doSomething();
}

// ❌ 避免单行 if
if (condition) doSomething();

// ✅ 处理所有错误分支
try {
  await fetchData();
} catch (error) {
  handleError(error);
}

// ❌ 忽略错误
try {
  await fetchData();
} catch {}
```

### API 调用规范

```typescript
// ✅ 通过 services 调用
import services from '@/lib/services';
const user = await services.auth.getUserInfo();

// ❌ 直接使用 axios/fetch
import axios from 'axios';
const user = await axios.get('http://localhost:8000/api/user');
```

### 设计规范速查

```tsx
// ✅ 使用设计 tokens
className = 'bg-background text-foreground border-border';

// ❌ 硬编码颜色
className = 'bg-[#0B0D10] text-[#FFFFFF]';

// ✅ 响应式设计（移动优先）
className = 'flex flex-col gap-4 md:flex-row md:gap-8';

// ❌ 只考虑桌面端
className = 'flex gap-8 w-[1200px]';

// ✅ 支持暗色模式
className = 'bg-background text-foreground';
// 或
className = 'bg-white dark:bg-gray-900';

// ❌ 只有亮色样式
className = 'bg-white text-gray-900';
```

### 模块化规范

| 情况             | 处理方式           |
| ---------------- | ------------------ |
| 组件 > 150 行    | 拆分子组件         |
| 页面 > 200 行    | 提取到 components/ |
| 示例数据 > 20 行 | 提取到 data/       |
