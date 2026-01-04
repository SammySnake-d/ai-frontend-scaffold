# Next.js

This rule explains how to correctly use Next.js and related technologies.

## Code Style and Structure

- Write concise, technical TypeScript code using the rules below
- Use functional and declarative programming patterns; avoid classes
- Prefer iteration and modularization over code duplication
- Use descriptive variable names with auxiliary verbs (e.g., isLoading, hasError).
- Structure files: exported component, subcomponents, helpers, static content

## Rules

- No unused variables.
- For multi-line if statements, use curly braces.
- Always handle the error function parameter and error in try/catch blocks.
- Use camelcase for variables and functions.
- Use PascalCase for constructors and React components.

## Naming Conventions

- Use lowercase with dashes for directories (e.g., components/auth-wizard).
- Use named exports; avoid default exports (e.g. export const Button = () => {})

### Default Export Exception

**Next.js App Router convention files allow default export**:

| File                   | Allow default export | Reason                            |
| ---------------------- | -------------------- | --------------------------------- |
| `app/**/page.tsx`      | ✅                   | Next.js route convention          |
| `app/**/layout.tsx`    | ✅                   | Next.js layout convention         |
| `app/**/loading.tsx`   | ✅                   | Next.js loading state convention  |
| `app/**/error.tsx`     | ✅                   | Next.js error boundary convention |
| `app/**/not-found.tsx` | ✅                   | Next.js 404 convention            |
| `app/**/template.tsx`  | ✅                   | Next.js template convention       |
| Other business modules | ❌                   | Stick to named export             |

## React Best Practices

- Implement hooks correctly (useState, useEffect, useContext, useReducer, useMemo, useCallback).
- Follow the Rules of Hooks (only call hooks at the top level, only call hooks from React functions).
- Create custom hooks to extract reusable component logic.
- Prefer composition over inheritance.
- Use children prop and render props pattern for flexible, reusable components.
- Implement React.lazy() and Suspense for code splitting.
- Use refs sparingly and mainly for DOM access.
- Prefer controlled components over uncontrolled components.
- Implement error boundaries to catch and handle errors gracefully.
- Use cleanup functions in useEffect to prevent memory leaks.
- Use short-circuit evaluation and ternary operators for conditional rendering.
- Use dynamic loading for non-critical components.

## UI and Styling

- Use Shadcn UI for component foundations from `@/components/ui`
- Implement responsive design with Tailwind CSS; use a mobile-first approach.
- Use Tailwind for utility classes and rapid prototyping.
- Implement dark mode support

## Forms and Validation

- Use controlled components for form inputs.
- Implement form validation (client-side and server-side).
- Consider using libraries like react-hook-form for complex forms.
- Use Zod for schema validation.

## Error Handling and Validation

- Prioritize error handling and edge cases.
- Handle errors and edge cases at the beginning of functions.
- Use early returns for error conditions to avoid deeply nested if statements.
- Place the happy path last in the function for improved readability.
- Avoid unnecessary else statements; use if-return pattern instead.
- Use guard clauses to handle preconditions and invalid states early.
- Implement proper error logging and user-friendly error messages.

## Accessibility (a11y)

- Use semantic HTML elements.
- Implement proper ARIA attributes.
- Ensure keyboard navigation support.

## Security

- Sanitize user inputs to prevent XSS attacks.
- Use dangerouslySetInnerHTML sparingly and only with sanitized content.

Follow latest Next.js conventions for Data Fetching, Rendering, and Routing. See [Next.js Documentation](https://nextjs.org/docs)
