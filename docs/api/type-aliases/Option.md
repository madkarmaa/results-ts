[**results-ts**](../index.md)

***

[results-ts](../index.md) / Option

# Type Alias: Option\<T\>

> **Option**\<`T`\> = [`SomeOption`](SomeOption.md)\<`T`\> \| [`NoneOption`](NoneOption.md)\<`T`\>

Defined in: [companions.ts:27](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/companions.ts#L27)

Either `Some(value)` or `None`. Use `match` to handle both variants.

Invalid callbacks and operands throw errors. Callback exceptions propagate.

`and`, `or`, `xor`, and `zip` return an `AsyncOption` for promise-like operands.
They use the receiver's state at the time of the call. They resolve the operand
even when they do not use its value, and its rejection propagates.

## Type Parameters

### T

`T`
