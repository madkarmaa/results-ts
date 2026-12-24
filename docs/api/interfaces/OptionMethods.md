[**results-ts**](../index.md)

***

[results-ts](../index.md) / OptionMethods

# Interface: OptionMethods\<T\>

Defined in: [types/option.ts:23](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/option.ts#L23)

## Type Parameters

### T

`T`

## Methods

### \[iterator\]()

> **\[iterator\]**(): `IterableIterator`\<`T`\>

Defined in: [types/option.ts:137](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/option.ts#L137)

Same as `iter`, for `for...of` and spread.

#### Returns

`IterableIterator`\<`T`\>

***

### and()

#### Call Signature

> **and**\<`U`\>(`optb`): [`Option`](../type-aliases/Option.md)\<`U`\>

Defined in: [types/option.ts:150](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/option.ts#L150)

Returns `optb` if the option is `Some`, otherwise `None`.

##### Type Parameters

###### U

`U`

##### Parameters

###### optb

[`Option`](../type-aliases/Option.md)\<`U`\>

##### Returns

[`Option`](../type-aliases/Option.md)\<`U`\>

#### Call Signature

> **and**\<`U`\>(`optb`): [`AsyncOption`](AsyncOption.md)\<`U`\>

Defined in: [types/option.ts:151](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/option.ts#L151)

##### Type Parameters

###### U

`U`

##### Parameters

###### optb

`PromiseLike`\<[`Option`](../type-aliases/Option.md)\<`U`\>\>

##### Returns

[`AsyncOption`](AsyncOption.md)\<`U`\>

#### Call Signature

> **and**\<`Self`, `Other`\>(`this`, `optb`): `AndOption`\<`Self`, `Other`\>

Defined in: [types/option.ts:152](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/option.ts#L152)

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

> **and**\<`U`\>(`optb`): [`Option`](../type-aliases/Option.md)\<`U`\> \| [`AsyncOption`](AsyncOption.md)\<`U`\>

Defined in: [types/option.ts:156](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/option.ts#L156)

##### Type Parameters

###### U

`U`

##### Parameters

###### optb

[`Option`](../type-aliases/Option.md)\<`U`\> \| `PromiseLike`\<[`Option`](../type-aliases/Option.md)\<`U`\>\>

##### Returns

[`Option`](../type-aliases/Option.md)\<`U`\> \| [`AsyncOption`](AsyncOption.md)\<`U`\>

***

### andThen()

> **andThen**\<`U`\>(`f`): [`Option`](../type-aliases/Option.md)\<`U`\>

Defined in: [types/option.ts:163](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/option.ts#L163)

Calls `f` with the `Some` value, or returns `None`.

#### Type Parameters

##### U

`U`

#### Parameters

##### f

(`val`) => [`Option`](../type-aliases/Option.md)\<`U`\>

#### Returns

[`Option`](../type-aliases/Option.md)\<`U`\>

***

### andThenAsync()

> **andThenAsync**\<`U`\>(`f`): [`AsyncOption`](AsyncOption.md)\<`U`\>

Defined in: [types/option.ts:168](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/option.ts#L168)

Async version of `andThen`.

#### Type Parameters

##### U

`U`

#### Parameters

##### f

(`val`) => `PromiseLike`\<[`Option`](../type-aliases/Option.md)\<`U`\>\>

#### Returns

[`AsyncOption`](AsyncOption.md)\<`U`\>

***

### eq()

> **eq**\<`U`\>(`other`, `someEq?`): `boolean`

Defined in: [types/option.ts:145](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/option.ts#L145)

Returns `true` if both options are `None`, or both are `Some` with equal values.

Nested options and results use their own `eq`. Other values use `===`.
Pass `someEq` to compare the values another way.

#### Type Parameters

##### U

`U`

#### Parameters

##### other

[`Option`](../type-aliases/Option.md)\<`U`\>

##### someEq?

(`a`, `b`) => `boolean`

#### Returns

`boolean`

***

### expect()

> **expect**(`msg`): `T`

Defined in: [types/option.ts:52](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/option.ts#L52)

Returns the `Some` value.

#### Parameters

##### msg

`string`

#### Returns

`T`

#### Throws

`PanicError` with `msg` on `None`.

***

### filter()

> **filter**(`predicate`): [`Option`](../type-aliases/Option.md)\<`T`\>

Defined in: [types/option.ts:173](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/option.ts#L173)

Returns `Some(value)` if `predicate(value)` is `true`, otherwise `None`.

#### Parameters

##### predicate

(`val`) => `boolean`

#### Returns

[`Option`](../type-aliases/Option.md)\<`T`\>

***

### filterAsync()

> **filterAsync**(`predicate`): [`AsyncOption`](AsyncOption.md)\<`T`\>

Defined in: [types/option.ts:178](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/option.ts#L178)

Async version of `filter`.

#### Parameters

##### predicate

(`val`) => `PromiseLike`\<`boolean`\>

#### Returns

[`AsyncOption`](AsyncOption.md)\<`T`\>

***

### flatten()

> **flatten**\<`U`\>(`this`): [`Option`](../type-aliases/Option.md)\<`U`\>

Defined in: [types/option.ts:256](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/option.ts#L256)

Removes one level of nesting.

#### Type Parameters

##### U

`U`

#### Parameters

##### this

[`Option`](../type-aliases/Option.md)\<[`Option`](../type-aliases/Option.md)\<`U`\>\>

#### Returns

[`Option`](../type-aliases/Option.md)\<`U`\>

#### Throws

`FlattenError` if a `Some` value is not an `Option`.

***

### getOrInsert()

> **getOrInsert**(`value`): `T`

Defined in: [types/option.ts:224](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/option.ts#L224)

Inserts `value` into the option if it is `None`, then returns the contained value.

#### Parameters

##### value

`T`

#### Returns

`T`

***

### getOrInsertWith()

> **getOrInsertWith**(`f`): `T`

Defined in: [types/option.ts:229](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/option.ts#L229)

Inserts the result of `f` into the option if it is `None`, then returns the contained value.

#### Parameters

##### f

() => `T`

#### Returns

`T`

***

### getOrInsertWithAsync()

> **getOrInsertWithAsync**(`f`): `Promise`\<`T`\>

Defined in: [types/option.ts:234](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/option.ts#L234)

Async version of `getOrInsertWith`.

#### Parameters

##### f

() => `PromiseLike`\<`T`\>

#### Returns

`Promise`\<`T`\>

***

### insert()

> **insert**(`value`): `T`

Defined in: [types/option.ts:219](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/option.ts#L219)

Sets the option to `Some(value)` and returns `value`.

#### Parameters

##### value

`T`

#### Returns

`T`

***

### inspect()

> **inspect**(`f`): [`Option`](../type-aliases/Option.md)\<`T`\>

Defined in: [types/option.ts:89](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/option.ts#L89)

Calls `f` with the `Some` value and returns the original option.

#### Parameters

##### f

(`val`) => `void`

#### Returns

[`Option`](../type-aliases/Option.md)\<`T`\>

***

### inspectAsync()

> **inspectAsync**(`f`): [`AsyncOption`](AsyncOption.md)\<`T`\>

Defined in: [types/option.ts:94](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/option.ts#L94)

Async version of `inspect`.

#### Parameters

##### f

(`val`) => `PromiseLike`\<`void`\>

#### Returns

[`AsyncOption`](AsyncOption.md)\<`T`\>

***

### isNone()

> **isNone**(): `this is NoneOption<T>`

Defined in: [types/option.ts:40](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/option.ts#L40)

Returns `true` if the option is `None`.

#### Returns

`this is NoneOption<T>`

***

### isNoneOr()

> **isNoneOr**(`f`): `boolean`

Defined in: [types/option.ts:45](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/option.ts#L45)

Returns `true` if the option is `None` or `f` returns `true` for its value.

#### Parameters

##### f

(`val`) => `boolean`

#### Returns

`boolean`

***

### isSome()

> **isSome**(): `this is SomeOption<T>`

Defined in: [types/option.ts:29](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/option.ts#L29)

Returns `true` if the option is `Some`.

#### Returns

`this is SomeOption<T>`

***

### isSomeAnd()

#### Call Signature

> **isSomeAnd**\<`U`\>(`f`): `this is SomeOption<U>`

Defined in: [types/option.ts:34](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/option.ts#L34)

Returns `true` if the option is `Some` and `f` returns `true` for its value.

##### Type Parameters

###### U

`U`

##### Parameters

###### f

(`val`) => `val is U`

##### Returns

`this is SomeOption<U>`

#### Call Signature

> **isSomeAnd**(`f`): `this is OptionMethods<T> & { _isSome: true } & Matched`

Defined in: [types/option.ts:35](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/option.ts#L35)

##### Parameters

###### f

(`val`) => `boolean`

##### Returns

`this is OptionMethods<T> & { _isSome: true } & Matched`

***

### iter()

> **iter**(): `IterableIterator`\<`T`\>

Defined in: [types/option.ts:132](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/option.ts#L132)

Returns an iterator that yields the `Some` value once, or nothing for `None`.

#### Returns

`IterableIterator`\<`T`\>

***

### map()

> **map**\<`U`\>(`f`): [`Option`](../type-aliases/Option.md)\<`U`\>

Defined in: [types/option.ts:79](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/option.ts#L79)

Applies `f` to the `Some` value.

#### Type Parameters

##### U

`U`

#### Parameters

##### f

(`val`) => `U`

#### Returns

[`Option`](../type-aliases/Option.md)\<`U`\>

***

### mapAsync()

> **mapAsync**\<`U`\>(`f`): [`AsyncOption`](AsyncOption.md)\<`U`\>

Defined in: [types/option.ts:84](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/option.ts#L84)

Async version of `map`.

#### Type Parameters

##### U

`U`

#### Parameters

##### f

(`val`) => `PromiseLike`\<`U`\>

#### Returns

[`AsyncOption`](AsyncOption.md)\<`U`\>

***

### mapOr()

> **mapOr**\<`U`\>(`defaultVal`, `f`): `U`

Defined in: [types/option.ts:99](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/option.ts#L99)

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

`U`

***

### mapOrElse()

> **mapOrElse**\<`U`\>(`defaultF`, `f`): `U`

Defined in: [types/option.ts:104](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/option.ts#L104)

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

`U`

***

### mapOrElseAsync()

> **mapOrElseAsync**\<`U`\>(`defaultF`, `f`): `Promise`\<`U`\>

Defined in: [types/option.ts:109](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/option.ts#L109)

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

> **match**\<`U`\>(`handlers`): `U`

Defined in: [types/option.ts:287](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/option.ts#L287)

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

`U`

***

### okOr()

> **okOr**\<`E`\>(`err`): [`Result`](../type-aliases/Result.md)\<`T`, `E`\>

Defined in: [types/option.ts:117](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/option.ts#L117)

Converts `Some(value)` to `Ok(value)` and `None` to `Err(err)`.

#### Type Parameters

##### E

`E`

#### Parameters

##### err

`E`

#### Returns

[`Result`](../type-aliases/Result.md)\<`T`, `E`\>

***

### okOrElse()

> **okOrElse**\<`E`\>(`errF`): [`Result`](../type-aliases/Result.md)\<`T`, `E`\>

Defined in: [types/option.ts:122](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/option.ts#L122)

Converts `Some(value)` to `Ok(value)` and `None` to `Err(errF())`.

#### Type Parameters

##### E

`E`

#### Parameters

##### errF

() => `E`

#### Returns

[`Result`](../type-aliases/Result.md)\<`T`, `E`\>

***

### okOrElseAsync()

> **okOrElseAsync**\<`E`\>(`errF`): [`AsyncResult`](AsyncResult.md)\<`T`, `E`\>

Defined in: [types/option.ts:127](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/option.ts#L127)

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

> **or**\<`T2`\>(`optb`): [`Option`](../type-aliases/Option.md)\<`T` \| `T2`\>

Defined in: [types/option.ts:183](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/option.ts#L183)

Returns the option if it is `Some`, otherwise `optb`.

##### Type Parameters

###### T2

`T2`

##### Parameters

###### optb

[`Option`](../type-aliases/Option.md)\<`T2`\>

##### Returns

[`Option`](../type-aliases/Option.md)\<`T` \| `T2`\>

#### Call Signature

> **or**\<`T2`\>(`optb`): [`AsyncOption`](AsyncOption.md)\<`T` \| `T2`\>

Defined in: [types/option.ts:184](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/option.ts#L184)

##### Type Parameters

###### T2

`T2`

##### Parameters

###### optb

`PromiseLike`\<[`Option`](../type-aliases/Option.md)\<`T2`\>\>

##### Returns

[`AsyncOption`](AsyncOption.md)\<`T` \| `T2`\>

#### Call Signature

> **or**\<`Self`, `Other`\>(`this`, `optb`): `OrOption`\<`Self`, `Other`\>

Defined in: [types/option.ts:185](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/option.ts#L185)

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

> **or**\<`T2`\>(`optb`): [`Option`](../type-aliases/Option.md)\<`T` \| `T2`\> \| [`AsyncOption`](AsyncOption.md)\<`T` \| `T2`\>

Defined in: [types/option.ts:189](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/option.ts#L189)

##### Type Parameters

###### T2

`T2`

##### Parameters

###### optb

[`Option`](../type-aliases/Option.md)\<`T2`\> \| `PromiseLike`\<[`Option`](../type-aliases/Option.md)\<`T2`\>\>

##### Returns

[`Option`](../type-aliases/Option.md)\<`T` \| `T2`\> \| [`AsyncOption`](AsyncOption.md)\<`T` \| `T2`\>

***

### orElse()

> **orElse**\<`T2`\>(`f`): [`Option`](../type-aliases/Option.md)\<`T` \| `T2`\>

Defined in: [types/option.ts:196](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/option.ts#L196)

Returns the option if it is `Some`, otherwise calls `f`.

#### Type Parameters

##### T2

`T2`

#### Parameters

##### f

() => [`Option`](../type-aliases/Option.md)\<`T2`\>

#### Returns

[`Option`](../type-aliases/Option.md)\<`T` \| `T2`\>

***

### orElseAsync()

> **orElseAsync**\<`T2`\>(`f`): [`AsyncOption`](AsyncOption.md)\<`T` \| `T2`\>

Defined in: [types/option.ts:201](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/option.ts#L201)

Async version of `orElse`.

#### Type Parameters

##### T2

`T2`

#### Parameters

##### f

() => `PromiseLike`\<[`Option`](../type-aliases/Option.md)\<`T2`\>\>

#### Returns

[`AsyncOption`](AsyncOption.md)\<`T` \| `T2`\>

***

### replace()

> **replace**(`value`): [`Option`](../type-aliases/Option.md)\<`T`\>

Defined in: [types/option.ts:249](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/option.ts#L249)

Sets the option to `Some(value)` and returns its previous state.

#### Parameters

##### value

`T`

#### Returns

[`Option`](../type-aliases/Option.md)\<`T`\>

***

### take()

> **take**(): [`Option`](../type-aliases/Option.md)\<`T`\>

Defined in: [types/option.ts:239](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/option.ts#L239)

Sets the option to `None` and returns its previous state.

#### Returns

[`Option`](../type-aliases/Option.md)\<`T`\>

***

### takeIf()

> **takeIf**(`predicate`): [`Option`](../type-aliases/Option.md)\<`T`\>

Defined in: [types/option.ts:244](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/option.ts#L244)

Same as `take` if `predicate` returns `true` for the value. Otherwise returns `None`.

#### Parameters

##### predicate

(`val`) => `boolean`

#### Returns

[`Option`](../type-aliases/Option.md)\<`T`\>

***

### toString()

> **toString**(): `string`

Defined in: [types/option.ts:24](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/option.ts#L24)

#### Returns

`string`

***

### transpose()

> **transpose**\<`T`, `E`\>(`this`): [`Result`](../type-aliases/Result.md)\<[`Option`](../type-aliases/Option.md)\<`T`\>, `E`\>

Defined in: [types/option.ts:264](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/option.ts#L264)

Converts `Some(Ok(value))` to `Ok(Some(value))`, `Some(Err(error))` to
`Err(error)`, and `None` to `Ok(None)`.

#### Type Parameters

##### T

`T`

##### E

`E`

#### Parameters

##### this

[`Option`](../type-aliases/Option.md)\<[`Result`](../type-aliases/Result.md)\<`T`, `E`\>\>

#### Returns

[`Result`](../type-aliases/Result.md)\<[`Option`](../type-aliases/Option.md)\<`T`\>, `E`\>

#### Throws

`TransposeError` if a `Some` value is not a `Result`.

***

### unwrap()

> **unwrap**(): `T`

Defined in: [types/option.ts:59](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/option.ts#L59)

Returns the `Some` value.

#### Returns

`T`

#### Throws

`PanicError` on `None`.

***

### unwrapOr()

> **unwrapOr**(`defaultVal`): `T`

Defined in: [types/option.ts:64](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/option.ts#L64)

Returns the `Some` value, or `defaultVal` on `None`.

#### Parameters

##### defaultVal

`T`

#### Returns

`T`

***

### unwrapOrElse()

> **unwrapOrElse**(`f`): `T`

Defined in: [types/option.ts:69](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/option.ts#L69)

Returns the `Some` value, or calls `f` on `None`.

#### Parameters

##### f

() => `T`

#### Returns

`T`

***

### unwrapOrElseAsync()

> **unwrapOrElseAsync**(`f`): `Promise`\<`T`\>

Defined in: [types/option.ts:74](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/option.ts#L74)

Async version of `unwrapOrElse`.

#### Parameters

##### f

() => `PromiseLike`\<`T`\>

#### Returns

`Promise`\<`T`\>

***

### unzip()

> **unzip**\<`T`, `U`\>(`this`): \[[`Option`](../type-aliases/Option.md)\<`T`\>, [`Option`](../type-aliases/Option.md)\<`U`\>\]

Defined in: [types/option.ts:282](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/option.ts#L282)

Converts `Some([a, b])` to `[Some(a), Some(b)]`, and `None` to `[None, None]`.

#### Type Parameters

##### T

`T`

##### U

`U`

#### Parameters

##### this

[`Option`](../type-aliases/Option.md)\<\[`T`, `U`\]\>

#### Returns

\[[`Option`](../type-aliases/Option.md)\<`T`\>, [`Option`](../type-aliases/Option.md)\<`U`\>\]

***

### xor()

#### Call Signature

> **xor**\<`T2`\>(`optb`): [`Option`](../type-aliases/Option.md)\<`T` \| `T2`\>

Defined in: [types/option.ts:206](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/option.ts#L206)

Returns the `Some` option if the other one is `None`, otherwise `None`.

##### Type Parameters

###### T2

`T2`

##### Parameters

###### optb

[`Option`](../type-aliases/Option.md)\<`T2`\>

##### Returns

[`Option`](../type-aliases/Option.md)\<`T` \| `T2`\>

#### Call Signature

> **xor**\<`T2`\>(`optb`): [`AsyncOption`](AsyncOption.md)\<`T` \| `T2`\>

Defined in: [types/option.ts:207](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/option.ts#L207)

##### Type Parameters

###### T2

`T2`

##### Parameters

###### optb

`PromiseLike`\<[`Option`](../type-aliases/Option.md)\<`T2`\>\>

##### Returns

[`AsyncOption`](AsyncOption.md)\<`T` \| `T2`\>

#### Call Signature

> **xor**\<`Self`, `Other`\>(`this`, `optb`): `OrOption`\<`Self`, `Other`\>

Defined in: [types/option.ts:208](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/option.ts#L208)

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

> **xor**\<`T2`\>(`optb`): [`Option`](../type-aliases/Option.md)\<`T` \| `T2`\> \| [`AsyncOption`](AsyncOption.md)\<`T` \| `T2`\>

Defined in: [types/option.ts:212](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/option.ts#L212)

##### Type Parameters

###### T2

`T2`

##### Parameters

###### optb

[`Option`](../type-aliases/Option.md)\<`T2`\> \| `PromiseLike`\<[`Option`](../type-aliases/Option.md)\<`T2`\>\>

##### Returns

[`Option`](../type-aliases/Option.md)\<`T` \| `T2`\> \| [`AsyncOption`](AsyncOption.md)\<`T` \| `T2`\>

***

### zip()

#### Call Signature

> **zip**\<`U`\>(`other`): [`Option`](../type-aliases/Option.md)\<\[`T`, `U`\]\>

Defined in: [types/option.ts:269](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/option.ts#L269)

Returns `Some([a, b])` if both options are `Some`, otherwise `None`.

##### Type Parameters

###### U

`U`

##### Parameters

###### other

[`Option`](../type-aliases/Option.md)\<`U`\>

##### Returns

[`Option`](../type-aliases/Option.md)\<\[`T`, `U`\]\>

#### Call Signature

> **zip**\<`U`\>(`other`): [`AsyncOption`](AsyncOption.md)\<\[`T`, `U`\]\>

Defined in: [types/option.ts:270](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/option.ts#L270)

##### Type Parameters

###### U

`U`

##### Parameters

###### other

`PromiseLike`\<[`Option`](../type-aliases/Option.md)\<`U`\>\>

##### Returns

[`AsyncOption`](AsyncOption.md)\<\[`T`, `U`\]\>

#### Call Signature

> **zip**\<`Self`, `Other`\>(`this`, `other`): `ZipOption`\<`Self`, `Other`\>

Defined in: [types/option.ts:271](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/option.ts#L271)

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

> **zip**\<`U`\>(`other`): [`Option`](../type-aliases/Option.md)\<\[`T`, `U`\]\> \| [`AsyncOption`](AsyncOption.md)\<\[`T`, `U`\]\>

Defined in: [types/option.ts:275](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/types/option.ts#L275)

##### Type Parameters

###### U

`U`

##### Parameters

###### other

[`Option`](../type-aliases/Option.md)\<`U`\> \| `PromiseLike`\<[`Option`](../type-aliases/Option.md)\<`U`\>\>

##### Returns

[`Option`](../type-aliases/Option.md)\<\[`T`, `U`\]\> \| [`AsyncOption`](AsyncOption.md)\<\[`T`, `U`\]\>
