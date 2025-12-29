# Public 静态资源目录

此目录用于存放静态资源文件，这些文件会被直接映射到网站根路径。

## 目录结构示例

```
public/
├── icon.png              # 网站图标
├── favicon.ico           # 浏览器标签图标
├── images/               # 图片资源
│   ├── logo.svg
│   └── hero.png
├── fonts/                # 字体文件
│   └── custom-font.woff2
└── style/                # 静态样式（如需）
    └── print.css
```

## 使用方式

```tsx
// 在组件中引用
<img src="/icon.png" alt="Logo" />
<link rel="icon" href="/favicon.ico" />
```

## 注意事项

- 文件会被直接复制到构建输出，不经过 webpack 处理
- 大文件建议使用 CDN
- 图片优先使用 `next/image` 组件（支持优化）
