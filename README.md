# Zodiacs

Zodiacs is a themeable React component library built from the reusable patterns in the Ceiba storefront. It provides shared design tokens, a Ceiba theme, and accessible building blocks for actions, forms, and dialogs.

The first public npm release is in preparation. You can try the library today using local package archives.

## Packages

| Package | What it provides |
| --- | --- |
| [`@napook/core`](./packages/core) | Primitive and semantic tokens, generated CSS variables, `ThemeProvider`, and `useTheme` |
| [`@napook/theme`](./packages/theme) | The `ceibaTheme` recipes and the stylesheet for Ceiba's appearance |
| [`@napook/components`](./packages/components) | React components with native HTML and Radix behavior |

## Quick start

Use these packages in a React app with a bundler that supports CSS imports. Once the packages are public, install all three together with `npm install @napook/core @napook/theme @napook/components`. For a local build, use the package archives described below.

Load the core stylesheet for shared CSS variables, then the theme stylesheet for Ceiba's component styles. Pass `ceibaTheme` to `ThemeProvider` so the components inside it can read their styling recipes.

```tsx
import React from 'react'
import { ThemeProvider } from '@napook/core'
import { Button, Input, Label } from '@napook/components'
import { ceibaTheme } from '@napook/theme'
import '@napook/core/styles.css'
import '@napook/theme/styles.css'

export default function App() {
  return (
    <ThemeProvider themeConfig={ceibaTheme}>
      <main>
        <Label htmlFor="width">Width in inches</Label>
        <Input id="width" type="number" min={24} max={96} defaultValue={60} />
        <Button variant="secondary" size="md">Review dimensions</Button>
      </main>
    </ThemeProvider>
  )
}
```

The matching `htmlFor` and `id` let the browser associate the label with the input. The app supplies the label text and valid range. Ceiba's theme supplies the shared appearance.

## Components

Components can be imported from `@napook/components` or from the subpath in the table.

| Component | Import subpath | Usage |
| --- | --- | --- |
| `Button` | `@napook/components/button` | `primary`, `secondary`, and `ghost` variants in `sm` and `md` sizes |
| `Label`, `Input` | `@napook/components/label`, `@napook/components/input` | Native label and input props, linked through `htmlFor` and `id` |
| `RadioGroup`, `RadioGroupItem` | `@napook/components/radio-group` | Single selection with arrow-key navigation |
| `SelectableCard` | `@napook/components/selectable-card` | A card-shaped option within a `RadioGroup`. Pass the card's content as children. |
| `Slider` | `@napook/components/slider` | A horizontal, single-value slider. Provide a `label`, and pass numeric values and ranges. |
| `Switch` | `@napook/components/switch` | An on/off control. Give it an accessible name through a label or `aria-label`. |
| `Dialog` and its parts | `@napook/components/dialog` | A modal with focus management, Escape dismissal, and focus return to its trigger |

### Selection and dialogs

Render these examples inside the same `ThemeProvider` as the quick start.

```tsx
import React from 'react'
import { Button } from '@napook/components/button'
import {
  Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle, DialogTrigger,
} from '@napook/components/dialog'
import { RadioGroup } from '@napook/components/radio-group'
import { SelectableCard } from '@napook/components/selectable-card'

export function MattressOptions() {
  return (
    <section>
      <RadioGroup aria-label="Mattress size" defaultValue="queen">
        <SelectableCard value="queen">Queen</SelectableCard>
        <SelectableCard value="king">King</SelectableCard>
      </RadioGroup>

      <Dialog>
        <DialogTrigger asChild><Button>Material details</Button></DialogTrigger>
        <DialogContent>
          <DialogTitle>Material specifications</DialogTitle>
          <DialogDescription>Natural cotton shell.</DialogDescription>
          <DialogClose asChild>
            <Button variant="ghost">Close</Button>
          </DialogClose>
        </DialogContent>
      </Dialog>
    </section>
  )
}
```

## Theming

Core generates shared CSS variables from TypeScript. The Ceiba theme maps component recipes to CSS classes and uses those variables for styling. A component such as `Input` reads its own recipe with `useTheme('input')` and applies the class from that recipe.

For a different brand, pass your own `themeConfig` and load the stylesheet for its recipes. A theme config can include only the components rendered under that provider. Each rendered component needs a matching recipe.

The Ceiba stylesheet declares Fraunces and DM Sans font stacks. Load those fonts in your app if you want to use them.

## Local playground

The [component playground](./packages/playground) has runnable examples and copyable code for the current components. From the repository root, build the workspace and start its local server:

```sh
pnpm build
node packages/playground/bin/serve.mjs --port 4177
```

Open the printed localhost address. Press Ctrl+C to stop the server.

## Local development

For workspace builds, use Node.js 20.19+ on the 20.x line or Node.js 22.12+, pnpm, and Turborepo. From the repository root:

```sh
pnpm install
pnpm build
pnpm typecheck
```

To try the packages in a separate React app before release, build the workspace and make one archive per package:

```sh
pack_dir="$(mktemp -d)"
pnpm --filter @napook/core pack --pack-destination "$pack_dir"
pnpm --filter @napook/theme pack --pack-destination "$pack_dir"
pnpm --filter @napook/components pack --pack-destination "$pack_dir"
```

In that React app, install the three archives together with `npm install` and their file paths. This exercises the same package exports and stylesheets as a registry install.

## Contributing

Run `pnpm build` and `pnpm typecheck` before submitting a change. For a component change, also exercise its relevant keyboard, focus, and disabled behavior in a React app. See the [contributor guide](./CLAUDE.md) for the package layout and workspace commands.

## Credits and license

Interactive controls use [Radix Primitives](https://www.radix-ui.com/primitives).

Zodiacs is released under the [MIT License](./LICENSE).
