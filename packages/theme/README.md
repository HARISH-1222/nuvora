# @nuvora/theme

Ceiba’s component styling recipes and stylesheet for Nuvora.

## Install

```sh
npm install @nuvora/core @nuvora/theme @nuvora/components
```

## Apply the Ceiba theme

Import the core stylesheet first for shared variables, then load the theme stylesheet. Pass `ceibaTheme` to `ThemeProvider` around your Nuvora components.

```tsx
import React from 'react'
import { ThemeProvider } from '@nuvora/core'
import { Button } from '@nuvora/components'
import { ceibaTheme } from '@nuvora/theme'
import '@nuvora/core/styles.css'
import '@nuvora/theme/styles.css'

export default function App() {
  return (
    <ThemeProvider themeConfig={ceibaTheme}>
      <Button variant="secondary">Continue</Button>
    </ThemeProvider>
  )
}
```

Ceiba declares Fraunces and DM Sans font stacks. Load those font files in your app if you want to use them. See the [theming guide](https://github.com/HARISH-1222/nuvora#theming) to supply your own recipes and stylesheet.
