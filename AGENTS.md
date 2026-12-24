# Model instructions

## Development

- Keep the README short: installing, running, and using the app. Leave out release workflow and maintainer details.
- Before introducing or refactoring package APIs, read their current official docs and migration guides, and check the installed declarations for deprecations. Use supported modern APIs and do not suppress deprecation warnings. Dependency versions must satisfy the toolchain's peer requirements.
- Use Bun as the package manager, including in instructions and examples. Switch only if the repository configuration, a lockfile, or the user says so.
- Use `cp`, `mv`, `rm`, and `mkdir` for file operations. Read or rewrite file contents only when they must change, or when no shell is available.

## TypeScript

- Type safety is mandatory. Code must compile under `strict: true` unless the project configuration says otherwise.
- Prefer explicit types and accurate inference over shortcuts. Preserve exact return types.
- Never use `any` unless nothing else works. First try generics, narrowing, type guards, conditional and mapped types, discriminated unions, `unknown`, and proper type definitions. If `any` is unavoidable, limit its scope, document why, and contain it behind typed abstractions.
- Prefer `type` aliases unless existing code uses `interface`.
- Prefer immutable patterns (`const`, readonly structures).
- Prefer discriminated unions over loose object shapes.
- Avoid unnecessary assertions (`as`).

## Code changes

- Make the smallest correct change. Keep the repository's style and do not refactor unrelated code.
- Derive code from the existing source. Reuse its naming, patterns, types, utilities, abstractions, and folder structure, and extend existing code before adding abstractions.
- Do not invent APIs, interfaces, dependencies, behavior, or project structure. Do not leave placeholder logic.
- When information is missing, ask for files instead of guessing, and state assumptions.
- New features must match the Rust standard library as closely as possible, including names and behavior. Check the [official docs](https://doc.rust-lang.org/std/) first.
- Every new feature needs both tests and benchmarks before it is done.
- Code must be production-ready and usable as is. Include imports and types only when existing code justifies them.

## Git

- Use Conventional Commits.
- Keep commit messages concise. Do not overexplain.
- Commit whenever a part of the requested work is complete. Keep each commit focused so the Git log reads like a pull request in progress.
