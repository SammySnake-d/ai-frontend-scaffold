---
inclusion: fileMatch
fileMatchPattern: '**/docs/**,**/components/common/docs/**'
---

# Documentation Components

## 架构约束

1. **类型**：使用 `DocsSection` 类型
2. **分离**：内容与布局分离
3. **导航**：子章节通过 `children` + `id` 实现

## DocsSection

```typescript
type DocsSection = {
  value: string; // 锚点 ID
  title: string; // 标题
  content: ReactNode; // 内容（样式自由）
  children?: { value: string; title: string }[];
};
```

## 使用

```typescript
// 内容文件
export const LAST_UPDATED = "2024-12-29"
export const sections: DocsSection[] = [...]

// 页面
<DocsPageLayout title="..." lastUpdated={LAST_UPDATED} sections={sections} />
```

## 子章节

`<h3 id="xxx">` 的 `id` 必须与 `children[].value` 一致。

## 辅助组件

- `CodeBlock` - 代码块
- `DocsTable` - 表格

样式不做强制约束，自由发挥。
