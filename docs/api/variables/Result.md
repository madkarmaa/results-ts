[**results-ts**](../index.md)

***

[results-ts](../index.md) / Result

# Variable: Result

> **Result**: `object`

Defined in: [companions.ts:37](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/companions.ts#L37)

## Type Declaration

### fromIter

> `readonly` **fromIter**: \{\<`T`, `E`\>(`iter`): [`Result`](../type-aliases/Result.md)\<`T`[], `E`\>; \<`R`\>(`iter`): [`Result`](../type-aliases/Result.md)\<`OkOf`\<`R`\>[], `ErrOf`\<`R`\>\>; \} = `resultFromIter`

Returns `Ok` with an array of all the values, in order. Stops at the first
`Err` and returns it.

For async results, use `Result.fromIter(await Promise.all(results))`.

#### Call Signature

> \<`T`, `E`\>(`iter`): [`Result`](../type-aliases/Result.md)\<`T`[], `E`\>

##### Type Parameters

###### T

`T`

###### E

`E`

##### Parameters

###### iter

`Iterable`\<[`Result`](../type-aliases/Result.md)\<`T`, `E`\>\>

##### Returns

[`Result`](../type-aliases/Result.md)\<`T`[], `E`\>

#### Call Signature

> \<`R`\>(`iter`): [`Result`](../type-aliases/Result.md)\<`OkOf`\<`R`\>[], `ErrOf`\<`R`\>\>

##### Type Parameters

###### R

`R` *extends* [`Result`](../type-aliases/Result.md)\<`unknown`, `unknown`\>

##### Parameters

###### iter

`Iterable`\<`R`\>

##### Returns

[`Result`](../type-aliases/Result.md)\<`OkOf`\<`R`\>[], `ErrOf`\<`R`\>\>
