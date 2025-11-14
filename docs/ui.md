# UI Coding Standards

This document outlines the strict coding standards for all UI components and styling throughout the Lifting Diary project.

## Component Library

### shadcn/ui - MANDATORY

**CRITICAL RULE**: ALL UI components in this project MUST use shadcn/ui components exclusively.

- ✅ **ALLOWED**: Using shadcn/ui components from the component library
- ❌ **FORBIDDEN**: Creating custom UI components from scratch
- ❌ **FORBIDDEN**: Using other component libraries (Material-UI, Ant Design, etc.)
- ❌ **FORBIDDEN**: Building custom buttons, inputs, cards, dialogs, or any other UI primitives

### Component Usage Guidelines

1. **Always use shadcn/ui**: Before implementing any UI feature, check the [shadcn/ui documentation](https://ui.shadcn.com/) for available components
2. **Installation**: Install shadcn/ui components using the CLI:
   ```bash
   npx shadcn@latest add [component-name]
   ```
3. **Composition**: Combine shadcn/ui components to create complex layouts and features
4. **Customization**: Customize shadcn/ui components only through:
   - Tailwind CSS utility classes
   - Component props and variants
   - Theme configuration in `tailwind.config.ts`

### Available shadcn/ui Components

Common components you'll use:
- **Layout**: Card, Separator, Tabs, Sheet, Dialog, Drawer
- **Forms**: Input, Textarea, Select, Checkbox, Radio Group, Switch, Label, Form
- **Buttons**: Button (with variants)
- **Data Display**: Table, Badge, Avatar, Progress, Skeleton
- **Feedback**: Alert, Toast, Alert Dialog, Tooltip, Popover
- **Navigation**: Navigation Menu, Dropdown Menu, Command, Breadcrumb
- **Typography**: Typography components as defined by shadcn/ui

## Date Formatting

### date-fns - MANDATORY

**ALL date formatting MUST be done using the `date-fns` library.**

### Required Format

Dates throughout the application must follow this exact format:

```
1st Sep 2025
2nd Aug 2025
3rd Jan 2026
4th Jun 2024
```

### Implementation

```typescript
import { format } from 'date-fns';

// Format function for consistent date display
function formatDate(date: Date): string {
  return format(date, 'do MMM yyyy');
}

// Usage example
const displayDate = formatDate(new Date('2025-09-01')); // "1st Sep 2025"
```

### Date Formatting Rules

1. **Day**: Always include ordinal suffix (1st, 2nd, 3rd, 4th, etc.)
2. **Month**: Use 3-letter abbreviation (Jan, Feb, Mar, etc.)
3. **Year**: Use full 4-digit year
4. **Spacing**: Single space between each component
5. **Format string**: Always use `'do MMM yyyy'` with date-fns

### Installation

```bash
npm install date-fns
```

## Styling Standards

### Tailwind CSS

- Use Tailwind CSS utility classes for all styling
- Follow the Tailwind CSS best practices for responsive design
- Use the Geist font variables defined in the root layout:
  - `--font-geist-sans` for body text
  - `--font-geist-mono` for code/monospace text

### Dark Mode

- Leverage Tailwind's dark mode utilities (`dark:` prefix)
- Ensure all UI components work seamlessly in both light and dark themes

## Component File Structure

When using shadcn/ui components:

```
/components/ui/          # shadcn/ui components (auto-generated)
  ├── button.tsx
  ├── card.tsx
  ├── input.tsx
  └── ...

/components/             # Page-specific compositions only
  └── [feature]/
      └── feature-name.tsx  # Composed from shadcn/ui components
```

## Code Review Checklist

Before submitting any UI-related code, verify:

- [ ] All UI components are from shadcn/ui
- [ ] No custom UI primitives have been created
- [ ] All dates use date-fns with the `'do MMM yyyy'` format
- [ ] Tailwind CSS is used for all styling
- [ ] Components work in both light and dark modes
- [ ] Code follows TypeScript strict mode requirements

## Enforcement

These standards are **MANDATORY** and non-negotiable. Any pull request that violates these standards will be rejected.

### Examples of Violations

❌ **WRONG**: Creating a custom button component
```typescript
// DO NOT DO THIS
export function CustomButton({ children }: { children: React.ReactNode }) {
  return <button className="px-4 py-2 bg-blue-500">{children}</button>;
}
```

✅ **CORRECT**: Using shadcn/ui Button
```typescript
// DO THIS
import { Button } from "@/components/ui/button";

export function MyFeature() {
  return <Button>Click me</Button>;
}
```

❌ **WRONG**: Manual date formatting
```typescript
// DO NOT DO THIS
const dateStr = `${day}/${month}/${year}`;
```

✅ **CORRECT**: Using date-fns
```typescript
// DO THIS
import { format } from 'date-fns';
const dateStr = format(date, 'do MMM yyyy');
```

## Questions?

If you need a UI component that doesn't exist in shadcn/ui:
1. Check if it can be composed from existing shadcn/ui components
2. Check if shadcn/ui has a similar component that can be adapted
3. Consult with the team lead before considering alternatives

**Remember**: No exceptions to the shadcn/ui rule without explicit team approval.
