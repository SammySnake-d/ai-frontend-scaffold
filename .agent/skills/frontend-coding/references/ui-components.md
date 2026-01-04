# UI Components from @ui (Shadcn UI)

This rule explains how to use UI components from Shadcn UI.

## Overview

All components imported from `@/components/ui` are [Shadcn UI](https://ui.shadcn.com/docs) primitives. These components serve as the foundation for building user interfaces in this codebase.

## components.json Configuration

The project root `components.json` defines shadcn/ui configuration:

```json
{
  "style": "new-york",
  "rsc": true,
  "tsx": true,
  "tailwind": {
    "css": "app/globals.css",
    "baseColor": "zinc",
    "cssVariables": true
  },
  "aliases": {
    "components": "@/components",
    "utils": "@/lib/utils",
    "ui": "@/components/ui",
    "lib": "@/lib",
    "hooks": "@/hooks"
  }
}
```

**Constraints**:

- UI component output directory: `components/ui/`
- `cn()` utility function path: `lib/utils.ts`
- Style entry: `app/globals.css`
- Path aliases: `@/components`, `@/lib`, etc.

## Usage Guidelines

- **Always prefer importing UI primitives from `@/components/ui` if available**
- **Do not duplicate UI logic**—extend or compose existing `@/components/ui` components if additional functionality is needed.
- **Follow the design system**: All `@/components/ui` components are styled with Tailwind CSS and follow the project's design tokens and accessibility standards.
- **Use named imports**:

```tsx
import { Button } from '@/components/ui/button';
```

## When to use `@/components/ui` components

- For all buttons, forms, dialogs, menus, and other UI primitives, use the corresponding `@/components/ui` component.
- For custom UI, compose with `@/components/ui` components as building blocks.
- Only use third-party or custom UI code if a suitable `@/components/ui` component does not exist and cannot be composed.

## AI Constraints

- Only introduce/generate shadcn components when **actually needed**
- **Never** generate large amounts of unused UI primitives just to "look complete"
- New components must follow `components.json` configuration

## Example

```tsx
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';

export function CreateUserDialog({ open, onOpenChange }: Props) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Create User</DialogTitle>
        </DialogHeader>
        <form className="space-y-4">
          <Input placeholder="Username" />
          <Input type="email" placeholder="Email" />
        </form>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button type="submit">Create</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
```

## When to Use Radix Primitives Directly

Only when:

1. `components/ui/*` doesn't have the corresponding primitive
2. Existing primitive behavior/structure cannot be solved through composition

### Additional Constraints

- **Multiple reuse**: Must encapsulate as new `components/ui/<name>.tsx`
- **Single business**: Encapsulate as `components/common/<domain>/*` business component
- **Never**: Scatter Radix Primitive details directly in `app/*` page files

## Icons

- **Use `lucide-react` exclusively**
- No other icon libraries allowed

```tsx
// ✅ Good
import { User, Settings, LogOut } from 'lucide-react';

// ❌ Bad
import { FaUser } from 'react-icons/fa';
import { HiCog } from '@heroicons/react/24/outline';
```

## Component Hierarchy

| Level         | Directory            | Purpose                                   |
| ------------- | -------------------- | ----------------------------------------- |
| UI Primitives | `components/ui/`     | shadcn/ui base components                 |
| Layout        | `components/layout/` | Layout components (Header, Sidebar, etc.) |
| Common        | `components/common/` | Business common components                |
| Page          | `app/*/page.tsx`     | Page components (assemble UI)             |

## Design Tokens & Theme

### Color Usage

Components must use semantic color tokens, no hardcoding:

```tsx
// ✅ Good - Semantic tokens
<Card className="bg-card text-card-foreground border-border" />
<Button className="bg-primary text-primary-foreground" />
<p className="text-muted-foreground" />

// ❌ Bad - Hardcoded colors
<Card className="bg-[#1A1D23] text-[#F9FAFB]" />
```

### Responsive Design (Required)

All components must consider mobile adaptation:

```tsx
// ✅ Good - Responsive layout
<Dialog>
  <DialogContent className="w-full max-w-md sm:max-w-lg">
    <div className="flex flex-col gap-4 sm:flex-row sm:gap-6">
      {/* ... */}
    </div>
  </DialogContent>
</Dialog>

// ❌ Bad - Fixed width
<DialogContent className="w-[600px]">
```

### Dark Mode (Required)

Use semantic tokens for automatic dark mode support, or explicitly add `dark:` variants:

```tsx
// ✅ Good - Semantic tokens (auto support)
className = 'bg-background text-foreground';

// ✅ Good - Explicit dark variants
className = 'bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-700';

// ❌ Bad - Light mode only
className = 'bg-white border-gray-200';
```

## Best Practices

- Use composition and props to extend functionality.
- Follow accessibility and responsive design patterns as established in the codebase.
- Prefer functional, declarative usage and avoid class-based components.
