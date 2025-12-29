---
inclusion: always
---

# 工程化规范

## 提交前检查

husky + lint-staged 自动执行：

- ESLint + Prettier（暂存文件）
- TypeScript 类型检查（全量）

## AI 约束

生成代码后确保：

1. `pnpm lint` 通过
2. `pnpm typecheck` 通过

## 常用命令

```bash
pnpm lint        # ESLint
pnpm typecheck   # 类型检查
pnpm format      # 格式化
```
