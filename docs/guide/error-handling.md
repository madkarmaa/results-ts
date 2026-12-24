# Error handling

Use [`Result`](../api/type-aliases/Result.md) for expected failures. Panic errors and argument validation errors indicate bugs in the calling code.

## Panics

These methods throw an internal `PanicError`. On async wrappers, they reject with it.

| Methods                                                                                                                                    | Panic on                           |
| ------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------- |
| [`Result.unwrap()`](../api/interfaces/ResultMethods.md#unwrap), [`Result.expect()`](../api/interfaces/ResultMethods.md#expect)             | [`Err`](../api/functions/Err.md)   |
| [`Option.unwrap()`](../api/interfaces/OptionMethods.md#unwrap), [`Option.expect()`](../api/interfaces/OptionMethods.md#expect)             | [`None`](../api/functions/None.md) |
| [`Result.unwrapErr()`](../api/interfaces/ResultMethods.md#unwraperr), [`Result.expectErr()`](../api/interfaces/ResultMethods.md#expecterr) | [`Ok`](../api/functions/Ok.md)     |

Use them only when that variant would be a bug. Otherwise, use a fallback or handle each variant:

- [`Result.unwrapOr(fallback)`](../api/interfaces/ResultMethods.md#unwrapor) and [`Option.unwrapOr(fallback)`](../api/interfaces/OptionMethods.md#unwrapor) return a default value.
- [`Result.unwrapOrElse((err) => fallback)`](../api/interfaces/ResultMethods.md#unwraporelse) and [`Option.unwrapOrElse(() => fallback)`](../api/interfaces/OptionMethods.md#unwraporelse) compute a default only when needed.
- [`Result.match({ Ok, Err })`](../api/interfaces/ResultMethods.md#match) and [`Option.match({ Some, None })`](../api/interfaces/OptionMethods.md#match) call the handler for the current variant.

```typescript
import { Ok, Err } from 'results-ts';

// Return a fallback on Err.
const n = Ok(1).unwrapOr(0); // 1
const m = Err('oops').unwrapOr(0); // 0

// Throw on Err.
const k = Ok(1).unwrap(); // 1
const bad = Err('oops').unwrap(); // throws PanicError
```

## Misuse errors

Methods check their callbacks and operands at runtime. Invalid arguments throw errors, including when untyped JavaScript or a type assertion bypasses TypeScript's checks.

The library does not export its error classes.

## Exception adapters

Avoid [`catchUnwind`](../api/functions/catchUnwind.md) and [`catchUnwindAsync`](../api/functions/catchUnwindAsync.md). Use one only when a dependency or platform API throws or rejects, you cannot change that, and it has no nonthrowing or [`Result`](../api/type-aliases/Result.md)-returning alternative. Some Node APIs are like this.

Do not use them for code you control or as a general `try`/`catch`. Return [`Err`](../api/functions/Err.md) for your own recoverable failures, including invalid input and HTTP status failures.

Wrap only the external call, and use `onThrow` to turn the thrown value into a specific error:

```typescript
import { catchUnwind } from 'results-ts';

const parseLegacyJson = catchUnwind(
    (text: string): unknown => JSON.parse(text),
    (thrown) => (thrown instanceof Error ? thrown.message : 'Invalid JSON')
);
```

## How this differs from Rust

Rust has a `match` expression. Here, [`Result.match()`](../api/interfaces/ResultMethods.md#match) and [`Option.match()`](../api/interfaces/OptionMethods.md#match) take a handler for each variant.
