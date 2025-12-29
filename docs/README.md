# 文档目录

此目录用于存放项目文档，包括：

- 设计规范
- 接入说明
- API 文档
- 联调约定
- 其他技术文档

## 目录结构建议

```
docs/
├── README.md           # 本文件
├── design/             # 设计规范
│   └── ui-spec.md
├── api/                # API 文档
│   └── endpoints.md
└── guides/             # 使用指南
    └── getting-started.md
```

## 组件化文档页面

脚手架提供了组件化的文档页面系统，位于 `components/common/docs/`：

```
components/common/docs/
├── types.ts              # DocsSection 类型定义
├── docs-page-layout.tsx  # 文档页面布局组件
├── example-docs.tsx      # 示例文档内容
└── index.ts              # 导出入口
```

### 使用方式

1. 定义文档内容（参考 `example-docs.tsx`）：

```tsx
import type { DocsSection } from '@/components/common/docs';

export const mySections: DocsSection[] = [
  {
    value: 'introduction',
    title: '1. Introduction',
    content: (
      <div className="space-y-4">
        <p>Your content here...</p>
      </div>
    ),
  },
];
```

2. 创建文档页面：

```tsx
import { DocsPageLayout } from '@/components/common/docs';
import { mySections } from './my-sections';

export default function MyDocsPage() {
  return (
    <DocsPageLayout
      title="My Documentation"
      lastUpdated="2024-12-29"
      sections={mySections}
      description="Optional description"
      backHref="/"
      backText="Back"
    />
  );
}
```

### 辅助组件

- `CodeBlock` - 代码块组件，支持复制功能
- `DocsTable` - 文档表格组件

示例页面：

- `/docs` - Getting Started
- `/docs/api` - API Reference

## 注意

- 此目录用于**手写文档**（Markdown 格式）
- 组件化文档页面位于 `components/common/docs/`
- 如需集成后端 Swagger 生成物，建议使用 `backend/docs` 或 `backend/swagger` 路径，避免混淆
