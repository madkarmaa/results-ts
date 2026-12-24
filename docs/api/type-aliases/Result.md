[**results-ts**](../index.md)

***

[results-ts](../index.md) / Result

# Type Alias: Result\<T, E\>

> **Result**\<`T`, `E`\> = [`OkResult`](OkResult.md)\<`T`, `E`\> \| [`ErrResult`](ErrResult.md)\<`T`, `E`\>

Defined in: [companions.ts:37](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/companions.ts#L37)

Either `Ok(value)` or `Err(error)`. Return it for recoverable failures.

Invalid callbacks and operands throw errors. Callback exceptions propagate.

`and` and `or` return an `AsyncResult` for promise-like operands. They resolve
the operand even when they do not use its value, and its rejection propagates.

## Type Parameters

### T

`T`

### E

`E`
