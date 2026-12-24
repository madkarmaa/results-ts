[**results-ts**](../index.md)

***

[results-ts](../index.md) / catchUnwindAsync

# Function: catchUnwindAsync()

## Call Signature

> **catchUnwindAsync**\<`T`, `Args`\>(`fn`, `onThrow?`): (...`args`) => [`AsyncResult`](../interfaces/AsyncResult.md)\<`T`, `unknown`\>

Defined in: [catch-unwind-async.ts:16](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/catch-unwind-async.ts#L16)

Wraps `fn` so a resolved value becomes `Ok(value)` and a throw or rejection
becomes `Err(cause)`. Functions with expected failures should return
`AsyncResult` instead.

`onThrow` receives the cause and the original arguments. Its return value
becomes the error, and its exceptions reject the wrapper. Without it, the error
type is `unknown`.

### Type Parameters

#### T

`T`

#### Args

`Args` *extends* `unknown`[]

### Parameters

#### fn

(...`args`) => `T` \| `PromiseLike`\<`T`\>

#### onThrow?

`undefined`

### Returns

(...`args`) => [`AsyncResult`](../interfaces/AsyncResult.md)\<`T`, `unknown`\>

## Call Signature

> **catchUnwindAsync**\<`T`, `Args`, `E`\>(`fn`, `onThrow`): (...`args`) => [`AsyncResult`](../interfaces/AsyncResult.md)\<`T`, `E`\>

Defined in: [catch-unwind-async.ts:20](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/catch-unwind-async.ts#L20)

Wraps `fn` so a resolved value becomes `Ok(value)` and a throw or rejection
becomes `Err(cause)`. Functions with expected failures should return
`AsyncResult` instead.

`onThrow` receives the cause and the original arguments. Its return value
becomes the error, and its exceptions reject the wrapper. Without it, the error
type is `unknown`.

### Type Parameters

#### T

`T`

#### Args

`Args` *extends* `unknown`[]

#### E

`E`

### Parameters

#### fn

(...`args`) => `T` \| `PromiseLike`\<`T`\>

#### onThrow

(`thrown`, ...`args`) => `E`

### Returns

(...`args`) => [`AsyncResult`](../interfaces/AsyncResult.md)\<`T`, `E`\>
