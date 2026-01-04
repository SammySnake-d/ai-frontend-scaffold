# Tailwind CSS Styling Practices

This rule outlines our Tailwind CSS styling conventions.

## Core Principles (First-Class Requirements)

### 1. Design Tokens First

**Never hardcode color values**, use Tailwind design tokens:

```tsx
// ✅ Good - Use semantic tokens
className = 'bg-background text-foreground border-border';
className = 'bg-primary text-primary-foreground';
className = 'bg-card text-card-foreground';

// ❌ Bad - Hardcoded hex values
className = 'bg-[#0B0D10] text-[#FFFFFF]';
className = 'bg-[#3B82F6]';
```

**Exception**: True one-off styles (like brand logo specific colors) can use arbitrary values.

### 2. Responsive Design (Required)

All UI must support mobile and desktop:

```tsx
// ✅ Good - Mobile-first + responsive breakpoints
className = 'flex flex-col gap-4 w-full md:flex-row md:gap-8 lg:max-w-6xl';
className = 'p-4 md:p-6 lg:p-8';
className = 'text-sm md:text-base';

// ❌ Bad - Desktop only
className = 'flex gap-8 w-[1200px]';
```

### 3. Dark Mode (Required)

All components must support dark mode:

```tsx
// ✅ Good - Use semantic tokens (auto dark mode support)
className = 'bg-background text-foreground';

// ✅ Good - Explicit dark variants
className = 'bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100';

// ❌ Bad - Light mode only
className = 'bg-white text-gray-900';
```

## Class Organization

Organize Tailwind classes in logical groups:

1. Layout/positioning classes first (flex, grid, absolute, relative)
2. Sizing classes (w-, h-, min-, max-)
3. Spacing (margin/padding) (m-, p-, gap-)
4. Visual styles (colors, borders) (bg-, border-, shadow-, rounded-)
5. Typography (text-, font-, leading-)
6. Interactive states (hover:, focus:, active:)
7. Responsive variants last (sm:, md:, lg:, xl:)

Example:

```tsx
// ✅ Good - Organized
className =
  'flex flex-col gap-4 w-full p-6 bg-primary-100/20 text-sm hover:bg-primary-200/30 md:flex-row';

// ❌ Bad - Unorganized
className =
  'text-sm md:flex-row flex bg-primary-100/20 p-6 gap-4 hover:bg-primary-200/30 w-full flex-col';
```

## Responsive Design

- Mobile-first approach (base classes for mobile, prefixed classes for larger screens)
- Use responsive prefixes: `sm:`, `md:`, `lg:`, `xl:`, `2xl:`

```tsx
// Mobile vertical, md+ horizontal
className = 'flex flex-col md:flex-row';
```

## Color System

- Use semantic color naming (primary, secondary, muted, destructive)
- Apply opacity with slash notation: `bg-primary-100/20`
- Use consistent dark mode variants: `dark:bg-primary-900/10`

```tsx
className = 'bg-primary-100/20 text-primary-900 dark:bg-primary-900/10 dark:text-primary-100';
```

## Layout Patterns

- Use flex and grid for layouts
- Use gap utilities instead of margins between flex/grid children
- Container classes for width constraints: `container`, `max-w-sm`, `max-w-md` etc.

```tsx
// ✅ Good - Use gap
<div className="flex gap-4">
  <div>Item 1</div>
  <div>Item 2</div>
</div>

// ❌ Bad - Use margin
<div className="flex">
  <div className="mr-4">Item 1</div>
  <div>Item 2</div>
</div>
```

## Design System Integration

- Use consistent color palette (primary, secondary)
- Use consistent spacing scale
- Apply opacity for subtle UI elements
- Use gradient backgrounds for visual interest

```tsx
className = 'bg-gradient-to-r from-gray-50/5 via-gray-100/60 to-gray-50/5';
```

## Styling Approach

- Shadcn UI for behavior + TailwindCSS for styling
- Use `cn()` utility for conditional classes
- Leverage CVA for component variants

```tsx
import { cn } from '@/lib/utils';

export function Card({ className, ...props }: CardProps) {
  return <div className={cn('bg-card rounded-lg border p-6 shadow-sm', className)} {...props} />;
}
```

## CVA Component Variants

```tsx
import { cva, type VariantProps } from 'class-variance-authority';

const buttonVariants = cva(
  'inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors',
  {
    variants: {
      variant: {
        default: 'bg-primary text-primary-foreground hover:bg-primary/90',
        destructive: 'bg-destructive text-destructive-foreground hover:bg-destructive/90',
        outline: 'border border-input bg-background hover:bg-accent',
      },
      size: {
        default: 'h-10 px-4 py-2',
        sm: 'h-9 px-3',
        lg: 'h-11 px-8',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
);
```

## Best Practices

- Use composition and props to extend functionality.
- Follow accessibility and responsive design patterns as established in the codebase.
- Prefer functional, declarative usage and avoid class-based components.
- Avoid inline styles, use Tailwind classes.
