# @nuvora/components

Reusable React controls with native HTML and Radix behavior. Components receive their styling from a theme.

## Install

```sh
npm install @nuvora/core @nuvora/theme @nuvora/components
```

## Render a component

```tsx
import React from 'react'
import { ThemeProvider } from '@nuvora/core'
import { Button } from '@nuvora/components/button'
import { ceibaTheme } from '@nuvora/theme'
import '@nuvora/core/styles.css'
import '@nuvora/theme/styles.css'

export default function App() {
  return (
    <ThemeProvider themeConfig={ceibaTheme}>
      <Button variant="primary" size="md">Save changes</Button>
    </ThemeProvider>
  )
}
```

The package includes Button, Input, Label, Radio Group, Selectable Card, Slider, Switch, and Dialog. Browse their import paths and examples in the [component guide](https://github.com/HARISH-1222/nuvora#components).
