---
name: results-ts
description: Write and review TypeScript code that uses results-ts, including Result and Option pipelines, typed errors, and AsyncResult or AsyncOption chains.
license: MIT
---

# Use results-ts

These examples use v4. Check the installed version, and follow its declarations if they differ. Keep the project's error model.

Install with the project's package manager. Import values and types from `results-ts`. Implementation and error classes are private.

Return `AsyncResult<T, E>` or `AsyncOption<T>` from async APIs, using an ordinary function. An `async` function returns a native Promise, and callers lose the wrapper's methods.

## Choose the operation

| Intent                                         | Use                                                                  |
| ---------------------------------------------- | -------------------------------------------------------------------- |
| Return a value or a recoverable error          | `Ok(value)` / `Err(error)`, typed as `Result<T, E>`                  |
| Represent presence or absence without an error | `Some(value)` / `None<T>()`, typed as `Option<T>`                    |
| Transform a success or present value           | `map`                                                                |
| Chain a function returning a Result or Option  | `andThen`                                                            |
| Transform a Result error                       | `mapErr`                                                             |
| Recover with another Result or Option          | `orElse`                                                             |
| Handle both variants at a boundary             | `match({ Ok, Err })` / `match({ Some, None })`                       |
| Compute a fallback only when needed            | `unwrapOrElse` / `mapOrElse`                                         |
| Observe without replacing the value            | `inspect` / `inspectErr` for Result errors                           |
| Convert absence to an error                    | `okOr(error)` / `okOrElse(() => error)`                              |
| Convert a Result to an Option                  | `ok()` for success / `err()` for error, discarding the other variant |

`andThen` on a Result keeps the union of error types. `orElse` replaces the error type.

## Keep failures typed

Return Err for recoverable failures. Never throw an error just to capture it in a container. Use discriminated unions for errors, and narrow unknown input before treating it as a domain type. Avoid `any` and casts that hide mismatched types.

```typescript
import { Err, Ok, type Result } from 'results-ts';

type IdError = { readonly code: 'INVALID_ID'; readonly input: string };

const parseId = (input: string): Result<number, IdError> => {
    const id = Number(input);
    return Number.isSafeInteger(id) && id > 0
        ? Ok(id)
        : Err({ code: 'INVALID_ID', input });
};

const message = parseId('42')
    .map((id) => id + 1)
    .match({
        Ok: (id) => `ID: ${id}`,
        Err: (error) => `Invalid ID: ${error.input}`
    });
// message is 'ID: 43'.
```

`unwrap` and `expect` throw on Err or None. `unwrapErr` and `expectErr` throw on Ok. Use them only when that variant would be a bug. There is no public `.value` or `.error` property.

## Avoid eager work and uncaught failures

- JavaScript evaluates arguments to `and`, `or`, `unwrapOr`, `mapOr`, and `okOr` before the call. Use the callback alternatives for work that only one variant needs.
- Errors thrown in callbacks and rejected promises propagate. They do not become Err.
- `AsyncResult` and `AsyncOption` are types, not constructors. Create wrappers through async methods.
- Option methods such as `insert`, `take`, and `replace` mutate the receiver.

## Read details for the task

- For async chains, existing Promise APIs, or external calls that throw, read [async and exceptions](references/async-and-exceptions.md).
- For nullish input, Option mutation, collecting, comparing, nested containers, or tuples, read [Option and composition](references/option-and-composition.md).
- For the full guides and API, read [llms.txt](https://results-ts.madkarma.top/llms.txt) instead of the website's HTML.

In the library repository, `src/index.ts` lists the exports and `src/types/` documents the methods.

Test both variants. For async code, also test rejected operations.
