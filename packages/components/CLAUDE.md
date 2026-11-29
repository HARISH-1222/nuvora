# @zodiacs/components — Structure-Only UI Components

## Purpose
React components with **zero visual classes**. Structure, accessibility, slots, and behavior only.
Styling comes from `@zodiacs/theme` via `useTheme` hook (injected by `ThemeProvider`).

**Exports:** `.`, `./button`, `./input`, `./dialog`, `./select`, `./tabs`, `./card`

---

## Responsibilities

| Area | What |
|------|------|
| **Component structure** | JSX, slots, props, TypeScript types |
| **Headless behavior** | Radix UI primitives (Dialog, Select, Tabs, Popover, Tooltip) |
| **A11y** | Keyboard nav, focus management, ARIA (handled by Radix) |
| **Styling consumption** | `useTheme('componentKey')` → class factory → applies to elements |
| **Variant/Size/Slot types** | Derived from `const` arrays (single source of truth) |
| **Forward refs** | All components forward ref for composition |

---

## Source Files (per `exports` map)

```
packages/components/src/
├── index.ts              # Barrel: exports all components
├── button.tsx            # Button (Radix Slot + useTheme)
├── input.tsx             # Input (useTheme + Radix Label/Slot)
├── dialog.tsx            # Dialog (Radix Dialog + useTheme)
├── select.tsx            # Select (Radix Select + useTheme)
├── tabs.tsx              # Tabs (Radix Tabs + useTheme)
├── card.tsx              # Card (useTheme, no Radix needed)
├── types.ts              # Shared types: Variants, Modifiers, Slots as const + derived types
├── hooks.ts              # Internal hooks (useSlot, useId, etc.)
└── utils.ts              # clsx/cva helpers, class merging
```

---

## Component Contract Pattern (Variants/Modifiers/Slots as const)

```ts
// types.ts
export const buttonVariants = ['primary', 'secondary', 'outline', 'ghost'] as const
export const buttonSizes = ['sm', 'md', 'lg'] as const
export const buttonSlots = ['root', 'icon', 'spinner'] as const

export const inputVariants = ['default', 'error', 'success'] as const
export const inputSizes = ['sm', 'md', 'lg'] as const
export const inputSlots = ['root', 'label', 'input', 'description', 'errorMessage'] as const

export const dialogSizes = ['sm', 'md', 'lg', 'xl', 'full'] as const
export const dialogSlots = ['root', 'trigger', 'portal', 'overlay', 'content', 'title', 'description', 'close', 'footer'] as const

// ... similar for select, tabs, card

// Derived types (single source of truth)
export type ButtonVariant = typeof buttonVariants[number]
export type ButtonSize = typeof buttonSizes[number]
export type ButtonSlot = typeof buttonSlots[number]
export type ButtonProps = {
  variant?: ButtonVariant
  size?: ButtonSize
  slots?: Partial<Record<ButtonSlot, React.ReactNode>>
  // ... other props
}
```

**Why `as const`:**
- TypeScript narrows to exact union type
- Autocomplete works in consumers
- Adding variant = compile-time error if not handled

---

## Component Implementation Pattern

```tsx
// button.tsx
'use client'
import { Slot } from '@radix-ui/react-slot'
import { useTheme } from '@zodiacs/core'
import { buttonVariants, buttonSizes, buttonSlots, type ButtonProps, type ButtonVariant, type ButtonSize } from './types'
import { clsx } from 'clsx'
import { forwardRef } from 'react'

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = 'primary', size = 'md', slots, className, children, asChild = false, ...props }, ref) => {
    const { base, variants, compoundVariants, defaultVariants } = useTheme('button')

    const Comp = asChild ? Slot : 'button'
    const className = clsx(
      base,
      variants.variant?.[variant],
      variants.size?.[size],
      compoundVariants.find(cv => cv.variant === variant && cv.size === size)?.className,
      className
    )

    return (
      <Comp ref={ref} className={className} {...props}>
        {slots?.icon}
        {children}
        {slots?.spinner}
      </Comp>
    )
  }
)
Button.displayName = 'Button'
```

**Key points:**
- **`useTheme('button')`** — gets class factory from ThemeProvider (provided by theme package)
- **Radix Slot** — enables `asChild` for composition
- **clsx** — merges classes, handles conditional
- **Forward ref** — required for Radix composition
- **No visual classes in component** — all from theme

---

## Radix UI Primitives Used

| Component | Radix Primitive | A11y Handled |
|-----------|-----------------|--------------|
| Dialog | `@radix-ui/react-dialog` | Focus trap, ESC close, ARIA roles, portal |
| Select | `@radix-ui/react-select` | Keyboard nav, typeahead, ARIA combobox |
| Tabs | `@radix-ui/react-tabs` | Arrow keys, roving tabindex, ARIA tablist |
| Popover | `@radix-ui/react-popover` | Focus management, portal, dismiss |
| Tooltip | `@radix-ui/react-tooltip` | Delay, portal, ARIA describedby |

**Install when implementing:**
```bash
pnpm add @radix-ui/react-dialog @radix-ui/react-select @radix-ui/react-tabs @radix-ui/react-popover @radix-ui/react-tooltip
```

---

## Connection to Other Packages

| Package | Connection |
|---------|------------|
| **@zodiacs/core** | Consumes: `ThemeProvider`, `useTheme`, `ThemeManager` — structure components use theme context |
| **@zodiacs/theme** | Consumes: CVA recipes via `useTheme('componentKey')` — applies variant/size classes |

---

## Build Config

| File | Key Settings |
|------|--------------|
| `tsup.config.ts` | `entry: ['src/index.ts', 'src/button.ts', 'src/input.ts', 'src/dialog.ts', 'src/select.ts', 'src/tabs.ts', 'src/card.ts']`, `external: ['react', 'react-dom', '@zodiacs/core', '@zodiacs/theme']` |
| `tsconfig.json` | Extends `../../tsconfig.json`, `jsx: "react-jsx"`, `outDir: "dist"` |

---

## Commands (from package root)

```bash
pnpm build      # tsup → dist/
pnpm dev        # tsup --watch
pnpm typecheck  # tsc --noEmit
pnpm test       # vitest run
```

---

## Adding Features (Update This File)

| Feature | Files to Touch |
|---------|----------------|
| New component (e.g., Tooltip) | `tooltip.tsx` + `types.ts` (variants/slots) + `index.ts` export + `tsup.config.ts` entry + `package.json` exports |
| New variant for existing | `types.ts` (add to const array) + component file (handle in clsx) |
| New slot for existing | `types.ts` (add to slots const) + component file (render slot) |
| Radix primitive upgrade | Update component file + test a11y |
| Playwright component tests | `playwright.config.ts` + `*.spec.ts` (test rendering, a11y, interactions) |
| Storybook stories | `*.stories.tsx` per component (variant/size/slot combos) |
| Visual regression | Storybook + Playwright + Chromatic (or similar) |
| Bundle size check | `size-limit` config per component entry |

---

## Testing Strategy

| Layer | Tool | What |
|-------|------|------|
| Unit | Vitest + Testing Library | Props, slots, variant classes, forwardRef |
| Component | Playwright | Real browser, a11y tree, keyboard nav, focus |
| Visual | Storybook + Playwright | Visual regression across themes/browsers |

---

## Key Reference

- **Architecture:** `/Users/harish/Work/learn-with-ai/FE/02-Design-System.md` (L5: raw-design-system components, structure only)
- **Global CLAUDE.md:** `../../CLAUDE.md`
- **Core package:** `../core/CLAUDE.md` (ThemeProvider, useTheme, ThemeManager)
- **Theme package:** `../theme/CLAUDE.md` (CVA recipes, brand registry)