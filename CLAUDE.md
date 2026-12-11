# Contributing to Zodiacs

Zodiacs is an MIT-licensed React design system. Ceiba is the first theme. The repository is named Zodiacs and the npm packages use the `@napook` scope. See the [README](./README.md) for installation, theming, and component examples.

## Packages

| Package | What it owns |
| --- | --- |
| [`@napook/core`](./packages/core/CLAUDE.md) | Design tokens, generated CSS variables, and React theme context |
| [`@napook/theme`](./packages/theme/CLAUDE.md) | Ceiba component recipes and CSS |
| [`@napook/components`](./packages/components/CLAUDE.md) | Button, Input, Label, Radio Group, Selectable Card, Slider, Switch, and Dialog |
| [`@napook/playground`](./packages/playground/CLAUDE.md) | Interactive examples with copyable JSX and a local CLI |

The theme depends on core. Components use core at runtime and declare core and theme as peers. The playground builds against all three. Turborepo orders build tasks from the workspace dependencies.

## Set up and verify changes

Use pnpm and a Node.js version listed in the [workspace setup](./README.md#local-development).

```sh
pnpm install
pnpm build
pnpm typecheck
node packages/playground/bin/serve.mjs --port 4177
```

Open the printed local URL. For UI changes, try the affected example with both pointer and keyboard. Check focus, disabled behavior, and accessible names where applicable. Add or update a playground example when the public component API changes.

For changes to exports, dependencies, stylesheets, or packaging, use `pnpm pack` for the affected packages and install the archives together in a separate React app. Check that the documented imports resolve and styles load. pnpm converts `workspace:*` references to real versions in the archives.

Open a pull request against `main` with a short description, how to verify the change, and any public API changes. Update the README and the relevant package guide when changing how contributors or consumers use a package.

## Release plan

- **First public release, `0.1.0`.** Ship the four packages together. Prepare the versions and publish settings, keep the workspace root private, and test the final archives in a clean React app. After maintainer review, publish the tested archives in order: core, theme, components, playground. Verify a fresh registry install.
- **Next component release.** Evaluate link composition for button-styled navigation, an outline variant, and an icon-only size together. Decide on mobile Dialog presentation separately after checking whether the behavior is reusable.
