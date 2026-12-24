# Async results and options

[`AsyncResult`](../api/interfaces/AsyncResult.md) and [`AsyncOption`](../api/interfaces/AsyncOption.md) let you chain operations before awaiting. Await one to get a [`Result`](../api/type-aliases/Result.md) or an [`Option`](../api/type-aliases/Option.md).

## Getting an async value

```typescript
import { Ok } from 'results-ts';

const asyncResult = Ok(1).mapAsync(async (n) => n + 1);
//    ^? AsyncResult<number, never>

const result = await asyncResult; // Ok(2)
```

## Chaining

Async wrappers have the same chainable methods as their synchronous types:

```typescript
import { Ok, Err } from 'results-ts';

const loadUser = async (id: number) => {
    if (id === 13) return Err({ code: 'NOT_FOUND', id } as const);
    return Ok({ id, name: 'Ada' });
};

const name = await Ok(1)
    .andThenAsync(loadUser)
    .map((user) => user.name)
    .unwrapOr('anonymous');
```

Methods that end a chain, such as [`AsyncResult.unwrapOr()`](../api/interfaces/AsyncResult.md#unwrapor) and [`AsyncResult.match()`](../api/interfaces/AsyncResult.md#match), return a `Promise`.

Errors thrown in callbacks and rejected promises propagate. They do not become `Err`. See [Exception adapters](./error-handling.md#exception-adapters) for external calls that throw.

## Panics become rejections

The [methods that panic](./error-handling.md#panics) reject with `PanicError` instead of throwing it:

```typescript
import { Ok, Err } from 'results-ts';

const value = await Ok(21)
    .mapAsync(async (n) => n * 2)
    .unwrap(); // 42

// Rejects with PanicError.
await Err('boom')
    .mapAsync(async (n) => n)
    .unwrap();
// PanicError: called `Result.unwrap()` on an `Err` value: "boom"
```
