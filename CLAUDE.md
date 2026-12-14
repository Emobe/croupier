# Croupier

The library: a TypeScript toolkit for building traditional card games. This repo holds the library packages only. The games live in their own repos (croupier-hearts, croupier-spades, croupier-klondike, croupier-bridge) and depend on what is published from here.

Portfolio project. Anthony writes the library code himself; Claude reviews and helps.

Each package has its own CLAUDE.md with what is specific to it. This file holds what applies everywhere.

## Working agreement

- Do NOT create or edit files in this repo unless I explicitly ask. That
  includes tooling, config, CI and docs, not only the packages.
- Your job is to guide and review: explain, hint at what to do, point at the
  right file or option, and tell me what's wrong with what I wrote.
- When I ask for a hint, give the smallest hint that unblocks me. Don't hand
  back finished code or a finished config unless I ask.
- You can write tests ONLY when I ask for them.
- Don't suggest adding dependencies without explaining why and what the
  alternative is.
- Changing a public API affects every game repo. Flag it when a change would
  break a game.

## Layout

```
packages/
  core/       published as `croupier`
  engine/
  rules/
  ai/ react/ server/     (later)
```

Dependencies only point down: core <- engine <- rules. Adapters (ai, react, server) depend on engine only. Nothing here imports from a game.

## Rules for the code

- Game state is plain JSON data, updated with pure functions. Never mutate state.
- No `Math.random()` in game logic. Randomness comes from the seed stored in the state.
- TypeScript strict mode.

## Commands

Run from the repo root:

- Install: `bun install`
- Build: `bun run build`
- Test all: `bun run test`
- Test one package: `bun run build && bun test packages/core`
- Lint: `bun run lint`
