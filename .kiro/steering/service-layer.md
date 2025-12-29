---
inclusion: fileMatch
fileMatchPattern: 'lib/services/**/*.ts'
---

# Service 层开发规范

## 创建新服务

### 1. 创建目录和文件

```bash
lib/services/[domain]/
├── [domain].service.ts    # 服务实现
├── types.ts               # 类型定义
└── index.ts               # 模块导出
```

### 2. 定义类型（types.ts）

```typescript
/**
 * 资源信息
 */
export interface Resource {
  /** 资源 ID */
  id: number;
  /** 资源名称 */
  name: string;
  /** 创建时间 */
  created_at: string;
}

/**
 * 创建资源请求
 */
export interface CreateResourceRequest {
  /** 资源名称（最大 50 字符） */
  name: string;
}
```

### 3. 实现服务（[domain].service.ts）

```typescript
import { BaseService } from '../core/base.service';
import type { Resource, CreateResourceRequest } from './types';

export class ResourceService extends BaseService {
  protected static readonly basePath = '/api/v1/resources';

  /**
   * 获取资源列表
   */
  static async list(): Promise<Resource[]> {
    return this.get<Resource[]>('/');
  }

  /**
   * 创建资源
   */
  static async create(request: CreateResourceRequest): Promise<Resource> {
    return this.post<Resource>('/', request);
  }
}
```

### 4. 导出模块（index.ts）

```typescript
/**
 * 资源服务模块
 */
export { ResourceService } from './resource.service';
export type * from './types';
```

### 5. 注册到统一入口

在 `lib/services/index.ts` 中添加：

```typescript
import { ResourceService } from './resource';

const services = {
  // ... existing
  resource: ResourceService,
};

export { ResourceService } from './resource';
export type * from './resource';
```

## 方法命名规范

| 操作     | 命名      | 示例                          |
| -------- | --------- | ----------------------------- |
| 获取列表 | `list*`   | `listUsers()`                 |
| 获取单个 | `get*`    | `getUser({ id })`             |
| 创建     | `create*` | `createUser(request)`         |
| 更新     | `update*` | `updateUser({ id, ...data })` |
| 删除     | `delete*` | `deleteUser({ id })`          |

## 禁止事项

- ❌ 使用 `any` 类型
- ❌ 直接使用 `apiClient`
- ❌ 绕过 BaseService 实现 HTTP 请求
- ❌ 硬编码后端地址
