# Shelf UI

Shelf UI is a small monorepo for building and previewing a React component library.

It currently contains:

- a shared UI package with exported components
- theme and token packages for design-system building blocks
- a Storybook app for developing and reviewing components in isolation

## Repository Layout

```text
apps/
	storybook/   Storybook development and documentation app
packages/
	ui/          React component library
	themes/      Theme package
	tokens/      Design tokens package
```

## Packages

- `@ryan-perry/shelf-ui` - main UI package that currently exports `Card`
- `@ryan-perry/shelf-ui-themes` - theme package for shared visual styling
- `@ryan-perry/shelf-ui-tokens` - token package for design primitives
- `@ryan-perry/shelf-ui-storybook` - Storybook app used to preview components

## Getting Started

This workspace uses `pnpm`.

```bash
pnpm install
```

## Development

Start Storybook from the app package:

```bash
pnpm --filter @ryan-perry/shelf-ui-storybook storybook
```

Build Storybook for static output:

```bash
pnpm --filter @ryan-perry/shelf-ui-storybook build-storybook
```

## Using The UI Package

The UI package currently exports `Card` from `packages/ui/src/index.ts`.

```tsx
import { Card } from "@ryan-perry/shelf-ui";

export function Example() {
  return <Card title="Shelf UI">A simple component example.</Card>;
}
```

## License

This project is licensed under the MIT License. See [LICENSE](LICENSE) for details.

## Notes

- The monorepo is configured in `pnpm-workspace.yaml`.
- The root package is private and currently does not define a top-level build or test workflow.
