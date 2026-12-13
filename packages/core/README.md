# @nuvora/core

Design tokens, generated CSS custom properties, and React theme context for Nuvora.

## Install

```sh
npm install @nuvora/core
```

## Use the tokens

Import the generated stylesheet once in your app to make the CSS custom properties available.

```ts
import '@nuvora/core/styles.css'
import { primitiveTokens, semanticTokens } from '@nuvora/core/tokens'

const spacing = primitiveTokens.spacing[2]
const primaryControlColor = semanticTokens['control-bg-primary-idle']
```

Wrap themed components in `ThemeProvider` and pass a `themeConfig` with a recipe for each component you render. `useTheme(componentKey)` reads the matching recipe from the nearest provider.

For a complete React example with the Ceiba theme, see the [Nuvora quick start](https://github.com/HARISH-1222/nuvora#quick-start).
