# 服务层架构文档

> **前端服务层** - 统一的 API 交互层，基于 TypeScript 和面向对象设计

## 架构设计

### 设计理念

服务层采用**分层架构**和**继承模式**，遵循以下核心原则：

1. **单一职责** - 每个服务模块负责一个业务领域
2. **类型安全** - 全量 TypeScript 类型定义，杜绝 `any`
3. **统一规范** - 所有服务遵循相同的设计模式
4. **错误分类** - 细粒度错误类型，便于精确处理
5. **可扩展性** - 基于继承的设计，易于添加新服务

## 目录结构

```
lib/services/
├── core/                      # 核心基础设施层
│   ├── api-client.ts          # HTTP 客户端
│   ├── base.service.ts        # 服务基类
│   ├── config.ts              # API 配置
│   ├── errors.ts              # 错误类型定义
│   ├── types.ts               # 核心类型
│   └── index.ts               # 核心模块导出
│
├── auth/                      # 认证服务模块
│   ├── auth.service.ts
│   ├── types.ts
│   └── index.ts
│
├── [domain]/                  # 其他业务服务
│   ├── [domain].service.ts
│   ├── types.ts
│   └── index.ts
│
├── index.ts                   # 统一导出入口
└── README.md                  # 本文档
```

## 使用示例

```typescript
// 推荐：使用统一的 services 对象
import services from '@/lib/services';

const user = await services.auth.getCurrentUser();

// 错误处理
import { ValidationError, NotFoundError } from '@/lib/services';

try {
  await services.auth.login({ username: 'test', password: '123456' });
} catch (error) {
  if (error instanceof ValidationError) {
    toast.error(error.message);
  }
}
```

## 创建新服务

1. 创建目录：`lib/services/[domain]/`
2. 创建类型文件：`types.ts`
3. 创建服务文件：`[domain].service.ts`
4. 创建导出文件：`index.ts`
5. 在 `lib/services/index.ts` 中注册

详细规范请参考 `.cursor/rules/service-layer.mdc`。
