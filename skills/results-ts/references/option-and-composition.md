# Option and container composition

## Absence is explicit

Use `None<T>()` to give an empty Option a type. `Some(null)` and `Some(undefined)` are present values, because constructors do not convert nullish input.

```typescript
import { None, Some, type Option } from 'results-ts';

const fromNullable = <T>(value: T | null | undefined): Option<T> =>
    value === null || value === undefined ? None<T>() : Some(value);

const label = fromNullable('  Ada  ')
    .map((value) => value.trim())
    .filter((value) => value.length > 0)
    .unwrapOr('anonymous');
// label is 'Ada'. Falsy values such as 0 and false are still present.
```

`fromNullable` is a local adapter, not an export. Use the project's own if it has one.

Convert absence to an error with `okOr`, `okOrElse`, or `okOrElseAsync`.

```typescript
import { None, Some, type AsyncOption } from 'results-ts';

const normalizeName = (input: string): AsyncOption<string> =>
    Some(input)
        .mapAsync(async (value) => value.trim())
        .andThen((value) => (value.length > 0 ? Some(value) : None<string>()));

const displayName = await normalizeName('  Ada  ')
    .map((value) => value.toUpperCase())
    .unwrapOr('anonymous');
// displayName is 'ADA'.
```

## Mutation and aliases

These synchronous Option methods mutate the receiver:

| Method                          | Effect                                   | Return                                  |
| ------------------------------- | ---------------------------------------- | --------------------------------------- |
| `insert(value)`                 | Replace with Some                        | New payload                             |
| `getOrInsert(value)`            | Insert only on None                      | Current payload                         |
| `getOrInsertWith(factory)`      | Compute and insert only on None          | Current payload                         |
| `getOrInsertWithAsync(factory)` | Await and insert on None                 | Promise of payload                      |
| `take()`                        | Remove the value                         | Previous Option                         |
| `takeIf(predicate)`             | Remove if present and predicate succeeds | Removed value as Option, otherwise None |
| `replace(value)`                | Replace with Some                        | Previous Option                         |

Aliases to the same Option see these mutations, and `const` does not prevent them. Methods do not clone payloads.

```typescript
import { None } from 'results-ts';

const cached = None<number>();
const initial = cached.getOrInsertWith(() => 42); // Returns 42 and sets cached to Some(42).
const removed = cached.take(); // Returns Some(42) and leaves cached as None.
const fallback = cached.unwrapOr(0); // Returns 0.
```

Await an AsyncOption to mutate it. Concurrent calls to `getOrInsertWithAsync` share the pending factory call. Test the order before mixing it with other mutations.

## Collect, iterate, and compare

- `Result.fromIter(results)` returns `Ok` with every value or the first `Err`. `Option.fromIter(options)` returns `Some` with every value or `None`. Both stop reading at the first failure. For async results, use `Result.fromIter(await Promise.all(results))`.
- `for...of` and spread read the value of Ok or Some. Err and None yield nothing, so a loop skips errors silently. Handle errors that matter with `match`.
- `a.eq(b)` compares nested containers by value and other payloads with `===`. Pass a comparison function for objects. Do not compare containers with `===`.

## Nesting and tuples

Use `andThen` to avoid nesting and `flatten()` to remove one layer. Flattening a Result keeps `E | F`. `transpose()` swaps Result and Option:

| Input                  | Output                 |
| ---------------------- | ---------------------- |
| `Option<Result<T, E>>` | `Result<Option<T>, E>` |
| `Some(Ok(value))`      | `Ok(Some(value))`      |
| `Some(Err(error))`     | `Err(error)`           |
| `None`                 | `Ok(None)`             |
| `Result<Option<T>, E>` | `Option<Result<T, E>>` |
| `Ok(Some(value))`      | `Some(Ok(value))`      |
| `Ok(None)`             | `None`                 |
| `Err(error)`           | `Some(Err(error))`     |

Call these only on nested containers. Do not cast to bypass that, because invalid inner values throw.

`unzip()` needs an Option of a two-element tuple. Specify the tuple type if TypeScript infers an array.

```typescript
import { None, Some, type Option, type Result } from 'results-ts';

const combined = Some(1).zip(Some('Ada')); // Option<[number, string]>.
const parts = combined.unzip(); // [Option<number>, Option<string>].
const absent: Option<Result<number, string>> = None();
const transposed: Result<Option<number>, string> = absent.transpose();
// transposed is Ok(None), so an optional missing value is not an error.
```
