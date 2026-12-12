# @nuvora/theme

The package exports `ceibaTheme` from [`src/index.ts`](./src/index.ts) and Ceiba CSS from `@nuvora/theme/styles.css`. The recipes tell components which CSS classes to apply. The source stylesheet lives in [`src/styles/styles.css`](./src/styles/styles.css) and the build copies it to `dist/styles.css`.

## Use the theme

```tsx
import { ThemeProvider } from '@nuvora/core'
import { Button } from '@nuvora/components'
import { ceibaTheme } from '@nuvora/theme'
import '@nuvora/core/styles.css'
import '@nuvora/theme/styles.css'

export function Example() {
  return (
    <ThemeProvider themeConfig={ceibaTheme}>
      <Button variant="secondary">Continue</Button>
    </ThemeProvider>
  )
}
```

Core CSS provides shared variables. Theme CSS adds Ceiba-specific variables, font stacks, and component styling. Applications load the font files if they want to use Fraunces and DM Sans.

## Change a recipe

- Update the recipe and corresponding CSS together. Check the base class, supported variants, defaults, and named parts that the component reads.
- Reuse core variables where they express the role you need. Keep brand-specific class names and styling in this package.
- Check the recipe against `ThemeConfig` and the implementation in [components](../components/CLAUDE.md). Build from the workspace root and verify the changed states in the playground.
- For a new brand, provide a recipe object and its matching stylesheet. Apps select the recipes by passing the object to `ThemeProvider` and loading the corresponding CSS.
