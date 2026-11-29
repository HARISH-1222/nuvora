# @zodiacs/theme — Brand CVA Recipes

## Purpose
Provides **CVA (Class Variance Authority) configs** for each component per brand.
Consumes `@zodiacs/core` tokens + theming engine.

**Exports:** `.` (re-exports all component variants)

---

## Responsibilities

| Area | What |
|------|------|
| **Component CVA recipes** | `buttonVariants`, `inputVariants`, `dialogVariants`, `selectVariants`, `tabsVariants`, `cardVariants` |
| **Brand registry** | `themeRegistry[brand].getThemeProviderProps()` — maps brand → ThemeProvider config |
| **Default brand** | Generic brand (not Ceiba-specific) — extensible for future brands |
| **Compound variants** | Specific combo handling (e.g., `size: 'sm' + variant: 'primary'` → smaller text) |
| **Default variants** | Sensible defaults so components work without props |

---

## Source Files

```
packages/theme/src/
├── index.ts              # Barrel: exports all variants + themeRegistry
├── brands/
│   ├── default/          # Current generic brand
│   │   ├── button.ts     # buttonVariants (CVA)
│   │   ├── input.ts      # inputVariants
│   │   ├── dialog.ts     # dialogVariants
│   │   ├── select.ts     # selectVariants
│   │   ├── tabs.ts       # tabsVariants
│   │   ├── card.ts       # cardVariants
│   │   └── index.ts      # Re-exports all for default brand
│   ├── ceiba/            # Future: Ceiba brand (add later)
│   └── acme/             # Future: Acme brand (add later)
├── registry.ts           # themeRegistry: brand → getThemeProviderProps()
└── types.ts              # Brand type, ComponentKey, VariantConfig types
```

---

## CVA Pattern (from 02-Design-System.md L6)

Each component variant file:

```ts
// brands/default/button.ts
import { cva } from 'class-variance-authority'
import { semanticTokens } from '@zodiacs/core/tokens'

export const buttonVariants = cva(
  // Base classes (structure only, no visual)
  'inline-flex items-center justify-center rounded font-medium transition focus-visible:outline-none focus-visible:ring-2',
  {
    variants: {
      variant: {
        primary: `bg-[hsl(var(${semanticTokens['control-bg-primary-idle'])}))] text-[hsl(var(${semanticTokens['control-fg-primary-idle'])}))] hover:bg-[hsl(var(${semanticTokens['control-bg-primary-hover'])}))]`,
        secondary: `bg-[hsl(var(${semanticTokens['control-bg-secondary-idle'])}))] text-[hsl(var(${semanticTokens['control-fg-secondary-idle'])}))] hover:bg-[hsl(var(${semanticTokens['control-bg-secondary-hover'])}))]`,
        outline: `border border-[hsl(var(${semanticTokens['control-border-primary-idle'])}))] hover:bg-[hsl(var(${semanticTokens['control-bg-primary-hover'])}))]`,
        ghost: `hover:bg-[hsl(var(${semanticTokens['control-bg-tertiary-hover'])}))]`,
      },
      size: {
        sm: 'px-2 py-1 text-sm gap-1',
        md: 'px-4 py-2 gap-2',
        lg: 'px-6 py-3 text-lg gap-2',
      },
    },
    compoundVariants: [
      { size: 'sm', variant: 'primary', className: 'text-xs' },
    ],
    defaultVariants: { variant: 'primary', size: 'md' },
  }
)
```

**Key points:**
- **No hardcoded colors** — uses semantic tokens from `@zodiacs/core`
- **CSS variable references** — `hsl(var(--token-name))` for Tailwind compatibility
- **Compound variants** — handle specific combinations
- **Default variants** — component works without props

---

## Brand Registry

```ts
// registry.ts
import type { Brand, ThemeProviderProps } from './types'
import { defaultBrand } from './brands/default'

export const themeRegistry: Record<Brand, { getThemeProviderProps: (config?: Partial<ThemeConfig>) => ThemeProviderProps }> = {
  default: {
    getThemeProviderProps: (config) => defaultBrand.getThemeProviderProps(config),
  },
  // ceiba: { getThemeProviderProps: ceibaBrand.getThemeProviderProps }, // add later
  // acme: { getThemeProviderProps: acmeBrand.getThemeProviderProps },   // add later
} as const
```

**Usage in ThemeProvider (core):**
```ts
// core/theme.ts
const brand = useThemeManager() // or scoped prop
const themeProviderProps = themeRegistry[brand].getThemeProviderProps(customConfig)
return <ThemeContext.Provider value={themeProviderProps}>{children}</ThemeContext.Provider>
```

---

## Connection to Other Packages

| Package | Connection |
|---------|------------|
| **@zodiacs/core** | Consumes: `semanticTokens`, `ThemeManager`, `createThemeConfig` — provides CVA recipes to ThemeProvider |
| **@zodiacs/components** | Consumes: CVA recipes via `useTheme('button')` — applies class factories to Radix primitives |

---

## Build Config

| File | Key Settings |
|------|--------------|
| `tsup.config.ts` | `entry: ['src/index.ts']`, `external: ['react', 'react-dom', '@zodiacs/core', 'class-variance-authority']` |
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
| New component variant | `brands/default/<component>.ts` + `index.ts` + `registry.ts` |
| New brand (e.g., Ceiba) | `brands/ceiba/` (mirror default) + add to `registry.ts` + `types.ts` |
| Compound variant for existing | Edit component variant file |
| Change default variant | Edit component variant file `defaultVariants` |
| Token reference update | Update semantic token references in variant files |
| Playwright tests | Add `playwright.config.ts` + test files for visual regression |
| Storybook stories | Add `.stories.tsx` files per component variant |
| Bundle size check | Add `size-limit` config |

---

## Key Reference

- **Architecture:** `/Users/harish/Work/learn-with-ai/FE/02-Design-System.md` (L6: Theme packages, CVA configs)
- **Global CLAUDE.md:** `../../CLAUDE.md`
- **Core package:** `../core/CLAUDE.md` (tokens, ThemeManager, ThemeProvider)
- **Components package:** `../components/CLAUDE.md` (Radix primitives, useTheme consumption)