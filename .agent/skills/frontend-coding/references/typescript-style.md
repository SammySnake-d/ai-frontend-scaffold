# TypeScript Code Style Guide

This rule defines the TypeScript code style conventions for the project. Follow these rules for all TypeScript and React code.

## Parameter Passing

- **Always pass parameters as a single object** (named parameters pattern).

```ts
// ✅ Good
function doSomething({ id, name }: { id: string; name: string }) {
  /* ... */
}

// ❌ Bad
function doSomething(id: string, name: string) {
  /* ... */
}
```

## Type Safety

- **Never use `any` as a type.** Use explicit types, interfaces, or `unknown` with type guards if necessary.
- **Reuse interfaces** and place them in a `types/` directory when shared across files.

```ts
// types/user.ts
export interface User {
  id: string;
  name: string;
}

// Usage
import type { User } from '@/types/user';
```

## Imports

- **Use shorter imports** via path aliases (e.g., `@/components/...`), not relative paths like `../../components`.
- **Do not use index exports.** Use named exports and import modules directly.

```ts
// ✅ Good
import { Button } from '@/components/ui/button';

// ❌ Bad
import { Button } from '@/components/ui';
import { Button } from '../../components/ui/button';
```

## Exports

- **Use named exports**, avoid default exports.

```ts
// ✅ Good
export const Button = () => {};
export function formatDate(date: Date): string {}

// ❌ Bad
export default Button;
```

**Exception**: Next.js convention files (`page.tsx`, `layout.tsx`, `error.tsx`, etc.) allow default export.

## Functional Programming

- **Do not use classes** for business logic. Use functional methods and hooks.
- **Always wrap `if` statements in curly braces**, even for single-line blocks.

```ts
// ✅ Good
if (isActive) {
  doSomething();
}

// ❌ Bad
if (isActive) doSomething();
```

### Service Layer Exception (class allowed)

`lib/services/**` directory allows class inheritance pattern:

```ts
// ✅ Good - Service layer allows class
export class UserService extends BaseService {
  protected static readonly basePath = '/api/v1/users';

  static async list(): Promise<User[]> {
    return this.get<User[]>('/');
  }
}
```

## Error Handling

- **All try/catch must handle error branch**
- **Use early returns** to avoid deep nesting

```ts
// ✅ Good
try {
  const data = await fetchData();
  return data;
} catch (error) {
  console.error('Failed to fetch:', error);
  throw error;
}

// ❌ Bad - Ignoring error
try {
  const data = await fetchData();
} catch {}
```

## Naming Conventions

| Type              | Convention       | Example                        |
| ----------------- | ---------------- | ------------------------------ |
| Component         | PascalCase       | `UserCard`, `DataTable`        |
| Function/Variable | camelCase        | `getUserInfo`, `isLoading`     |
| Directory         | kebab-case       | `user-profile/`, `data-table/` |
| Constant          | UPPER_SNAKE_CASE | `API_BASE_URL`, `MAX_RETRY`    |
| Type/Interface    | PascalCase       | `User`, `ApiResponse`          |

## Comments and Documentation

- **Do not comment obvious things.**
- **Do not explain changes in comments.**
- **Only document extraordinary changes or complex logic.**
- **Use JSDoc or a short description for top-level functions.**

```ts
// ✅ Good - Complex logic needs explanation
/**
 * Calculate user credit score
 * @remarks Uses weighted average algorithm based on transaction history
 */
export function calculateCreditScore({ userId }: { userId: string }): number {
  // ...
}

// ❌ Bad - Obvious comment
// Get user
const user = getUser();
```

## Forms and Schemas

- **Reuse schemas** for forms (e.g., Zod schemas) and validation logic.
- **Place shared schemas in `lib/schemas/` directory**.

```ts
// lib/schemas/user.schema.ts
import { z } from 'zod';

export const createUserSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  email: z.string().email('Invalid email format'),
});

export type CreateUserInput = z.infer<typeof createUserSchema>;
```

## Utility Functions

- **Place small utility functions under `lib/utils/[function-name].ts`**.

```ts
// lib/utils/format-date.ts
export function formatDate({ date }: { date: Date }): string {
  /* ... */
}
```
