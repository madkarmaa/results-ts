[**results-ts**](../index.md)

***

[results-ts](../index.md) / catchUnwind

# Function: catchUnwind()

## Call Signature

> **catchUnwind**\<`T`, `Args`\>(`fn`, `onThrow?`): (...`args`) => [`Result`](../type-aliases/Result.md)\<`T`, `unknown`\>

Defined in: [result.ts:257](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/result.ts#L257)

Wraps `fn` so a return value becomes `Ok(value)` and a thrown value becomes
`Err(thrown)`. Functions with expected failures should return `Result` instead.

`onThrow` receives the thrown value and the original arguments. Its return value
becomes the error, and its exceptions propagate. Without it, the error type is
`unknown`.

### Type Parameters

#### T

`T`

#### Args

`Args` *extends* `unknown`[]

### Parameters

#### fn

(...`args`) => `T`

#### onThrow?

`undefined`

### Returns

(...`args`) => [`Result`](../type-aliases/Result.md)\<`T`, `unknown`\>

## Call Signature

> **catchUnwind**\<`T`, `Args`, `E`\>(`fn`, `onThrow`): (...`args`) => [`Result`](../type-aliases/Result.md)\<`T`, `E`\>

Defined in: [result.ts:261](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/result.ts#L261)

Wraps `fn` so a return value becomes `Ok(value)` and a thrown value becomes
`Err(thrown)`. Functions with expected failures should return `Result` instead.

`onThrow` receives the thrown value and the original arguments. Its return value
becomes the error, and its exceptions propagate. Without it, the error type is
`unknown`.

### Type Parameters

#### T

`T`

#### Args

`Args` *extends* `unknown`[]

#### E

`E`

### Parameters

#### fn

(...`args`) => `T`

#### onThrow

(`thrown`, ...`args`) => `E`

### Returns

(...`args`) => [`Result`](../type-aliases/Result.md)\<`T`, `E`\>
