# Contributing

## Prerequisites

- [Bun](https://bun.com/docs/installation)
- Node.js [`>=22.22.1`](./.node-version)

## Setup

```bash
git clone <your-fork>
cd <your-fork>
bun install
```

## Commands

| Command             | Description             |
| ------------------- | ----------------------- |
| `bun run build`     | Build once              |
| `bun run dev`       | Build in watch mode     |
| `bun run test`      | Run tests once          |
| `bun run test:dev`  | Run tests in watch mode |
| `bun run typecheck` | Type-check              |

## Guidelines

- Keep changes type-safe.
- Align API behavior with Rust `Result`/`Option` semantics where applicable.
- Add or update tests for behavior changes. Every new feature also needs benchmarks.
- Git hooks format staged files on commit.

## Before opening a PR

```bash
bun run typecheck && bun run test
```

- Keep PRs focused and small.
- Use [conventional commit](https://www.conventionalcommits.org/) messages.
