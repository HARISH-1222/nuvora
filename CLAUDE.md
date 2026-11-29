# Zodiacs Design System — Global Orchestration

## Project Overview
Generic, publishable design system library extracted from Ceiba app.
- **Monorepo:** pnpm + Turborepo
- **Packages:** `@zodiacs/core`, `@zodiacs/theme`, `@zodiacs/components`
- **Publish:** npm (free tier, public)
- **Architecture reference:** `/Users/harish/Work/learn-with-ai/FE/02-Design-System.md` (DLS23 raw-design-system pattern)

---

## Monorepo Structure

```
zodiacs/
├── CLAUDE.md                 # This file — global orchestration
├── package.json              # Workspace root, turbo, changesets
├── pnpm-workspace.yaml       # packages/*
├── turbo.json                # tasks: build (dependsOn ^build), lint, test, typecheck
├── tsconfig.json             # Base strict TS config
├── .npmrc                    # shamefully-hoist, auto-install-peers
├── .gitignore
└── packages/
    ├── core/                 # Tokens, ThemeProvider, useTheme, ThemeManager, createThemeConfig
    │   └── CLAUDE.md         # Core package instructions
    ├── theme/                # Brand CVA recipes (buttonVariants, inputVariants, etc.)
    │   └── CLAUDE.md         # Theme package instructions
    └── components/           # Button, Input, Dialog, Select, Tabs, Card (Radix UI + useTheme)
        └── CLAUDE.md         # Components package instructions
```

---

## Package Dependency Graph

```
@zodiacs/core (foundation)
      ↑
@zodiacs/theme (depends on core)
      ↑
@zodiacs/components (depends on core + theme)
```

**Rule:** Changes to `core` → rebuild `theme` → rebuild `components` (Turbo handles via `dependsOn: ["^build"]`)

---

## Global Commands

| Task | Command |
|------|---------|
| Install all deps | `pnpm install` |
| Build all (correct order) | `pnpm build` |
| Watch mode (all packages) | `pnpm dev` |
| Type-check all | `pnpm typecheck` |
| Lint all | `pnpm lint` |
| Test all | `pnpm test` |
| Create changeset | `pnpm changeset` |
| Version bump + changelog | `pnpm version` |
| Publish to npm | `pnpm release` |

---

## Package-Specific Commands

Run from package directory (e.g., `cd packages/core`):

| Task | Command |
|------|---------|
| Build single package | `pnpm build` |
| Watch single package | `pnpm dev` |
| Type-check single | `pnpm typecheck` |
| Test single | `pnpm test` |

---

## Cross-Package Conventions

| Convention | Detail |
|------------|--------|
| **Exports map** | Each package defines `exports` in package.json — matches `tsup` `entry` points |
| **External deps** | Peer deps in `external` array in `tsup.config.ts` — never bundled |
| **workspace:\*** | Internal deps use `workspace:*` — symlinked during dev, real version on publish |
| **sideEffects: false** | All packages — enables tree-shaking |
| **Per-component exports** | Components package: each component has own export entry |
| **Strict TS** | All packages extend root `tsconfig.json` with `strict: true` |

---

## Release Workflow (Changesets)

1. **Make changes** in any package
2. **Build verify:** `pnpm build` (must pass)
3. **Create changeset:** `pnpm changeset` → selects packages + bump type (patch/minor/major)
4. **Version:** `pnpm version` → bumps versions, updates CHANGELOG.md per package
5. **Publish:** `pnpm release` → builds + publishes only changed packages

---

## Architecture References

| File | Purpose |
|------|---------|
| `02-Design-System.md` | Token architecture (3 tiers), theming engine, component layering (L1-L6) |
| `00-Repo-Index.md` | Monorepo structure, Nx + pnpm patterns |
| `01-Workspace-Toolchain.md` | Task pipeline, cache inputs, workspace packages |
| `packages/core/CLAUDE.md` | Core package: tokens, theming engine, ThemeManager |
| `packages/theme/CLAUDE.md` | Theme package: CVA recipes, brand registry |
| `packages/components/CLAUDE.md` | Components package: structure-only, Radix, useTheme |

---

## Adding New Features (Update Relevant CLAUDE.md)

| Feature | Files to Update |
|---------|-----------------|
| New token/semantic token | `packages/core/CLAUDE.md` + `packages/core/src/tokens.ts` |
| New theme/brand | `packages/theme/CLAUDE.md` + `packages/theme/src/brands/` |
| New component | `packages/components/CLAUDE.md` + `packages/components/src/` |
| Playwright tests | `packages/*/CLAUDE.md` + `packages/*/playwright.config.ts` |
| Storybook stories | `packages/components/CLAUDE.md` + `.storybook/` |
| CI/CD changes | This file + `.github/workflows/` |

---

## Quick Links

- [Core Package →](./packages/core/CLAUDE.md)
- [Theme Package →](./packages/theme/CLAUDE.md)
- [Components Package →](./packages/components/CLAUDE.md)