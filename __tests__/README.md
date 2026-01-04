# 测试目录

所有测试文件统一放在 `__tests__/` 目录下，目录结构与源码保持一致。

## 目录结构

```
__tests__/
├── setup.ts                    # 全局测试配置
├── README.md                   # 本文件
├── lib/                        # lib/ 目录的测试
│   ├── utils/                  # 工具函数测试
│   │   └── *.test.ts
│   └── services/               # Service 层测试
│       └── *.test.ts
├── components/                 # 组件测试
│   ├── ui/                     # UI 组件测试
│   │   └── *.test.tsx
│   └── common/                 # 通用组件测试
│       └── *.test.tsx
└── hooks/                      # Hooks 测试
    └── *.test.ts
```

## 命名规范

- 单元测试：`*.test.ts` 或 `*.test.tsx`
- 集成测试：`*.spec.ts` 或 `*.spec.tsx`

## 常用命令

```bash
# 运行所有测试（单次）
pnpm test

# 监听模式（开发时使用）
pnpm test:watch

# 生成覆盖率报告
pnpm test:coverage

# 可视化 UI 界面
pnpm test:ui
```

## 编写测试

### 工具函数测试

```typescript
// __tests__/lib/utils/my-util.test.ts
import { describe, it, expect } from 'vitest';
import { myUtil } from '@/lib/utils/my-util';

describe('myUtil', () => {
  it('should do something', () => {
    expect(myUtil({ input: 'test' })).toBe('expected');
  });
});
```

### 组件测试

```typescript
// __tests__/components/ui/button.test.tsx
import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Button } from '@/components/ui/button';

describe('Button', () => {
  it('should render children', () => {
    render(<Button>Click me</Button>);
    expect(screen.getByText('Click me')).toBeInTheDocument();
  });
});
```

### Hook 测试

```typescript
// __tests__/hooks/use-my-hook.test.ts
import { describe, it, expect } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { useMyHook } from '@/hooks/use-my-hook';

describe('useMyHook', () => {
  it('should return initial state', () => {
    const { result } = renderHook(() => useMyHook());
    expect(result.current.value).toBe(0);
  });
});
```

## Mock 指南

### Mock 模块

```typescript
import { vi } from 'vitest';

vi.mock('@/lib/services', () => ({
  UserService: {
    getUser: vi.fn().mockResolvedValue({ id: '1', name: 'Test' }),
  },
}));
```

### Mock Next.js

`setup.ts` 已预配置 `next/navigation` 的 mock，可直接使用。

## 覆盖率要求

建议覆盖率目标：

- `lib/utils/`: 80%+
- `lib/services/`: 70%+
- `components/`: 60%+
- `hooks/`: 70%+
