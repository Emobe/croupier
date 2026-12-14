# Croupier

A TypeScript toolkit for building traditional card games. Under restructure: the packages are not yet implemented.

| Folder            | Package           | Depends on        |
| ----------------- | ----------------- | ----------------- |
| `packages/core`   | `croupier`        | nothing           |
| `packages/engine` | `croupier-engine` | `croupier`        |
| `packages/rules`  | `croupier-rules`  | `croupier-engine` |

The previous version (`croupier` 3.x) is kept for reference in `legacy/` and at the `pre-monorepo` tag.

## Development

```sh
bun install
bun run build
bun run test
bun run lint
```
