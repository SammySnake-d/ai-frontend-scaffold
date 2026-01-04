# 示例模板规范

## 示例目录

`_examples/` 包含代码示例，文件命名为 `*.example.tsx`。

## AI 开发约束

创建新文件时：

1. 查看 `_examples/` 下同路径的 `.example.tsx`
2. 参考风格后在实际目录创建文件
3. 用实际实现替换空壳内容

## 示例

创建 `app/(main)/layout.tsx`：

1. 参考 `_examples/app/(main)/layout.example.tsx`
2. 在 `app/(main)/layout.tsx` 实现

## 注意

- `_examples/` 不参与构建
- 不要直接复制，理解后按需实现
