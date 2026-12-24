[**results-ts**](../index.md)

***

[results-ts](../index.md) / AsyncResult

# Interface: AsyncResult\<T, E\>

Defined in: [types/async-result.ts:13](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/async-result.ts#L13)

An awaitable `Result<T, E>` with chainable methods.

`and` and `or` accept sync or promise-like operands. Async operands resolve
concurrently with the receiver. Either rejection propagates.

Methods that throw on `Result` reject on `AsyncResult`.

## Extends

- `PromiseLike`\<[`Result`](../type-aliases/Result.md)\<`T`, `E`\>\>

## Type Parameters

### T

`T`

### E

`E`

## Methods

### \[asyncIterator\]()

> **\[asyncIterator\]**(): `AsyncIterableIterator`\<`Awaited`\<`T`\>, `undefined`, `unknown`\>

Defined in: [types/async-result.ts:119](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/async-result.ts#L119)

Same as `iter`, for `for await...of`.

#### Returns

`AsyncIterableIterator`\<`Awaited`\<`T`\>, `undefined`, `unknown`\>

***

### and()

#### Call Signature

> **and**\<`U`, `E2`\>(`res`): `AsyncResult`\<`U`, `E` \| `E2`\>

Defined in: [types/async-result.ts:169](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/async-result.ts#L169)

Returns `res` if the result is `Ok`, otherwise the original `Err`.

Use `andThen` to compute `res` only on `Ok`.

##### Type Parameters

###### U

`U`

###### E2

`E2`

##### Parameters

###### res

[`Result`](../type-aliases/Result.md)\<`U`, `E2`\>

##### Returns

`AsyncResult`\<`U`, `E` \| `E2`\>

#### Call Signature

> **and**\<`U`, `E2`\>(`res`): `AsyncResult`\<`U`, `E` \| `E2`\>

Defined in: [types/async-result.ts:170](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/async-result.ts#L170)

##### Type Parameters

###### U

`U`

###### E2

`E2`

##### Parameters

###### res

`PromiseLike`\<[`Result`](../type-aliases/Result.md)\<`U`, `E2`\>\>

##### Returns

`AsyncResult`\<`U`, `E` \| `E2`\>

#### Call Signature

> **and**\<`Self`, `Other`\>(`this`, `res`): `AndResult`\<`Self`, `Other`\>

Defined in: [types/async-result.ts:171](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/async-result.ts#L171)

##### Type Parameters

###### Self

`Self` *extends* `ResultOperand`

###### Other

`Other` *extends* `ResultOperand`

##### Parameters

###### this

`Self`

###### res

`NotAny`\<`Other`\>

##### Returns

`AndResult`\<`Self`, `Other`\>

#### Call Signature

> **and**\<`U`, `E2`\>(`res`): `AsyncResult`\<`U`, `E` \| `E2`\>

Defined in: [types/async-result.ts:175](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/async-result.ts#L175)

##### Type Parameters

###### U

`U`

###### E2

`E2`

##### Parameters

###### res

[`Result`](../type-aliases/Result.md)\<`U`, `E2`\> \| `PromiseLike`\<[`Result`](../type-aliases/Result.md)\<`U`, `E2`\>\>

##### Returns

`AsyncResult`\<`U`, `E` \| `E2`\>

***

### andThen()

> **andThen**\<`U`, `F`\>(`f`): `AsyncResult`\<`U`, `E` \| `F`\>

Defined in: [types/async-result.ts:182](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/async-result.ts#L182)

Calls `f` with the `Ok` value, or returns the original `Err`.

#### Type Parameters

##### U

`U`

##### F

`F`

#### Parameters

##### f

(`val`) => [`Result`](../type-aliases/Result.md)\<`U`, `F`\>

#### Returns

`AsyncResult`\<`U`, `E` \| `F`\>

***

### andThenAsync()

> **andThenAsync**\<`U`, `F`\>(`f`): `AsyncResult`\<`U`, `E` \| `F`\>

Defined in: [types/async-result.ts:187](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/async-result.ts#L187)

Async version of `andThen`.

#### Type Parameters

##### U

`U`

##### F

`F`

#### Parameters

##### f

(`val`) => `PromiseLike`\<[`Result`](../type-aliases/Result.md)\<`U`, `F`\>\>

#### Returns

`AsyncResult`\<`U`, `E` \| `F`\>

***

### eq()

> **eq**\<`T2`, `E2`\>(`other`, `okEq?`, `errEq?`): `Promise`\<`boolean`\>

Defined in: [types/async-result.ts:130](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/async-result.ts#L130)

Returns `true` if both results are `Ok` with equal values, or both are `Err` with equal errors.

Compares values and errors as `Result.eq` does.

#### Type Parameters

##### T2

`T2`

##### E2

`E2`

#### Parameters

##### other

[`Result`](../type-aliases/Result.md)\<`T2`, `E2`\> \| `PromiseLike`\<[`Result`](../type-aliases/Result.md)\<`T2`, `E2`\>\>

##### okEq?

(`a`, `b`) => `boolean`

##### errEq?

(`a`, `b`) => `boolean`

#### Returns

`Promise`\<`boolean`\>

***

### err()

> **err**(): [`AsyncOption`](AsyncOption.md)\<`E`\>

Defined in: [types/async-result.ts:48](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/async-result.ts#L48)

Converts `Err(error)` to `Some(error)` and `Ok` to `None`.

#### Returns

[`AsyncOption`](AsyncOption.md)\<`E`\>

***

### expect()

> **expect**(`msg`): `Promise`\<`T`\>

Defined in: [types/async-result.ts:141](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/async-result.ts#L141)

Returns the `Ok` value.

#### Parameters

##### msg

`string`

#### Returns

`Promise`\<`T`\>

#### Throws

`PanicError` with `msg` and the error value on `Err`.

***

### expectErr()

> **expectErr**(`msg`): `Promise`\<`E`\>

Defined in: [types/async-result.ts:155](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/async-result.ts#L155)

Returns the error.

#### Parameters

##### msg

`string`

#### Returns

`Promise`\<`E`\>

#### Throws

`PanicError` with `msg` and the success value on `Ok`.

***

### flatten()

> **flatten**\<`U`, `F`\>(`this`): `AsyncResult`\<`U`, `E` \| `F`\>

Defined in: [types/async-result.ts:240](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/async-result.ts#L240)

Removes one level of nesting. The error type includes both error types.

#### Type Parameters

##### U

`U`

##### F

`F`

#### Parameters

##### this

`AsyncResult`\<[`Result`](../type-aliases/Result.md)\<`U`, `F`\>, `E`\>

#### Returns

`AsyncResult`\<`U`, `E` \| `F`\>

#### Throws

`FlattenError` if an `Ok` value is not a `Result`.

***

### inspect()

> **inspect**(`f`): `AsyncResult`\<`T`, `E`\>

Defined in: [types/async-result.ts:93](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/async-result.ts#L93)

Calls `f` with the `Ok` value and returns the original result.

#### Parameters

##### f

(`val`) => `void`

#### Returns

`AsyncResult`\<`T`, `E`\>

***

### inspectAsync()

> **inspectAsync**(`f`): `AsyncResult`\<`T`, `E`\>

Defined in: [types/async-result.ts:98](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/async-result.ts#L98)

Async version of `inspect`.

#### Parameters

##### f

(`val`) => `PromiseLike`\<`void`\>

#### Returns

`AsyncResult`\<`T`, `E`\>

***

### inspectErr()

> **inspectErr**(`f`): `AsyncResult`\<`T`, `E`\>

Defined in: [types/async-result.ts:103](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/async-result.ts#L103)

Calls `f` with the error and returns the original result.

#### Parameters

##### f

(`err`) => `void`

#### Returns

`AsyncResult`\<`T`, `E`\>

***

### inspectErrAsync()

> **inspectErrAsync**(`f`): `AsyncResult`\<`T`, `E`\>

Defined in: [types/async-result.ts:108](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/async-result.ts#L108)

Async version of `inspectErr`.

#### Parameters

##### f

(`err`) => `PromiseLike`\<`void`\>

#### Returns

`AsyncResult`\<`T`, `E`\>

***

### isErr()

> **isErr**(): `Promise`\<`boolean`\>

Defined in: [types/async-result.ts:33](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/async-result.ts#L33)

Returns `true` if the result is `Err`.

#### Returns

`Promise`\<`boolean`\>

***

### isErrAnd()

> **isErrAnd**(`f`): `Promise`\<`boolean`\>

Defined in: [types/async-result.ts:38](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/async-result.ts#L38)

Returns `true` if the result is `Err` and `f` returns `true` for its error.

#### Parameters

##### f

(`err`) => `boolean`

#### Returns

`Promise`\<`boolean`\>

***

### isOk()

> **isOk**(): `Promise`\<`boolean`\>

Defined in: [types/async-result.ts:23](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/async-result.ts#L23)

Returns `true` if the result is `Ok`.

#### Returns

`Promise`\<`boolean`\>

***

### isOkAnd()

> **isOkAnd**(`f`): `Promise`\<`boolean`\>

Defined in: [types/async-result.ts:28](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/async-result.ts#L28)

Returns `true` if the result is `Ok` and `f` returns `true` for its value.

#### Parameters

##### f

(`val`) => `boolean`

#### Returns

`Promise`\<`boolean`\>

***

### iter()

> **iter**(): `AsyncIterableIterator`\<`Awaited`\<`T`\>, `undefined`, `unknown`\>

Defined in: [types/async-result.ts:114](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/async-result.ts#L114)

Returns an async iterator that yields the `Ok` value once, or nothing for `Err`.
It awaits a promise-like payload. Source and payload rejections propagate.

#### Returns

`AsyncIterableIterator`\<`Awaited`\<`T`\>, `undefined`, `unknown`\>

***

### map()

> **map**\<`U`\>(`f`): `AsyncResult`\<`U`, `E`\>

Defined in: [types/async-result.ts:53](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/async-result.ts#L53)

Applies `f` to the `Ok` value.

#### Type Parameters

##### U

`U`

#### Parameters

##### f

(`val`) => `U`

#### Returns

`AsyncResult`\<`U`, `E`\>

***

### mapAsync()

> **mapAsync**\<`U`\>(`f`): `AsyncResult`\<`U`, `E`\>

Defined in: [types/async-result.ts:58](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/async-result.ts#L58)

Async version of `map`.

#### Type Parameters

##### U

`U`

#### Parameters

##### f

(`val`) => `PromiseLike`\<`U`\>

#### Returns

`AsyncResult`\<`U`, `E`\>

***

### mapErr()

> **mapErr**\<`F`\>(`f`): `AsyncResult`\<`T`, `F`\>

Defined in: [types/async-result.ts:83](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/async-result.ts#L83)

Applies `f` to the error.

#### Type Parameters

##### F

`F`

#### Parameters

##### f

(`err`) => `F`

#### Returns

`AsyncResult`\<`T`, `F`\>

***

### mapErrAsync()

> **mapErrAsync**\<`F`\>(`f`): `AsyncResult`\<`T`, `F`\>

Defined in: [types/async-result.ts:88](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/async-result.ts#L88)

Async version of `mapErr`.

#### Type Parameters

##### F

`F`

#### Parameters

##### f

(`err`) => `PromiseLike`\<`F`\>

#### Returns

`AsyncResult`\<`T`, `F`\>

***

### mapOr()

> **mapOr**\<`U`\>(`fallback`, `f`): `Promise`\<`U`\>

Defined in: [types/async-result.ts:65](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/async-result.ts#L65)

Calls `f` with the `Ok` value, or returns `fallback` on `Err`.

Use `mapOrElse` to compute the fallback only on `Err`.

#### Type Parameters

##### U

`U`

#### Parameters

##### fallback

`U`

##### f

(`val`) => `U`

#### Returns

`Promise`\<`U`\>

***

### mapOrElse()

> **mapOrElse**\<`U`\>(`fallbackFn`, `f`): `Promise`\<`U`\>

Defined in: [types/async-result.ts:70](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/async-result.ts#L70)

Calls `f` with the `Ok` value, or `fallbackFn` with the error.

#### Type Parameters

##### U

`U`

#### Parameters

##### fallbackFn

(`err`) => `U`

##### f

(`val`) => `U`

#### Returns

`Promise`\<`U`\>

***

### mapOrElseAsync()

> **mapOrElseAsync**\<`U`\>(`fallbackFn`, `f`): `Promise`\<`U`\>

Defined in: [types/async-result.ts:75](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/async-result.ts#L75)

Async version of `mapOrElse`.

#### Type Parameters

##### U

`U`

#### Parameters

##### fallbackFn

(`err`) => `PromiseLike`\<`U`\>

##### f

(`val`) => `PromiseLike`\<`U`\>

#### Returns

`Promise`\<`U`\>

***

### match()

> **match**\<`U`\>(`handlers`): `Promise`\<`U`\>

Defined in: [types/async-result.ts:253](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/async-result.ts#L253)

Calls the handler for the current variant.

#### Type Parameters

##### U

`U`

#### Parameters

##### handlers

###### Err

(`err`) => `U`

###### Ok

(`val`) => `U`

#### Returns

`Promise`\<`U`\>

***

### ok()

> **ok**(): [`AsyncOption`](AsyncOption.md)\<`T`\>

Defined in: [types/async-result.ts:43](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/async-result.ts#L43)

Converts `Ok(value)` to `Some(value)` and `Err` to `None`.

#### Returns

[`AsyncOption`](AsyncOption.md)\<`T`\>

***

### or()

#### Call Signature

> **or**\<`T2`, `F`\>(`res`): `AsyncResult`\<`T` \| `T2`, `F`\>

Defined in: [types/async-result.ts:196](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/async-result.ts#L196)

Returns the result if it is `Ok`, otherwise `res`.

Use `orElse` to compute `res` only on `Err`.

##### Type Parameters

###### T2

`T2`

###### F

`F`

##### Parameters

###### res

[`Result`](../type-aliases/Result.md)\<`T2`, `F`\>

##### Returns

`AsyncResult`\<`T` \| `T2`, `F`\>

#### Call Signature

> **or**\<`T2`, `F`\>(`res`): `AsyncResult`\<`T` \| `T2`, `F`\>

Defined in: [types/async-result.ts:197](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/async-result.ts#L197)

##### Type Parameters

###### T2

`T2`

###### F

`F`

##### Parameters

###### res

`PromiseLike`\<[`Result`](../type-aliases/Result.md)\<`T2`, `F`\>\>

##### Returns

`AsyncResult`\<`T` \| `T2`, `F`\>

#### Call Signature

> **or**\<`Self`, `Other`\>(`this`, `res`): `OrResult`\<`Self`, `Other`\>

Defined in: [types/async-result.ts:198](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/async-result.ts#L198)

##### Type Parameters

###### Self

`Self` *extends* `ResultOperand`

###### Other

`Other` *extends* `ResultOperand`

##### Parameters

###### this

`Self`

###### res

`NotAny`\<`Other`\>

##### Returns

`OrResult`\<`Self`, `Other`\>

#### Call Signature

> **or**\<`T2`, `F`\>(`res`): `AsyncResult`\<`T` \| `T2`, `F`\>

Defined in: [types/async-result.ts:202](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/async-result.ts#L202)

##### Type Parameters

###### T2

`T2`

###### F

`F`

##### Parameters

###### res

[`Result`](../type-aliases/Result.md)\<`T2`, `F`\> \| `PromiseLike`\<[`Result`](../type-aliases/Result.md)\<`T2`, `F`\>\>

##### Returns

`AsyncResult`\<`T` \| `T2`, `F`\>

***

### orElse()

> **orElse**\<`T2`, `F`\>(`f`): `AsyncResult`\<`T` \| `T2`, `F`\>

Defined in: [types/async-result.ts:209](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/async-result.ts#L209)

Returns the result if it is `Ok`, otherwise calls `f` with the error.

#### Type Parameters

##### T2

`T2`

##### F

`F`

#### Parameters

##### f

(`err`) => [`Result`](../type-aliases/Result.md)\<`T2`, `F`\>

#### Returns

`AsyncResult`\<`T` \| `T2`, `F`\>

***

### orElseAsync()

> **orElseAsync**\<`T2`, `F`\>(`f`): `AsyncResult`\<`T` \| `T2`, `F`\>

Defined in: [types/async-result.ts:214](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/async-result.ts#L214)

Async version of `orElse`.

#### Type Parameters

##### T2

`T2`

##### F

`F`

#### Parameters

##### f

(`err`) => `PromiseLike`\<[`Result`](../type-aliases/Result.md)\<`T2`, `F`\>\>

#### Returns

`AsyncResult`\<`T` \| `T2`, `F`\>

***

### toString()

> **toString**(): `Promise`\<`string`\>

Defined in: [types/async-result.ts:18](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/async-result.ts#L18)

Returns the result's string form. Implicit conversion does not await it, so
call `await result.toString()`.

#### Returns

`Promise`\<`string`\>

***

### transpose()

> **transpose**\<`T`, `E`\>(`this`): [`AsyncOption`](AsyncOption.md)\<[`Result`](../type-aliases/Result.md)\<`T`, `E`\>\>

Defined in: [types/async-result.ts:248](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/async-result.ts#L248)

Converts `Ok(Some(value))` to `Some(Ok(value))`, `Ok(None)` to `None`,
and `Err(error)` to `Some(Err(error))`.

#### Type Parameters

##### T

`T`

##### E

`E`

#### Parameters

##### this

`AsyncResult`\<[`Option`](../type-aliases/Option.md)\<`T`\>, `E`\>

#### Returns

[`AsyncOption`](AsyncOption.md)\<[`Result`](../type-aliases/Result.md)\<`T`, `E`\>\>

#### Throws

`TransposeError` if an `Ok` value is not an `Option`.

***

### unwrap()

> **unwrap**(): `Promise`\<`T`\>

Defined in: [types/async-result.ts:148](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/async-result.ts#L148)

Returns the `Ok` value.

#### Returns

`Promise`\<`T`\>

#### Throws

`PanicError` with the error value on `Err`.

***

### unwrapErr()

> **unwrapErr**(): `Promise`\<`E`\>

Defined in: [types/async-result.ts:162](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/async-result.ts#L162)

Returns the error.

#### Returns

`Promise`\<`E`\>

#### Throws

`PanicError` with the success value on `Ok`.

***

### unwrapOr()

> **unwrapOr**\<`T2`\>(`fallback`): `Promise`\<`T` \| `T2`\>

Defined in: [types/async-result.ts:223](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/async-result.ts#L223)

Returns the `Ok` value, or `fallback` on `Err`.

Use `unwrapOrElse` to compute the fallback only on `Err`.

#### Type Parameters

##### T2

`T2`

#### Parameters

##### fallback

`T2`

#### Returns

`Promise`\<`T` \| `T2`\>

***

### unwrapOrElse()

> **unwrapOrElse**\<`T2`\>(`f`): `Promise`\<`T` \| `T2`\>

Defined in: [types/async-result.ts:228](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/async-result.ts#L228)

Returns the `Ok` value, or calls `f` with the error.

#### Type Parameters

##### T2

`T2`

#### Parameters

##### f

(`err`) => `T2`

#### Returns

`Promise`\<`T` \| `T2`\>

***

### unwrapOrElseAsync()

> **unwrapOrElseAsync**\<`T2`\>(`f`): `Promise`\<`T` \| `T2`\>

Defined in: [types/async-result.ts:233](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/async-result.ts#L233)

Async version of `unwrapOrElse`.

#### Type Parameters

##### T2

`T2`

#### Parameters

##### f

(`err`) => `PromiseLike`\<`T2`\>

#### Returns

`Promise`\<`T` \| `T2`\>
