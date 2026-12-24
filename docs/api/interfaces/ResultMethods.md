[**results-ts**](../index.md)

***

[results-ts](../index.md) / ResultMethods

# Interface: ResultMethods\<T, E\>

Defined in: [types/result.ts:20](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/result.ts#L20)

## Type Parameters

### T

`T`

### E

`E`

## Methods

### \[iterator\]()

> **\[iterator\]**(): `IterableIterator`\<`T`\>

Defined in: [types/result.ts:123](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/result.ts#L123)

Same as `iter`, for `for...of` and spread.

#### Returns

`IterableIterator`\<`T`\>

***

### and()

#### Call Signature

> **and**\<`U`, `E2`\>(`res`): [`Result`](../type-aliases/Result.md)\<`U`, `E` \| `E2`\>

Defined in: [types/result.ts:170](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/result.ts#L170)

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

[`Result`](../type-aliases/Result.md)\<`U`, `E` \| `E2`\>

#### Call Signature

> **and**\<`U`, `E2`\>(`res`): [`AsyncResult`](AsyncResult.md)\<`U`, `E` \| `E2`\>

Defined in: [types/result.ts:171](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/result.ts#L171)

##### Type Parameters

###### U

`U`

###### E2

`E2`

##### Parameters

###### res

`PromiseLike`\<[`Result`](../type-aliases/Result.md)\<`U`, `E2`\>\>

##### Returns

[`AsyncResult`](AsyncResult.md)\<`U`, `E` \| `E2`\>

#### Call Signature

> **and**\<`Self`, `Other`\>(`this`, `res`): `AndResult`\<`Self`, `Other`\>

Defined in: [types/result.ts:172](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/result.ts#L172)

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

> **and**\<`U`, `E2`\>(`res`): [`Result`](../type-aliases/Result.md)\<`U`, `E` \| `E2`\> \| [`AsyncResult`](AsyncResult.md)\<`U`, `E` \| `E2`\>

Defined in: [types/result.ts:176](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/result.ts#L176)

##### Type Parameters

###### U

`U`

###### E2

`E2`

##### Parameters

###### res

[`Result`](../type-aliases/Result.md)\<`U`, `E2`\> \| `PromiseLike`\<[`Result`](../type-aliases/Result.md)\<`U`, `E2`\>\>

##### Returns

[`Result`](../type-aliases/Result.md)\<`U`, `E` \| `E2`\> \| [`AsyncResult`](AsyncResult.md)\<`U`, `E` \| `E2`\>

***

### andThen()

> **andThen**\<`U`, `F`\>(`f`): [`Result`](../type-aliases/Result.md)\<`U`, `E` \| `F`\>

Defined in: [types/result.ts:183](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/result.ts#L183)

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

[`Result`](../type-aliases/Result.md)\<`U`, `E` \| `F`\>

***

### andThenAsync()

> **andThenAsync**\<`U`, `F`\>(`f`): [`AsyncResult`](AsyncResult.md)\<`U`, `E` \| `F`\>

Defined in: [types/result.ts:188](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/result.ts#L188)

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

[`AsyncResult`](AsyncResult.md)\<`U`, `E` \| `F`\>

***

### eq()

> **eq**\<`T2`, `E2`\>(`other`, `okEq?`, `errEq?`): `boolean`

Defined in: [types/result.ts:131](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/result.ts#L131)

Returns `true` if both results are `Ok` with equal values, or both are `Err` with equal errors.

Nested options and results use their own `eq`. Other payloads use `===`.
Pass `okEq` or `errEq` to compare them another way.

#### Type Parameters

##### T2

`T2`

##### E2

`E2`

#### Parameters

##### other

[`Result`](../type-aliases/Result.md)\<`T2`, `E2`\>

##### okEq?

(`a`, `b`) => `boolean`

##### errEq?

(`a`, `b`) => `boolean`

#### Returns

`boolean`

***

### err()

> **err**(): [`Option`](../type-aliases/Option.md)\<`E`\>

Defined in: [types/result.ts:53](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/result.ts#L53)

Converts `Err(error)` to `Some(error)` and `Ok` to `None`.

#### Returns

[`Option`](../type-aliases/Option.md)\<`E`\>

***

### expect()

> **expect**(`msg`): `T`

Defined in: [types/result.ts:142](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/result.ts#L142)

Returns the `Ok` value.

#### Parameters

##### msg

`string`

#### Returns

`T`

#### Throws

`PanicError` with `msg` and the error value on `Err`.

***

### expectErr()

> **expectErr**(`msg`): `E`

Defined in: [types/result.ts:156](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/result.ts#L156)

Returns the error.

#### Parameters

##### msg

`string`

#### Returns

`E`

#### Throws

`PanicError` with `msg` and the success value on `Ok`.

***

### flatten()

> **flatten**\<`U`, `F`\>(`this`): [`Result`](../type-aliases/Result.md)\<`U`, `E` \| `F`\>

Defined in: [types/result.ts:241](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/result.ts#L241)

Removes one level of nesting. The error type includes both error types.

#### Type Parameters

##### U

`U`

##### F

`F`

#### Parameters

##### this

[`Result`](../type-aliases/Result.md)\<[`Result`](../type-aliases/Result.md)\<`U`, `F`\>, `E`\>

#### Returns

[`Result`](../type-aliases/Result.md)\<`U`, `E` \| `F`\>

#### Throws

`FlattenError` if an `Ok` value is not a `Result`.

***

### inspect()

> **inspect**(`f`): [`Result`](../type-aliases/Result.md)\<`T`, `E`\>

Defined in: [types/result.ts:98](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/result.ts#L98)

Calls `f` with the `Ok` value and returns the original result.

#### Parameters

##### f

(`val`) => `void`

#### Returns

[`Result`](../type-aliases/Result.md)\<`T`, `E`\>

***

### inspectAsync()

> **inspectAsync**(`f`): [`AsyncResult`](AsyncResult.md)\<`T`, `E`\>

Defined in: [types/result.ts:103](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/result.ts#L103)

Async version of `inspect`.

#### Parameters

##### f

(`val`) => `PromiseLike`\<`void`\>

#### Returns

[`AsyncResult`](AsyncResult.md)\<`T`, `E`\>

***

### inspectErr()

> **inspectErr**(`f`): [`Result`](../type-aliases/Result.md)\<`T`, `E`\>

Defined in: [types/result.ts:108](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/result.ts#L108)

Calls `f` with the error and returns the original result.

#### Parameters

##### f

(`err`) => `void`

#### Returns

[`Result`](../type-aliases/Result.md)\<`T`, `E`\>

***

### inspectErrAsync()

> **inspectErrAsync**(`f`): [`AsyncResult`](AsyncResult.md)\<`T`, `E`\>

Defined in: [types/result.ts:113](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/result.ts#L113)

Async version of `inspectErr`.

#### Parameters

##### f

(`err`) => `PromiseLike`\<`void`\>

#### Returns

[`AsyncResult`](AsyncResult.md)\<`T`, `E`\>

***

### isErr()

> **isErr**(): `this is ErrResult<never, E>`

Defined in: [types/result.ts:37](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/result.ts#L37)

Returns `true` if the result is `Err`.

#### Returns

`this is ErrResult<never, E>`

***

### isErrAnd()

#### Call Signature

> **isErrAnd**\<`F`\>(`f`): `this is ErrResult<T, F>`

Defined in: [types/result.ts:42](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/result.ts#L42)

Returns `true` if the result is `Err` and `f` returns `true` for its error.

##### Type Parameters

###### F

`F`

##### Parameters

###### f

(`err`) => `err is F`

##### Returns

`this is ErrResult<T, F>`

#### Call Signature

> **isErrAnd**(`f`): `this is ResultMethods<T, E> & { _isOk: false } & Matched`

Defined in: [types/result.ts:43](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/result.ts#L43)

##### Parameters

###### f

(`err`) => `boolean`

##### Returns

`this is ResultMethods<T, E> & { _isOk: false } & Matched`

***

### isOk()

> **isOk**(): `this is OkResult<T, never>`

Defined in: [types/result.ts:26](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/result.ts#L26)

Returns `true` if the result is `Ok`.

#### Returns

`this is OkResult<T, never>`

***

### isOkAnd()

#### Call Signature

> **isOkAnd**\<`U`\>(`f`): `this is OkResult<U, E>`

Defined in: [types/result.ts:31](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/result.ts#L31)

Returns `true` if the result is `Ok` and `f` returns `true` for its value.

##### Type Parameters

###### U

`U`

##### Parameters

###### f

(`val`) => `val is U`

##### Returns

`this is OkResult<U, E>`

#### Call Signature

> **isOkAnd**(`f`): `this is ResultMethods<T, E> & { _isOk: true } & Matched`

Defined in: [types/result.ts:32](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/result.ts#L32)

##### Parameters

###### f

(`val`) => `boolean`

##### Returns

`this is ResultMethods<T, E> & { _isOk: true } & Matched`

***

### iter()

> **iter**(): `IterableIterator`\<`T`\>

Defined in: [types/result.ts:118](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/result.ts#L118)

Returns an iterator that yields the `Ok` value once, or nothing for `Err`.

#### Returns

`IterableIterator`\<`T`\>

***

### map()

> **map**\<`U`\>(`f`): [`Result`](../type-aliases/Result.md)\<`U`, `E`\>

Defined in: [types/result.ts:58](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/result.ts#L58)

Applies `f` to the `Ok` value.

#### Type Parameters

##### U

`U`

#### Parameters

##### f

(`val`) => `U`

#### Returns

[`Result`](../type-aliases/Result.md)\<`U`, `E`\>

***

### mapAsync()

> **mapAsync**\<`U`\>(`f`): [`AsyncResult`](AsyncResult.md)\<`U`, `E`\>

Defined in: [types/result.ts:63](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/result.ts#L63)

Async version of `map`.

#### Type Parameters

##### U

`U`

#### Parameters

##### f

(`val`) => `PromiseLike`\<`U`\>

#### Returns

[`AsyncResult`](AsyncResult.md)\<`U`, `E`\>

***

### mapErr()

> **mapErr**\<`F`\>(`f`): [`Result`](../type-aliases/Result.md)\<`T`, `F`\>

Defined in: [types/result.ts:88](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/result.ts#L88)

Applies `f` to the error.

#### Type Parameters

##### F

`F`

#### Parameters

##### f

(`err`) => `F`

#### Returns

[`Result`](../type-aliases/Result.md)\<`T`, `F`\>

***

### mapErrAsync()

> **mapErrAsync**\<`F`\>(`f`): [`AsyncResult`](AsyncResult.md)\<`T`, `F`\>

Defined in: [types/result.ts:93](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/result.ts#L93)

Async version of `mapErr`.

#### Type Parameters

##### F

`F`

#### Parameters

##### f

(`err`) => `PromiseLike`\<`F`\>

#### Returns

[`AsyncResult`](AsyncResult.md)\<`T`, `F`\>

***

### mapOr()

> **mapOr**\<`U`\>(`fallback`, `f`): `U`

Defined in: [types/result.ts:70](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/result.ts#L70)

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

`U`

***

### mapOrElse()

> **mapOrElse**\<`U`\>(`fallbackFn`, `f`): `U`

Defined in: [types/result.ts:75](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/result.ts#L75)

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

`U`

***

### mapOrElseAsync()

> **mapOrElseAsync**\<`U`\>(`fallbackFn`, `f`): `Promise`\<`U`\>

Defined in: [types/result.ts:80](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/result.ts#L80)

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

> **match**\<`U`\>(`handlers`): `U`

Defined in: [types/result.ts:254](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/result.ts#L254)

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

`U`

***

### ok()

> **ok**(): [`Option`](../type-aliases/Option.md)\<`T`\>

Defined in: [types/result.ts:48](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/result.ts#L48)

Converts `Ok(value)` to `Some(value)` and `Err` to `None`.

#### Returns

[`Option`](../type-aliases/Option.md)\<`T`\>

***

### or()

#### Call Signature

> **or**\<`T2`, `F`\>(`res`): [`Result`](../type-aliases/Result.md)\<`T` \| `T2`, `F`\>

Defined in: [types/result.ts:197](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/result.ts#L197)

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

[`Result`](../type-aliases/Result.md)\<`T` \| `T2`, `F`\>

#### Call Signature

> **or**\<`T2`, `F`\>(`res`): [`AsyncResult`](AsyncResult.md)\<`T` \| `T2`, `F`\>

Defined in: [types/result.ts:198](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/result.ts#L198)

##### Type Parameters

###### T2

`T2`

###### F

`F`

##### Parameters

###### res

`PromiseLike`\<[`Result`](../type-aliases/Result.md)\<`T2`, `F`\>\>

##### Returns

[`AsyncResult`](AsyncResult.md)\<`T` \| `T2`, `F`\>

#### Call Signature

> **or**\<`Self`, `Other`\>(`this`, `res`): `OrResult`\<`Self`, `Other`\>

Defined in: [types/result.ts:199](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/result.ts#L199)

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

> **or**\<`T2`, `F`\>(`res`): [`Result`](../type-aliases/Result.md)\<`T` \| `T2`, `F`\> \| [`AsyncResult`](AsyncResult.md)\<`T` \| `T2`, `F`\>

Defined in: [types/result.ts:203](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/result.ts#L203)

##### Type Parameters

###### T2

`T2`

###### F

`F`

##### Parameters

###### res

[`Result`](../type-aliases/Result.md)\<`T2`, `F`\> \| `PromiseLike`\<[`Result`](../type-aliases/Result.md)\<`T2`, `F`\>\>

##### Returns

[`Result`](../type-aliases/Result.md)\<`T` \| `T2`, `F`\> \| [`AsyncResult`](AsyncResult.md)\<`T` \| `T2`, `F`\>

***

### orElse()

> **orElse**\<`T2`, `F`\>(`f`): [`Result`](../type-aliases/Result.md)\<`T` \| `T2`, `F`\>

Defined in: [types/result.ts:210](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/result.ts#L210)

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

[`Result`](../type-aliases/Result.md)\<`T` \| `T2`, `F`\>

***

### orElseAsync()

> **orElseAsync**\<`T2`, `F`\>(`f`): [`AsyncResult`](AsyncResult.md)\<`T` \| `T2`, `F`\>

Defined in: [types/result.ts:215](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/result.ts#L215)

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

[`AsyncResult`](AsyncResult.md)\<`T` \| `T2`, `F`\>

***

### toString()

> **toString**(): `string`

Defined in: [types/result.ts:21](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/result.ts#L21)

#### Returns

`string`

***

### transpose()

> **transpose**\<`T`, `E`\>(`this`): [`Option`](../type-aliases/Option.md)\<[`Result`](../type-aliases/Result.md)\<`T`, `E`\>\>

Defined in: [types/result.ts:249](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/result.ts#L249)

Converts `Ok(Some(value))` to `Some(Ok(value))`, `Ok(None)` to `None`,
and `Err(error)` to `Some(Err(error))`.

#### Type Parameters

##### T

`T`

##### E

`E`

#### Parameters

##### this

[`Result`](../type-aliases/Result.md)\<[`Option`](../type-aliases/Option.md)\<`T`\>, `E`\>

#### Returns

[`Option`](../type-aliases/Option.md)\<[`Result`](../type-aliases/Result.md)\<`T`, `E`\>\>

#### Throws

`TransposeError` if an `Ok` value is not an `Option`.

***

### unwrap()

> **unwrap**(): `T`

Defined in: [types/result.ts:149](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/result.ts#L149)

Returns the `Ok` value.

#### Returns

`T`

#### Throws

`PanicError` with the error value on `Err`.

***

### unwrapErr()

> **unwrapErr**(): `E`

Defined in: [types/result.ts:163](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/result.ts#L163)

Returns the error.

#### Returns

`E`

#### Throws

`PanicError` with the success value on `Ok`.

***

### unwrapOr()

> **unwrapOr**\<`T2`\>(`fallback`): `T` \| `T2`

Defined in: [types/result.ts:224](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/result.ts#L224)

Returns the `Ok` value, or `fallback` on `Err`.

Use `unwrapOrElse` to compute the fallback only on `Err`.

#### Type Parameters

##### T2

`T2`

#### Parameters

##### fallback

`T2`

#### Returns

`T` \| `T2`

***

### unwrapOrElse()

> **unwrapOrElse**\<`T2`\>(`f`): `T` \| `T2`

Defined in: [types/result.ts:229](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/result.ts#L229)

Returns the `Ok` value, or calls `f` with the error.

#### Type Parameters

##### T2

`T2`

#### Parameters

##### f

(`err`) => `T2`

#### Returns

`T` \| `T2`

***

### unwrapOrElseAsync()

> **unwrapOrElseAsync**\<`T2`\>(`f`): `Promise`\<`T` \| `T2`\>

Defined in: [types/result.ts:234](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/result.ts#L234)

Async version of `unwrapOrElse`.

#### Type Parameters

##### T2

`T2`

#### Parameters

##### f

(`err`) => `PromiseLike`\<`T2`\>

#### Returns

`Promise`\<`T` \| `T2`\>
