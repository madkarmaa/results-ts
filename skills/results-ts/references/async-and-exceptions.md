# Async chains and exception boundaries

## Choose the callback and return type

| Callback returns                                        | Use            | Result                          |
| ------------------------------------------------------- | -------------- | ------------------------------- |
| `U`                                                     | `map`          | Result or Option of U           |
| `Result<U, F>` or `Option<U>`                           | `andThen`      | A flat container                |
| `PromiseLike<U>`                                        | `mapAsync`     | AsyncResult or AsyncOption of U |
| `PromiseLike<Result<U, F>>` or `PromiseLike<Option<U>>` | `andThenAsync` | A flat async wrapper            |

Use async methods for async callbacks, even on an async wrapper. `map(async ...)` leaves a Promise in the payload. Use `filterAsync` for async predicates, and `inspectAsync` or `inspectErrAsync` for async effects.

Methods that transform values return wrappers. Methods such as `match`, `unwrapOr`, and `isOk` return native promises. Async predicates do not narrow types, so await the container first.

```typescript
import { Err, Ok, type AsyncResult, type Result } from 'results-ts';

type User = { readonly id: number; readonly name: string };
type LoadError = { readonly code: 'NOT_FOUND'; readonly id: number };

const loadUser = (id: number): AsyncResult<User, LoadError> =>
    Ok(id).andThenAsync(async (value) => {
        const result: Result<User, LoadError> =
            value === 1
                ? Ok({ id: value, name: 'Ada' })
                : Err({ code: 'NOT_FOUND', id: value });
        return result;
    });

const name = await Ok(1)
    .andThenAsync(loadUser)
    .map((user) => user.name)
    .match({
        Ok: (value) => value,
        Err: (error) => `Missing user ${error.id}`
    });
// name is 'Ada'.
```

If a dependency returns `Promise<Result<T, E>>` or `Promise<Option<T>>`, await it before chaining, or call it through `andThenAsync`. Wrappers have no `.catch` or `.finally`. Use `await` with `try`/`catch`, or `Promise.resolve(wrapper)`.

If TypeScript infers only one error variant from a callback, annotate its Result return type or pass the types, as in `andThenAsync<User, LoadError>`. Do not cast branches to silence the error.

## Reserve exception adapters for unavoidable external failures

Avoid `catchUnwind` and `catchUnwindAsync`. Use one only when an external operation throws or rejects, you cannot change that, and it has no nonthrowing or Result-returning alternative. Some Node APIs are like this. [Rust gives the same advice](https://doc.rust-lang.org/std/panic/fn.catch_unwind.html).

Code the project controls must return Err, including for HTTP status failures and invalid input. Do not wrap application pipelines, or use an adapter just to create an AsyncResult.

Wrap only the external operation. `catchUnwind(fn, onThrow?)` returns a function that produces a Result. `catchUnwindAsync(fn, onThrow?)` returns one that produces an AsyncResult, and also captures synchronous throws.

`onThrow` receives `(thrown, ...originalArgs)` and returns the error. It must be synchronous, and its own exceptions propagate. Without it, the error type is `unknown`.

Type `JSON.parse` and `response.json()` results as `unknown` until runtime validation succeeds, with an explicit `unknown` or `Promise<unknown>` return type on the adapter.

## Rejections and operand evaluation

An Err is a value, not a rejection. `mapErr`, `orElse`, and the Err handler in `match` do not catch callback exceptions, rejected operands, or panics.

`and`, `or`, `xor`, and `zip` return an async wrapper for PromiseLike operands. They resolve the operand even when they do not use its value, and its rejection propagates. On async wrappers, the receiver and operand resolve concurrently. Use `andThenAsync` or `orElseAsync` to start an operation only for one variant.
