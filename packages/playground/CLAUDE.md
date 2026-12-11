# @napook/playground

The playground is an optional local component catalog. It renders the workspace library's real components and styles in an interactive React app. The CLI serves the built files on localhost.

## Work on an example

- [`src/examples.tsx`](./src/examples.tsx) defines the live examples and copyable JSX. Update both together and use the public package imports in snippets.
- [`src/main.tsx`](./src/main.tsx) wires up the Ceiba theme, component navigation, and clipboard action.
- [`src/styles.css`](./src/styles.css) owns the catalog layout. Make shared component styling changes in the [theme package](../theme/CLAUDE.md).

## Verify

From the repository root:

```sh
pnpm build
pnpm typecheck
node packages/playground/bin/serve.mjs --port 4177
```

Open the printed URL. Try the changed example, copy its snippet, and check it at narrow and wide viewport sizes. For CLI or packaging changes, install a packed `@napook/playground` archive in a fresh directory and run `npx zodiacs-playground --port 4177`.

[`bin/serve.mjs`](./bin/serve.mjs) serves the Vite build on `127.0.0.1`. The package includes the compiled assets and CLI. The Vite build dependencies remain development dependencies.
