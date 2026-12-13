# Nuvora

Nuvora is a themeable React component library built from the reusable patterns in the Ceiba storefront. It provides shared design tokens, a Ceiba theme, and accessible building blocks for actions, forms, and dialogs.

Nuvora is available on npm under the [@nuvora scope](https://www.npmjs.com/org/nuvora).

## Packages

| Package | What it provides |
| --- | --- |
| [`@nuvora/core`](./packages/core) | Primitive and semantic tokens, generated CSS variables, `ThemeProvider`, and `useTheme` |
| [`@nuvora/theme`](./packages/theme) | The `ceibaTheme` recipes and the stylesheet for Ceiba's appearance |
| [`@nuvora/components`](./packages/components) | React components with native HTML and Radix behavior |
| [`@nuvora/playground`](./packages/playground) | Optional local component catalog and CLI |

## Quick start

Use these packages in a React app with a bundler that supports CSS imports.

```sh
npm install @nuvora/core @nuvora/theme @nuvora/components
```

Load the core stylesheet for shared CSS variables, then the theme stylesheet for Ceiba's component styles. Pass `ceibaTheme` to `ThemeProvider` so the components inside it can read their styling recipes.

```tsx
import React from 'react'
import { ThemeProvider } from '@nuvora/core'
import { Button, Input, Label } from '@nuvora/components'
import { ceibaTheme } from '@nuvora/theme'
import '@nuvora/core/styles.css'
import '@nuvora/theme/styles.css'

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

Components can be imported from `@nuvora/components` or from the subpath in the table.

| Component | Import subpath | Usage |
| --- | --- | --- |
| `Button` | `@nuvora/components/button` | `primary`, `secondary`, and `ghost` variants in `sm` and `md` sizes |
| `Label`, `Input` | `@nuvora/components/label`, `@nuvora/components/input` | Native label and input props, linked through `htmlFor` and `id` |
| `RadioGroup`, `RadioGroupItem` | `@nuvora/components/radio-group` | Single selection with arrow-key navigation |
| `SelectableCard` | `@nuvora/components/selectable-card` | A card-shaped option within a `RadioGroup`. Pass the card's content as children. |
| `Slider` | `@nuvora/components/slider` | A horizontal, single-value slider. Provide a `label`, and pass numeric values and ranges. |
| `Switch` | `@nuvora/components/switch` | An on/off control. Give it an accessible name through a label or `aria-label`. |
| `Dialog` and its parts | `@nuvora/components/dialog` | A modal with focus management, Escape dismissal, and focus return to its trigger |

### Selection and dialogs

Render these examples inside the same `ThemeProvider` as the quick start.

```tsx
import React from 'react'
import { Button } from '@nuvora/components/button'
import {
  Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle, DialogTrigger,
} from '@nuvora/components/dialog'
import { RadioGroup } from '@nuvora/components/radio-group'
import { SelectableCard } from '@nuvora/components/selectable-card'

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

The [component playground](./packages/playground) has runnable examples and copyable code for the current components. Install and start it in your project.

```sh
npm install -D @nuvora/playground
npx nuvora-playground --port 4177
```

If you are working in the source repository, build the workspace and start the local server.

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

To test unreleased changes in a separate React app, build the workspace and make one archive per package.

```sh
pack_dir="$(mktemp -d)"
pnpm --filter @nuvora/core pack --pack-destination "$pack_dir"
pnpm --filter @nuvora/theme pack --pack-destination "$pack_dir"
pnpm --filter @nuvora/components pack --pack-destination "$pack_dir"
```

In that React app, install the three archives together with `npm install` and their file paths. This exercises the same package exports and stylesheets as a registry install.

## Contributing

Run `pnpm build` and `pnpm typecheck` before submitting a change. For a component change, also exercise its relevant keyboard, focus, and disabled behavior in a React app. See the [contributor guide](./CLAUDE.md) for the package layout and workspace commands.

## Credits and license

Interactive controls use [Radix Primitives](https://www.radix-ui.com/primitives).

Nuvora is released under the [MIT License](./LICENSE).
