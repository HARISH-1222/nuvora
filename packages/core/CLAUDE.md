# @zodiacs/core — Theming Engine & Tokens

## Purpose
Foundation package. Zero internal dependencies. Everything else builds on this.

**Exports:** `.`, `./tokens`, `./theme`

---

## Responsibilities

| Area | What |
|------|------|
| **Primitive tokens (L1)** | Raw HSL channels (`--accent-h/s/l`, `--neutral-h/s/l`, `--core-base`, `--phi`) |
| **Semantic tokens (L2)** | CSS vars with meaningful names (`--control-bg-primary-idle`, `--fg-neutral-prominent`, `--elevation-*`, etc.) |
| **Light/dark cascade** | Dark default, `.light` opt-in, `.force-dark/light/inverted` utilities |
| **Auto mode** | System preference + localStorage + no-flash SSR |
| **ThemeManager** | Singleton: theme stack, `data-theme` on `<html>`, `useSyncExternalStore` for SSR |
| **ThemeProvider** | React context: injects CVA configs per component (`button`, `input`, `dialog`, etc.) |
| **useTheme hook** | Returns class factory for a component key: `{ base, variants, compoundVariants, defaultVariants }` |
| **createThemeConfig** | Factory: tokens + brand config → complete theme object for ThemeProvider |

---

## Source Files (per `exports` map)

```
packages/core/src/
├── index.ts          # Barrel: exports all public API
├── tokens.ts         # Primitive + semantic token definitions (TypeScript objects)
├── theme.ts          # ThemeManager, ThemeProvider, useTheme, createThemeConfig
├── types.ts          # Shared types (ThemeConfig, TokenSet, ColorMode, Brand)
├── css-vars.ts       # CSS variable name constants (single source of truth)
└── utils.ts          # Helpers (hsl, color-mix, alpha, etc.)
```

---

## Token Architecture (3 Tiers — from 02-Design-System.md)

### L1: Primitive Tokens (HSL Channels)
```ts
// tokens.ts
export const primitiveTokens = {
  accent: { h: 220, s: '60%', l: '50%' },
  neutral: { h: 220, s: '10%', l: '50%' },
  core: { base: '1rem', phi: 1.09 },
} as const
```
- Stored as **H S% L%** — not `hsl()` strings
- Enables runtime alpha: `hsl(var(--accent-h) var(--accent-s) var(--accent-l) / 0.5)`
- Rebrand = change 3 values

### L2: Semantic Tokens
```ts
// tokens.ts
export const semanticTokens = {
  'control-bg-primary-idle': 'var(--accent-500)',
  'control-bg-primary-hover': 'var(--accent-600)',
  'fg-neutral-prominent': 'var(--neutrals-900)',
  'elevation-md': 'var(--elevation-4)',
  // ... organized by domain: control, fg/bg, status, object, navigation, tag, expressive, elevation
} as const
```
- Meaningful names — components use these
- Split by domain (control, fg, bg, status, object, navigation, tag, expressive, elevation)
- Light/dark variants via CSS cascade

### L3: Component-Private Vars
- Defined in theme package (CVA configs map semantic → component-internal)
- Variants/states only **reassign CSS vars**, never properties
- No specificity fights, hover transitions free

---

## Theming Engine

### Two Axes

| Axis | Values | Mechanism |
|------|--------|-----------|
| **Color mode** | light / dark / auto | CSS cascade (dark default, `.light` on `<html>`), `.force-*` for scoped inversion |
| **Brand** | `default` / `ceiba` / `acme` | `ThemeManager` stack + `data-theme` attribute + `ThemeProvider` context |

### ThemeManager (Singleton)
```ts
// theme.ts
class ThemeManager {
  private themeStack: Brand[] = ['default']
  private subscribers = new Set<() => void>()

  pushTheme(brand: Brand) { this.themeStack.push(brand); this.updateDOM(); this.notify(); }
  popTheme() { this.themeStack.pop(); this.updateDOM(); this.notify(); }
  getCurrentTheme(): Brand { return this.themeStack[this.themeStack.length - 1] }
  private updateDOM() { document.documentElement.setAttribute('data-theme', this.getCurrentTheme()) }
  subscribe(fn: () => void) { this.subscribers.add(fn); return () => this.subscribers.delete(fn) }
  getSnapshot() { return this.getCurrentTheme() }
  getServerSnapshot() { return 'default' } // SSR-safe
}
```

### ThemeProvider (React Context)
```tsx
// theme.ts
interface ThemeProviderProps {
  children: React.ReactNode
  theme?: Brand           // overrides global for subtree
  themeConfig?: ThemeConfig // custom config (merges with brand defaults)
}

export const ThemeProvider = ({ children, theme, themeConfig }: ThemeProviderProps) => {
  const brand = theme || useThemeManager() // global or scoped
  const config = useMemo(() => createThemeConfig(tokens, brand, themeConfig), [brand, themeConfig])
  return <ThemeContext.Provider value={config}>{children}</ThemeContext.Provider>
}
```

### useTheme Hook
```ts
// theme.ts
export const useTheme = (componentKey: ComponentKey) => {
  const config = useContext(ThemeContext)
  return config[componentKey] // { base, variants, compoundVariants, defaultVariants }
}
```

---

## Connection to Other Packages

| Package | Connection |
|---------|------------|
| **@zodiacs/theme** | Consumes `tokens`, `ThemeManager`, `ThemeProvider`, `useTheme`, `createThemeConfig` — provides CVA recipes per brand |
| **@zodiacs/components** | Consumes `useTheme`, `ThemeProvider` — structure-only components using Radix UI |

---

## Build Config

| File | Key Settings |
|------|--------------|
| `tsup.config.ts` | `entry: ['src/index.ts', 'src/tokens.ts', 'src/theme.ts']`, `external: ['react', 'react-dom']` |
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
| New primitive token | `tokens.ts` + `css-vars.ts` |
| New semantic token | `tokens.ts` + `css-vars.ts` + light/dark CSS |
| New color mode (e.g., high-contrast) | `theme.ts` (ThemeManager) + CSS cascade |
| New brand support | `theme.ts` (ThemeManager stack) + `createThemeConfig` |
| Auto mode improvements | `theme.ts` (useWebTheme logic) |
| SSR improvements | `theme.ts` (ThemeManager.getServerSnapshot) |
| Playwright tests | Add `playwright.config.ts` + test files |
| Bundle size check | Add `size-limit` config |

---

## Key Reference

- **Architecture:** `/Users/harish/Work/learn-with-ai/FE/02-Design-System.md` (L1-L3 tokens, L4-L6 theming)
- **Global CLAUDE.md:** `../../CLAUDE.md`
- **Theme package:** `../theme/CLAUDE.md`
- **Components package:** `../components/CLAUDE.md`