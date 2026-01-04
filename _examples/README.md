# 参考示例

本目录包含高质量的代码示例，供开发时参考。这些示例来源于实际生产项目，展示了最佳实践和常见模式。

## 目录结构

```
_examples/
├── app/                          # 页面示例
│   ├── (auth)/                   # 认证相关页面
│   │   ├── layout.example.tsx    # 认证布局
│   │   └── login/
│   │       └── page.example.tsx  # 登录页面
│   ├── (main)/                   # 主应用页面
│   │   ├── layout.example.tsx    # 主布局（侧边栏+头部）
│   │   ├── dashboard/
│   │   │   └── page.example.tsx  # 仪表盘页面
│   │   ├── home/
│   │   │   └── page.example.tsx  # 首页
│   │   └── settings/
│   │       └── page.example.tsx  # 设置页面（分组卡片布局）
│   ├── globals.example.css       # 全局样式
│   ├── not-found.example.tsx     # 404 页面
│   └── page.example.tsx          # 根页面
├── components/                   # 组件示例
│   ├── auth/
│   │   └── login-form.example.tsx    # 登录表单（OAuth + 条款确认）
│   ├── common/
│   │   ├── empty.example.tsx         # 空状态组件
│   │   ├── error.example.tsx         # 错误展示组件
│   │   └── loading.example.tsx       # 加载状态组件
│   └── layout/
│       ├── header.example.tsx        # 头部组件（搜索+主题切换）
│       └── sidebar.example.tsx       # 侧边栏组件（可折叠+用户菜单）
├── contexts/                     # Context 示例
│   └── user-context.example.tsx  # 用户上下文（认证状态管理）
└── hooks/                        # Hooks 示例
    ├── use-controlled-state.example.tsx  # 受控/非受控状态
    └── use-mobile.example.ts             # 移动端检测
```

## 示例说明

### 页面示例

| 文件                        | 说明                                                 |
| --------------------------- | ---------------------------------------------------- |
| `layout.example.tsx`        | 主布局，包含侧边栏、头部和内容区域，支持页面切换动画 |
| `settings/page.example.tsx` | 设置页面，展示分组卡片布局模式                       |
| `not-found.example.tsx`     | 404 页面，包含优雅的动画效果和导航按钮               |

### 组件示例

| 文件                     | 说明                                           |
| ------------------------ | ---------------------------------------------- |
| `sidebar.example.tsx`    | 可折叠侧边栏，包含用户信息、分组导航、登出确认 |
| `header.example.tsx`     | 响应式头部，包含搜索框、主题切换、公告横幅     |
| `login-form.example.tsx` | 登录表单，支持 OAuth、服务条款确认、动画反馈   |
| `empty.example.tsx`      | 空状态组件，支持多种尺寸和操作按钮             |
| `error.example.tsx`      | 错误展示组件，支持重试和错误堆栈显示           |
| `loading.example.tsx`    | 加载状态组件，包含全屏和局部两种模式           |

### Context 示例

| 文件                       | 说明                                           |
| -------------------------- | ---------------------------------------------- |
| `user-context.example.tsx` | 用户认证状态管理，包含获取用户信息、登出等功能 |

### Hooks 示例

| 文件                               | 说明                            |
| ---------------------------------- | ------------------------------- |
| `use-mobile.example.ts`            | 检测移动端，使用 matchMedia API |
| `use-controlled-state.example.tsx` | 处理受控/非受控组件状态         |

## 使用方式

1. 浏览示例文件，了解代码结构和模式
2. 复制需要的代码到你的项目中
3. 根据项目需求进行修改和定制
4. 移除 `.example` 后缀

## 注意事项

- 示例中的 `TODO` 注释标记了需要替换为实际实现的部分
- 部分示例依赖 shadcn/ui 组件库
- 动画效果使用 framer-motion (motion/react)
- 样式使用 Tailwind CSS
