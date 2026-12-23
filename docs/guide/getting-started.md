# Getting started

Install `results-ts`, then use [`Result`](../api/type-aliases/Result.md) for errors or [`Option`](../api/type-aliases/Option.md) for optional values.

## Installation

```bash
bun add results-ts
# or
npm install results-ts
# or
pnpm add results-ts
# or
deno add results-ts
# or
yarn add results-ts
```

### Browser without a bundler

This library is an ES module. To use it directly in a browser, import it from a CDN inside a `<script type="module">`:

```html
<script type="module">
    import { Ok } from 'https://unpkg.com/results-ts/dist/index.js';
    console.log(
        Ok(1)
            .map((x) => x + 1)
            .unwrap()
    ); // 2
</script>
```

## Core concepts

Use [`Result`](../api/type-aliases/Result.md) when a failed operation needs an error value. Use [`Option`](../api/type-aliases/Option.md) when a value may be absent and you do not need an error value.

## Result

[`Result<T, E>`](../api/type-aliases/Result.md) is either [`Ok(value)`](../api/functions/Ok.md) with a value of type `T`, or [`Err(error)`](../api/functions/Err.md) with an error of type `E`. Return a [`Result`](../api/type-aliases/Result.md) when callers can recover from a failure.

```typescript
import { Ok, Err } from 'results-ts';

const parseUserId = (id: string) => {
    const parsed = parseInt(id, 10);
    if (isNaN(parsed))
        return Err({
            code: 'INVALID_INPUT',
            message: 'ID must be a valid number'
        } as const);
    if (parsed <= 0)
        return Err({
            code: 'INVALID_ID',
            message: 'ID must be positive'
        } as const);
    return Ok(parsed);
};

const fetchUser = (id: number) => {
    if (id === 13)
        return Err({ code: 'NOT_FOUND', message: 'User not found' } as const);
    return Ok({ id, name: 'Alice', role: 'admin' });
};

const message = parseUserId('10')
    .map((id) => id + 3)
    .andThen(fetchUser)
    .match({
        Ok: (user) => `Welcome, ${user.role} ${user.name}!`,
        Err: (error) => {
            if (error.code === 'NOT_FOUND')
                return `Database Error: ${error.message}`;
            return `Validation Error: ${error.message}`;
        }
    });
```

> [!NOTE]
> [`Result.unwrap()`](../api/interfaces/ResultMethods.md#unwrap) and [`Result.expect()`](../api/interfaces/ResultMethods.md#expect) throw on `Err`. [`Result.unwrapErr()`](../api/interfaces/ResultMethods.md#unwraperr) and [`Result.expectErr()`](../api/interfaces/ResultMethods.md#expecterr) throw on `Ok`. Use [`Result.unwrapOr()`](../api/interfaces/ResultMethods.md#unwrapor), [`Result.unwrapOrElse()`](../api/interfaces/ResultMethods.md#unwraporelse), or [`Result.match()`](../api/interfaces/ResultMethods.md#match) for recoverable failures. See [Error handling](./error-handling.md).

## Option

[`Option<T>`](../api/type-aliases/Option.md) is either [`Some(value)`](../api/functions/Some.md) with a value of type `T`, or [`None()`](../api/functions/None.md) with no value. Use its methods to handle a value that may be absent.

```typescript
import { Some, None } from 'results-ts';

const parseNickname = (nickname?: string) => {
    if (!nickname) return None();
    const trimmed = nickname.trim();
    return trimmed.length > 0 ? Some(trimmed) : None();
};

const displayName = parseNickname('  Ada  ')
    .map((name) => name.toUpperCase())
    .match({
        Some: (name) => name,
        None: () => 'ANONYMOUS'
    });
```

Call [`None()`](../api/functions/None.md) to create an absent value. Use [`None<number>()`](../api/functions/None.md) to specify its type. Convert an [`Option`](../api/type-aliases/Option.md) to a [`Result`](../api/type-aliases/Result.md) with [`Option.okOr(err)`](../api/interfaces/OptionMethods.md#okor) or [`Option.okOrElse(() => err)`](../api/interfaces/OptionMethods.md#okorelse).

## Collecting, iterating, and comparing

[`Result.fromIter`](../api/variables/Result.md#fromiter) and [`Option.fromIter`](../api/variables/Option.md#fromiter) turn many containers into one, like Rust's `from_iter` and `collect`. They stop at the first [`Err`](../api/functions/Err.md) or [`None`](../api/functions/None.md):

```typescript
import { Err, Ok, Result } from 'results-ts';

const parsePort = (text: string) => {
    const port = Number(text);
    return Number.isInteger(port) ? Ok(port) : Err(`Invalid port: ${text}`);
};

const ports = Result.fromIter(['80', '443'].map(parsePort)); // Ok([80, 443])
const failed = Result.fromIter(['80', 'http'].map(parsePort)); // Err('Invalid port: http')
```

> [!NOTE]
> `Option` and `Result` are values as well as types, as in Rust. Keep these names for the library and rename what clashes with them: call your own component `ResultCard` instead of `Result`, and create browser options with `new window.Option()`.

`for...of` and spread read the contained value, or nothing for [`Err`](../api/functions/Err.md) and [`None`](../api/functions/None.md). Use `for await...of` with async wrappers. `console.log` prints the variant and its value in Node.js and Bun, such as `Ok({ id: 1 })`. If you print with a `depth` above 4 or without a limit, object payloads appear as `{ Ok: { id: 1 } }`, so that circular references can be marked.

[`Result.eq()`](../api/interfaces/ResultMethods.md#eq) and [`Option.eq()`](../api/interfaces/OptionMethods.md#eq) compare two containers by value, including nested ones. They compare other payloads with `===` unless you pass a comparison function:

```typescript
import { Ok, Some } from 'results-ts';

const same = Ok(Some(1)).eq(Ok(Some(1))); // true
const sameId = Some({ id: 1 }).eq(Some({ id: 1 }), (a, b) => a.id === b.id); // true
```

### Comparing results in tests

Payloads are private, so `toEqual` in Vitest cannot see that two [`Err`](../api/functions/Err.md) values differ. Register this tester in a [setup file](https://vitest.dev/config/setupfiles) to compare the errors:

```typescript
import { expect } from 'vitest';
import type { Result } from 'results-ts';

const isResult = (value: unknown): value is Result<unknown, unknown> =>
    typeof value === 'object' && value !== null && '_isOk' in value;

expect.addEqualityTesters([
    function (a: unknown, b: unknown, testers) {
        if (!isResult(a) || !isResult(b)) return undefined;
        const deepEqual = (x: unknown, y: unknown) =>
            this.equals(x, y, testers);
        return a.eq(b, deepEqual, deepEqual);
    }
]);
```

## Next steps

- [Error handling](./error-handling.md) explains panics, invalid arguments, and [`catchUnwind`](../api/functions/catchUnwind.md).
- [Async support](./async.md) covers [`AsyncResult`](../api/interfaces/AsyncResult.md) and [`AsyncOption`](../api/interfaces/AsyncOption.md).
- [API reference](../api/index.md) documents each type and method.
