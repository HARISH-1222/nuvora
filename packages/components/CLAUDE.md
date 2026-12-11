# @napook/components

Components own React props, markup, and interaction behavior. They get visual classes from `useTheme(componentKey)`. Button, Input, and Label render native elements. Radio Group, Selectable Card, Slider, Switch, and Dialog use Radix primitives.

## Components and public imports

Each row is exported from `@napook/components` and from its own subpath.

| Component | Subpath | Contract |
| --- | --- | --- |
| Button | `/button` | Native button. Variants are `primary`, `secondary`, and `ghost`. Sizes are `sm` and `md`. Defaults to `type="button"`. |
| Input | `/input` | Native input props, including `id` and validation attributes. |
| Label | `/label` | Native label. Match `htmlFor` to an input's `id`. |
| RadioGroup, RadioGroupItem | `/radio-group` | Single selection with keyboard navigation. |
| SelectableCard | `/selectable-card` | Card-shaped radio item used within `RadioGroup`. |
| Slider | `/slider` | Horizontal slider with one labeled thumb and numeric values. |
| Switch | `/switch` | On/off control. Supply an accessible name through a label or `aria-label`. |
| Dialog and its parts | `/dialog` | Use `DialogTrigger`, `DialogContent`, `DialogTitle`, `DialogDescription`, and `DialogClose`. Content renders in a portal with an overlay. |

## Add or change a component

1. Implement the component in [`src/`](./src). Preserve native or Radix behavior and forward refs where applicable.
2. Update the shared `ComponentKey` in [core](../core/src/types.ts) when adding a new recipe. Add the Ceiba recipe and CSS in [theme](../theme/CLAUDE.md).
3. Keep [`src/index.ts`](./src/index.ts), [`tsup.config.ts`](./tsup.config.ts), and [`package.json`](./package.json) in sync when adding an entry point. Verify ESM, CommonJS, and type declarations in the packed package.
4. Update the example and JSX snippet in the [playground](../playground/CLAUDE.md). Check the keyboard and focus behaviors for the changed component, such as arrow navigation for Radio Group or Escape and focus return for Dialog.

Button link composition, outline styling, and an icon-only size are planned for a later release. Dialog's mobile presentation is a separate design decision.
