[**results-ts**](../index.md)

***

[results-ts](../index.md) / AsyncOption

# Interface: AsyncOption\<T\>

Defined in: [types/async-option.ts:23](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/async-option.ts#L23)

An awaitable `Option<T>` with chainable methods.

`and`, `or`, `xor`, and `zip` accept sync or promise-like operands. Async
operands resolve concurrently with the receiver. Either rejection propagates.

Methods that throw on `Option` reject on `AsyncOption`.

Await the wrapper to use the methods that mutate an `Option`: `insert`,
`getOrInsert`, `getOrInsertWith`, `getOrInsertWithAsync`, `take`, `takeIf`,
and `replace`.

## Extends

- `PromiseLike`\<[`Option`](../type-aliases/Option.md)\<`T`\>\>

## Type Parameters

### T

`T`

## Methods

### \[asyncIterator\]()

> **\[asyncIterator\]**(): `AsyncIterableIterator`\<`Awaited`\<`T`\>, `undefined`, `unknown`\>

Defined in: [types/async-option.ts:141](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/async-option.ts#L141)

Same as `iter`, for `for await...of`.

#### Returns

`AsyncIterableIterator`\<`Awaited`\<`T`\>, `undefined`, `unknown`\>

***

### and()

#### Call Signature

> **and**\<`U`\>(`optb`): `AsyncOption`\<`U`\>

Defined in: [types/async-option.ts:160](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/async-option.ts#L160)

Returns `optb` if the option is `Some`, otherwise `None`.

##### Type Parameters

###### U

`U`

##### Parameters

###### optb

[`Option`](../type-aliases/Option.md)\<`U`\>

##### Returns

`AsyncOption`\<`U`\>

#### Call Signature

> **and**\<`U`\>(`optb`): `AsyncOption`\<`U`\>

Defined in: [types/async-option.ts:161](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/async-option.ts#L161)

##### Type Parameters

###### U

`U`

##### Parameters

###### optb

`PromiseLike`\<[`Option`](../type-aliases/Option.md)\<`U`\>\>

##### Returns

`AsyncOption`\<`U`\>

#### Call Signature

> **and**\<`Self`, `Other`\>(`this`, `optb`): `AndOption`\<`Self`, `Other`\>

Defined in: [types/async-option.ts:162](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/async-option.ts#L162)

##### Type Parameters

###### Self

`Self` *extends* `OptionOperand`

###### Other

`Other` *extends* `OptionOperand`

##### Parameters

###### this

`Self`

###### optb

`NotAny`\<`Other`\>

##### Returns

`AndOption`\<`Self`, `Other`\>

#### Call Signature

> **and**\<`U`\>(`optb`): `AsyncOption`\<`U`\>

Defined in: [types/async-option.ts:166](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/async-option.ts#L166)

##### Type Parameters

###### U

`U`

##### Parameters

###### optb

[`Option`](../type-aliases/Option.md)\<`U`\> \| `PromiseLike`\<[`Option`](../type-aliases/Option.md)\<`U`\>\>

##### Returns

`AsyncOption`\<`U`\>

***

### andThen()

> **andThen**\<`U`\>(`f`): `AsyncOption`\<`U`\>

Defined in: [types/async-option.ts:171](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/async-option.ts#L171)

Calls `f` with the `Some` value, or returns `None`.

#### Type Parameters

##### U

`U`

#### Parameters

##### f

(`val`) => [`Option`](../type-aliases/Option.md)\<`U`\>

#### Returns

`AsyncOption`\<`U`\>

***

### andThenAsync()

> **andThenAsync**\<`U`\>(`f`): `AsyncOption`\<`U`\>

Defined in: [types/async-option.ts:176](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/async-option.ts#L176)

Async version of `andThen`.

#### Type Parameters

##### U

`U`

#### Parameters

##### f

(`val`) => `PromiseLike`\<[`Option`](../type-aliases/Option.md)\<`U`\>\>

#### Returns

`AsyncOption`\<`U`\>

***

### eq()

> **eq**\<`U`\>(`other`, `someEq?`): `Promise`\<`boolean`\>

Defined in: [types/async-option.ts:152](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/async-option.ts#L152)

Returns `true` if both options are `None`, or both are `Some` with equal values.

Compares values as `Option.eq` does.

#### Type Parameters

##### U

`U`

#### Parameters

##### other

[`Option`](../type-aliases/Option.md)\<`U`\> \| `PromiseLike`\<[`Option`](../type-aliases/Option.md)\<`U`\>\>

##### someEq?

(`a`, `b`) => `boolean`

#### Returns

`Promise`\<`boolean`\>

***

### expect()

> **expect**(`msg`): `Promise`\<`T`\>

Defined in: [types/async-option.ts:55](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/async-option.ts#L55)

Returns the `Some` value.

#### Parameters

##### msg

`string`

#### Returns

`Promise`\<`T`\>

#### Throws

`PanicError` with `msg` on `None`.

***

### filter()

> **filter**(`predicate`): `AsyncOption`\<`T`\>

Defined in: [types/async-option.ts:181](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/async-option.ts#L181)

Returns `Some(value)` if `predicate(value)` is `true`, otherwise `None`.

#### Parameters

##### predicate

(`val`) => `boolean`

#### Returns

`AsyncOption`\<`T`\>

***

### filterAsync()

> **filterAsync**(`predicate`): `AsyncOption`\<`T`\>

Defined in: [types/async-option.ts:186](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/async-option.ts#L186)

Async version of `filter`.

#### Parameters

##### predicate

(`val`) => `PromiseLike`\<`boolean`\>

#### Returns

`AsyncOption`\<`T`\>

***

### flatten()

> **flatten**\<`U`\>(`this`): `AsyncOption`\<`U`\>

Defined in: [types/async-option.ts:225](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/async-option.ts#L225)

Removes one level of nesting.

#### Type Parameters

##### U

`U`

#### Parameters

##### this

`AsyncOption`\<[`Option`](../type-aliases/Option.md)\<`U`\>\>

#### Returns

`AsyncOption`\<`U`\>

#### Throws

`FlattenError` if a `Some` value is not an `Option`.

***

### inspect()

> **inspect**(`f`): `AsyncOption`\<`T`\>

Defined in: [types/async-option.ts:92](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/async-option.ts#L92)

Calls `f` with the `Some` value and returns the original option.

#### Parameters

##### f

(`val`) => `void`

#### Returns

`AsyncOption`\<`T`\>

***

### inspectAsync()

> **inspectAsync**(`f`): `AsyncOption`\<`T`\>

Defined in: [types/async-option.ts:97](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/async-option.ts#L97)

Async version of `inspect`.

#### Parameters

##### f

(`val`) => `PromiseLike`\<`void`\>

#### Returns

`AsyncOption`\<`T`\>

***

### isNone()

> **isNone**(): `Promise`\<`boolean`\>

Defined in: [types/async-option.ts:43](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/async-option.ts#L43)

Returns `true` if the option is `None`.

#### Returns

`Promise`\<`boolean`\>

***

### isNoneOr()

> **isNoneOr**(`f`): `Promise`\<`boolean`\>

Defined in: [types/async-option.ts:48](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/async-option.ts#L48)

Returns `true` if the option is `None` or `f` returns `true` for its value.

#### Parameters

##### f

(`val`) => `boolean`

#### Returns

`Promise`\<`boolean`\>

***

### isSome()

> **isSome**(): `Promise`\<`boolean`\>

Defined in: [types/async-option.ts:33](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/async-option.ts#L33)

Returns `true` if the option is `Some`.

#### Returns

`Promise`\<`boolean`\>

***

### isSomeAnd()

> **isSomeAnd**(`f`): `Promise`\<`boolean`\>

Defined in: [types/async-option.ts:38](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/async-option.ts#L38)

Returns `true` if the option is `Some` and `f` returns `true` for its value.

#### Parameters

##### f

(`val`) => `boolean`

#### Returns

`Promise`\<`boolean`\>

***

### iter()

> **iter**(): `AsyncIterableIterator`\<`Awaited`\<`T`\>, `undefined`, `unknown`\>

Defined in: [types/async-option.ts:136](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/async-option.ts#L136)

Returns an async iterator that yields the `Some` value once, or nothing for `None`.
It awaits a promise-like payload. Source and payload rejections propagate.

#### Returns

`AsyncIterableIterator`\<`Awaited`\<`T`\>, `undefined`, `unknown`\>

***

### map()

> **map**\<`U`\>(`f`): `AsyncOption`\<`U`\>

Defined in: [types/async-option.ts:82](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/async-option.ts#L82)

Applies `f` to the `Some` value.

#### Type Parameters

##### U

`U`

#### Parameters

##### f

(`val`) => `U`

#### Returns

`AsyncOption`\<`U`\>

***

### mapAsync()

> **mapAsync**\<`U`\>(`f`): `AsyncOption`\<`U`\>

Defined in: [types/async-option.ts:87](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/async-option.ts#L87)

Async version of `map`.

#### Type Parameters

##### U

`U`

#### Parameters

##### f

(`val`) => `PromiseLike`\<`U`\>

#### Returns

`AsyncOption`\<`U`\>

***

### mapOr()

> **mapOr**\<`U`\>(`defaultVal`, `f`): `Promise`\<`U`\>

Defined in: [types/async-option.ts:102](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/async-option.ts#L102)

Calls `f` with the `Some` value, or returns `defaultVal` on `None`.

#### Type Parameters

##### U

`U`

#### Parameters

##### defaultVal

`U`

##### f

(`val`) => `U`

#### Returns

`Promise`\<`U`\>

***

### mapOrElse()

> **mapOrElse**\<`U`\>(`defaultF`, `f`): `Promise`\<`U`\>

Defined in: [types/async-option.ts:107](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/async-option.ts#L107)

Calls `f` with the `Some` value, or calls `defaultF` on `None`.

#### Type Parameters

##### U

`U`

#### Parameters

##### defaultF

() => `U`

##### f

(`val`) => `U`

#### Returns

`Promise`\<`U`\>

***

### mapOrElseAsync()

> **mapOrElseAsync**\<`U`\>(`defaultF`, `f`): `Promise`\<`U`\>

Defined in: [types/async-option.ts:112](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/async-option.ts#L112)

Async version of `mapOrElse`.

#### Type Parameters

##### U

`U`

#### Parameters

##### defaultF

() => `PromiseLike`\<`U`\>

##### f

(`val`) => `PromiseLike`\<`U`\>

#### Returns

`Promise`\<`U`\>

***

### match()

> **match**\<`U`\>(`handlers`): `Promise`\<`U`\>

Defined in: [types/async-option.ts:254](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/async-option.ts#L254)

Calls the handler for the current variant.

#### Type Parameters

##### U

`U`

#### Parameters

##### handlers

###### None

() => `U`

###### Some

(`val`) => `U`

#### Returns

`Promise`\<`U`\>

***

### okOr()

> **okOr**\<`E`\>(`err`): [`AsyncResult`](AsyncResult.md)\<`T`, `E`\>

Defined in: [types/async-option.ts:120](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/async-option.ts#L120)

Converts `Some(value)` to `Ok(value)` and `None` to `Err(err)`.

#### Type Parameters

##### E

`E`

#### Parameters

##### err

`E`

#### Returns

[`AsyncResult`](AsyncResult.md)\<`T`, `E`\>

***

### okOrElse()

> **okOrElse**\<`E`\>(`errF`): [`AsyncResult`](AsyncResult.md)\<`T`, `E`\>

Defined in: [types/async-option.ts:125](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/async-option.ts#L125)

Converts `Some(value)` to `Ok(value)` and `None` to `Err(errF())`.

#### Type Parameters

##### E

`E`

#### Parameters

##### errF

() => `E`

#### Returns

[`AsyncResult`](AsyncResult.md)\<`T`, `E`\>

***

### okOrElseAsync()

> **okOrElseAsync**\<`E`\>(`errF`): [`AsyncResult`](AsyncResult.md)\<`T`, `E`\>

Defined in: [types/async-option.ts:130](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/async-option.ts#L130)

Async version of `okOrElse`.

#### Type Parameters

##### E

`E`

#### Parameters

##### errF

() => `PromiseLike`\<`E`\>

#### Returns

[`AsyncResult`](AsyncResult.md)\<`T`, `E`\>

***

### or()

#### Call Signature

> **or**\<`T2`\>(`optb`): `AsyncOption`\<`T` \| `T2`\>

Defined in: [types/async-option.ts:191](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/async-option.ts#L191)

Returns the option if it is `Some`, otherwise `optb`.

##### Type Parameters

###### T2

`T2`

##### Parameters

###### optb

[`Option`](../type-aliases/Option.md)\<`T2`\>

##### Returns

`AsyncOption`\<`T` \| `T2`\>

#### Call Signature

> **or**\<`T2`\>(`optb`): `AsyncOption`\<`T` \| `T2`\>

Defined in: [types/async-option.ts:192](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/async-option.ts#L192)

##### Type Parameters

###### T2

`T2`

##### Parameters

###### optb

`PromiseLike`\<[`Option`](../type-aliases/Option.md)\<`T2`\>\>

##### Returns

`AsyncOption`\<`T` \| `T2`\>

#### Call Signature

> **or**\<`Self`, `Other`\>(`this`, `optb`): `OrOption`\<`Self`, `Other`\>

Defined in: [types/async-option.ts:193](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/async-option.ts#L193)

##### Type Parameters

###### Self

`Self` *extends* `OptionOperand`

###### Other

`Other` *extends* `OptionOperand`

##### Parameters

###### this

`Self`

###### optb

`NotAny`\<`Other`\>

##### Returns

`OrOption`\<`Self`, `Other`\>

#### Call Signature

> **or**\<`T2`\>(`optb`): `AsyncOption`\<`T` \| `T2`\>

Defined in: [types/async-option.ts:197](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/async-option.ts#L197)

##### Type Parameters

###### T2

`T2`

##### Parameters

###### optb

[`Option`](../type-aliases/Option.md)\<`T2`\> \| `PromiseLike`\<[`Option`](../type-aliases/Option.md)\<`T2`\>\>

##### Returns

`AsyncOption`\<`T` \| `T2`\>

***

### orElse()

> **orElse**\<`T2`\>(`f`): `AsyncOption`\<`T` \| `T2`\>

Defined in: [types/async-option.ts:202](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/async-option.ts#L202)

Returns the option if it is `Some`, otherwise calls `f`.

#### Type Parameters

##### T2

`T2`

#### Parameters

##### f

() => [`Option`](../type-aliases/Option.md)\<`T2`\>

#### Returns

`AsyncOption`\<`T` \| `T2`\>

***

### orElseAsync()

> **orElseAsync**\<`T2`\>(`f`): `AsyncOption`\<`T` \| `T2`\>

Defined in: [types/async-option.ts:207](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/async-option.ts#L207)

Async version of `orElse`.

#### Type Parameters

##### T2

`T2`

#### Parameters

##### f

() => `PromiseLike`\<[`Option`](../type-aliases/Option.md)\<`T2`\>\>

#### Returns

`AsyncOption`\<`T` \| `T2`\>

***

### toString()

> **toString**(): `Promise`\<`string`\>

Defined in: [types/async-option.ts:28](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/async-option.ts#L28)

Returns the option's string form. Implicit conversion does not await it, so
call `await option.toString()`.

#### Returns

`Promise`\<`string`\>

***

### transpose()

> **transpose**\<`T`, `E`\>(`this`): [`AsyncResult`](AsyncResult.md)\<[`Option`](../type-aliases/Option.md)\<`T`\>, `E`\>

Defined in: [types/async-option.ts:233](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/async-option.ts#L233)

Converts `Some(Ok(value))` to `Ok(Some(value))`, `Some(Err(error))` to
`Err(error)`, and `None` to `Ok(None)`.

#### Type Parameters

##### T

`T`

##### E

`E`

#### Parameters

##### this

`AsyncOption`\<[`Result`](../type-aliases/Result.md)\<`T`, `E`\>\>

#### Returns

[`AsyncResult`](AsyncResult.md)\<[`Option`](../type-aliases/Option.md)\<`T`\>, `E`\>

#### Throws

`TransposeError` if a `Some` value is not a `Result`.

***

### unwrap()

> **unwrap**(): `Promise`\<`T`\>

Defined in: [types/async-option.ts:62](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/async-option.ts#L62)

Returns the `Some` value.

#### Returns

`Promise`\<`T`\>

#### Throws

`PanicError` on `None`.

***

### unwrapOr()

> **unwrapOr**(`defaultVal`): `Promise`\<`T`\>

Defined in: [types/async-option.ts:67](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/async-option.ts#L67)

Returns the `Some` value, or `defaultVal` on `None`.

#### Parameters

##### defaultVal

`T`

#### Returns

`Promise`\<`T`\>

***

### unwrapOrElse()

> **unwrapOrElse**(`f`): `Promise`\<`T`\>

Defined in: [types/async-option.ts:72](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/async-option.ts#L72)

Returns the `Some` value, or calls `f` on `None`.

#### Parameters

##### f

() => `T`

#### Returns

`Promise`\<`T`\>

***

### unwrapOrElseAsync()

> **unwrapOrElseAsync**(`f`): `Promise`\<`T`\>

Defined in: [types/async-option.ts:77](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/async-option.ts#L77)

Async version of `unwrapOrElse`.

#### Parameters

##### f

() => `PromiseLike`\<`T`\>

#### Returns

`Promise`\<`T`\>

***

### unzip()

> **unzip**\<`T`, `U`\>(`this`): \[`AsyncOption`\<`T`\>, `AsyncOption`\<`U`\>\]

Defined in: [types/async-option.ts:249](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/async-option.ts#L249)

Converts `Some([a, b])` to `[Some(a), Some(b)]`, and `None` to `[None, None]`.

#### Type Parameters

##### T

`T`

##### U

`U`

#### Parameters

##### this

`AsyncOption`\<\[`T`, `U`\]\>

#### Returns

\[`AsyncOption`\<`T`\>, `AsyncOption`\<`U`\>\]

***

### xor()

#### Call Signature

> **xor**\<`T2`\>(`optb`): `AsyncOption`\<`T` \| `T2`\>

Defined in: [types/async-option.ts:212](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/async-option.ts#L212)

Returns the `Some` option if the other one is `None`, otherwise `None`.

##### Type Parameters

###### T2

`T2`

##### Parameters

###### optb

[`Option`](../type-aliases/Option.md)\<`T2`\>

##### Returns

`AsyncOption`\<`T` \| `T2`\>

#### Call Signature

> **xor**\<`T2`\>(`optb`): `AsyncOption`\<`T` \| `T2`\>

Defined in: [types/async-option.ts:213](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/async-option.ts#L213)

##### Type Parameters

###### T2

`T2`

##### Parameters

###### optb

`PromiseLike`\<[`Option`](../type-aliases/Option.md)\<`T2`\>\>

##### Returns

`AsyncOption`\<`T` \| `T2`\>

#### Call Signature

> **xor**\<`Self`, `Other`\>(`this`, `optb`): `OrOption`\<`Self`, `Other`\>

Defined in: [types/async-option.ts:214](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/async-option.ts#L214)

##### Type Parameters

###### Self

`Self` *extends* `OptionOperand`

###### Other

`Other` *extends* `OptionOperand`

##### Parameters

###### this

`Self`

###### optb

`NotAny`\<`Other`\>

##### Returns

`OrOption`\<`Self`, `Other`\>

#### Call Signature

> **xor**\<`T2`\>(`optb`): `AsyncOption`\<`T` \| `T2`\>

Defined in: [types/async-option.ts:218](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/async-option.ts#L218)

##### Type Parameters

###### T2

`T2`

##### Parameters

###### optb

[`Option`](../type-aliases/Option.md)\<`T2`\> \| `PromiseLike`\<[`Option`](../type-aliases/Option.md)\<`T2`\>\>

##### Returns

`AsyncOption`\<`T` \| `T2`\>

***

### zip()

#### Call Signature

> **zip**\<`U`\>(`other`): `AsyncOption`\<\[`T`, `U`\]\>

Defined in: [types/async-option.ts:238](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/async-option.ts#L238)

Returns `Some([a, b])` if both options are `Some`, otherwise `None`.

##### Type Parameters

###### U

`U`

##### Parameters

###### other

[`Option`](../type-aliases/Option.md)\<`U`\>

##### Returns

`AsyncOption`\<\[`T`, `U`\]\>

#### Call Signature

> **zip**\<`U`\>(`other`): `AsyncOption`\<\[`T`, `U`\]\>

Defined in: [types/async-option.ts:239](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/async-option.ts#L239)

##### Type Parameters

###### U

`U`

##### Parameters

###### other

`PromiseLike`\<[`Option`](../type-aliases/Option.md)\<`U`\>\>

##### Returns

`AsyncOption`\<\[`T`, `U`\]\>

#### Call Signature

> **zip**\<`Self`, `Other`\>(`this`, `other`): `ZipOption`\<`Self`, `Other`\>

Defined in: [types/async-option.ts:240](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/async-option.ts#L240)

##### Type Parameters

###### Self

`Self` *extends* `OptionOperand`

###### Other

`Other` *extends* `OptionOperand`

##### Parameters

###### this

`Self`

###### other

`NotAny`\<`Other`\>

##### Returns

`ZipOption`\<`Self`, `Other`\>

#### Call Signature

> **zip**\<`U`\>(`other`): `AsyncOption`\<\[`T`, `U`\]\>

Defined in: [types/async-option.ts:244](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/async-option.ts#L244)

##### Type Parameters

###### U

`U`

##### Parameters

###### other

[`Option`](../type-aliases/Option.md)\<`U`\> \| `PromiseLike`\<[`Option`](../type-aliases/Option.md)\<`U`\>\>

##### Returns

`AsyncOption`\<\[`T`, `U`\]\>
