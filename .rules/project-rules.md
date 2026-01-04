---
inclusion: always
---

# AI Frontend Scaffold - 项目规则

## 项目概述

这是一个面向 AI 代码生成优化的前端脚手架，基于 Next.js 16 + React 19 + TypeScript 5 + Tailwind CSS 4 + shadcn/ui。

## 核心约束

### 目录结构（推荐分层）

> 目录结构为推荐分层，示例目录仅作参考，按需创建即可。

| 目录                 | 用途                                 |
| -------------------- | ------------------------------------ |
| `app/`               | 路由、布局、页面（推荐使用路由分组） |
| `components/ui/`     | shadcn/ui 基础组件                   |
| `components/layout/` | 布局组件（按需创建）                 |
| `components/common/` | 业务通用组件（按需创建）             |
| `lib/services/`      | API 服务层                           |
| `lib/utils.ts`       | 通用工具函数                         |
| `types/`             | 类型声明补丁                         |
| `contexts/`          | React Context（按需创建）            |
| `hooks/`             | 自定义 Hooks（按需创建）             |

### 路由分组推荐

```
app/
├── (auth)/           # 认证相关：登录、注册、回调等
├── (main)/           # 主应用区域（登录后）
├── (marketing)/      # 营销页面（可选）
└── (admin)/          # 管理后台（如需独立布局）
```

分组名称可根据业务自定义，关键是保持语义清晰。

### 禁止新增的目录

- `src/` - 与 App Router 冲突
- `shared/` - 用 `components/common` 替代
- `helpers/` - 用 `lib/utils` 替代
- `services/` (根目录) - 必须在 `lib/services` 下

### 编码规范

1. **导出**：只用 named export，避免 default export
2. **参数**：优先使用对象参数（命名参数模式）
3. **类型**：禁止使用 `any`，必须明确类型
4. **错误处理**：所有 try/catch 必须处理 error 分支
5. **if 语句**：多行必须加花括号

### API 调用规范

```typescript
// ✅ 正确：通过 services 调用
import services from '@/lib/services';
const user = await services.auth.getUserInfo();

// ❌ 错误：直接使用 axios/fetch
import axios from 'axios';
const user = await axios.get('http://localhost:8000/api/user');
```

### UI 组件规范

- UI primitives 必须从 `components/ui/` 导入
- 图标只能使用 `lucide-react`
- 禁止重复造轮子，优先复用现有组件

## 开发流程

1. **明确需求**：页面/组件/服务/联调配置属于哪个层
2. **输出文件清单**：在开始编码前，先说明将创建/修改哪些文件
3. **按需创建目录**：禁止创建空目录，只创建文件清单中出现的目录
4. **UI 优先复用**：必须优先复用 `components/ui` 组件
5. **API 走 services**：禁止在组件/页面中直接写 axios/fetch
6. **同源路径**：不写死后端地址，统一走 rewrites 联调

## shadcn/ui 约束

- 以项目根目录的 `components.json` 为准
- 只有在**确实需要某个 UI primitive** 时才引入/生成
- **禁止**一次性生成大量未使用的组件

## 代码质量检查

完成任务前必须：

1. 检查 lint 和类型错误
2. 修复所有错误后才能认为任务完成
3. 对每个创建或编辑的文件都执行检查

## 设计规范（First-Class Requirements）

### 设计 Tokens 优先

禁止硬编码颜色值，必须使用 Tailwind 设计 tokens：

```tsx
// ✅ Good
className = 'bg-background text-foreground border-border';

// ❌ Bad
className = 'bg-[#0B0D10] text-[#FFFFFF]';
```

### 响应式设计（必须）

所有 UI 必须支持移动端和桌面端：

```tsx
// ✅ Good - 移动优先
className = 'flex flex-col gap-4 md:flex-row md:gap-8';

// ❌ Bad - 只考虑桌面端
className = 'flex gap-8 w-[1200px]';
```

### 暗色模式（必须）

所有组件必须支持暗色模式：

```tsx
// ✅ Good - 语义化 tokens（自动支持）
className = 'bg-background text-foreground';

// ❌ Bad - 只有亮色样式
className = 'bg-white text-gray-900';
```

## 模块化规范

### 拆分标准

| 情况               | 处理方式           |
| ------------------ | ------------------ |
| 组件超过 150 行    | 考虑拆分为子组件   |
| 页面超过 200 行    | 必须拆分，提取组件 |
| 重复代码 2 次以上  | 提取为可复用组件   |
| 示例数据超过 20 行 | 提取到单独文件     |

### 页面文件职责

- `page.tsx` 只做组装，不包含大量 UI 逻辑
- 示例数据放在 `data/` 或组件同级 `data.ts`
- 可复用组件放在 `components/common/`

## Hooks 组织规范

| Hook 类型    | 放置位置 | 示例                           |
| ------------ | -------- | ------------------------------ |
| 通用 UI/工具 | `hooks/` | `use-mobile`, `use-debounce`   |
| 业务领域相关 | 领域目录 | `use-user-filters`, `use-cart` |

**约束**：

- hooks 必须按需创建，禁止提前生成
- 业务 hooks 归域，禁止全塞进 `hooks/`

## 工程化与提交检查

### 工具链

| 工具        | 用途                             |
| ----------- | -------------------------------- |
| ESLint      | 静态检查                         |
| Prettier    | 格式化（含 Tailwind class 排序） |
| lint-staged | 暂存区检查                       |
| husky       | Git pre-commit hook              |

### AI 自检要求

修改/新增文件后必须：

1. 确保没有 TypeScript 错误
2. 确保没有 ESLint 错误
3. 确保格式化正确

禁止为了通过 lint 进行无关重构。

## 按需加载 Skills

执行以下任务时，使用 `openskills read <skill-name>` 加载对应 skill：

| 任务场景                                        | Skill               |
| ----------------------------------------------- | ------------------- |
| 编写组件、页面、TypeScript、Tailwind、shadcn/ui | `frontend-coding`   |
| 创建 Service、API 调用、前后端联调              | `service-layer`     |
| 理解项目结构、新建模块、文件放置                | `project-structure` |
| 编写单元测试、集成测试                          | `testing`           |
| 创建文档页面                                    | `docs`              |
| 复刻 UI、像素级还原                             | `ui-clone`          |
| 高质量界面设计                                  | `frontend-design`   |
