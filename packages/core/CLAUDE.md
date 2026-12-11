# @napook/core

Core owns design tokens, their generated stylesheet, and React theme context. It has no dependencies on other Zodiacs packages.

| Public entry | Purpose |
| --- | --- |
| `@napook/core` | Tokens, token types, `ThemeProvider`, `useTheme`, `themeManager`, and public theme types |
| `@napook/core/tokens` | Primitive and semantic tokens and their types |
| `@napook/core/theme` | Theme provider, hook, manager, and theme types |
| `@napook/core/styles.css` | Generated `:root` custom properties for primitive and semantic tokens |

## Change a token

1. Edit the primitive or semantic value in [`src/tokens.ts`](./src/tokens.ts). Semantic tokens express a purpose and can reference primitives.
2. If you add or rename a token, update its CSS variable mapping in [`src/css-vars.ts`](./src/css-vars.ts) and check dependent recipes and styles. Treat existing exported token and variable names as public API.
3. Build the package. [`generate-css.ts`](./src/generate-css.ts) pairs names with values, and [`tsup.config.ts`](./tsup.config.ts) writes `dist/styles.css`. Check the generated declarations and affected playground examples.

## Change theming behavior

The app passes `themeConfig` to `ThemeProvider`. The config can be partial and must include a recipe for every themed component rendered in that subtree. `useTheme(componentKey)` reads from the nearest provider and throws when the recipe is missing. The separate `themeManager` singleton exposes a global brand stack and can write `data-theme` on the document root. Provider recipe lookup uses React context.

See [`src/theme.ts`](./src/theme.ts) and [`src/types.ts`](./src/types.ts). For changes to the shared recipe contract or component keys, check the [theme](../theme/CLAUDE.md), [components](../components/CLAUDE.md), and [playground](../playground/CLAUDE.md) together.
