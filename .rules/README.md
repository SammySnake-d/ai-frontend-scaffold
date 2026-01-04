# Project Rules

项目规则参考文档。

## 结构说明

本项目采用 **Rule + Skill** 的分层设计：

- **Rule（常驻）**：核心约束，每次都加载
- **Skill（按需）**：详细指南，需要时加载

## 常驻 Rule

| 文件               | 内容                                                |
| ------------------ | --------------------------------------------------- |
| `project-rules.md` | 项目核心约束（目录结构、编码规范、UI 约束、工程化） |

## 按需 Skill

| Skill               | 触发场景                                       |
| ------------------- | ---------------------------------------------- |
| `frontend-coding`   | 编写组件、TypeScript 风格、Tailwind、shadcn/ui |
| `service-layer`     | 创建 Service、API 调用、前后端联调             |
| `project-structure` | 项目结构、新建模块、文件放置                   |
| `testing`           | 编写测试                                       |
| `docs`              | 文档页面                                       |

## IDE 配置

### Kiro

已配置在 `.kiro/steering/`，自动加载。

### Cursor / Windsurf

复制 `project-rules.md` 到对应目录：

```bash
# Cursor
cp .kiro/steering/project-rules.md .cursor/rules/

# Windsurf
cp .kiro/steering/project-rules.md .windsurf/rules/
```

### Claude

在 `CLAUDE.md` 中引用 `.kiro/steering/project-rules.md`。
