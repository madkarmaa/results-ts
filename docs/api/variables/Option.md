[**results-ts**](../index.md)

***

[results-ts](../index.md) / Option

# Variable: Option

> **Option**: `object`

Defined in: [companions.ts:27](https://github.com/madkarmaa/results-ts/blob/386f482a7871556bffe86f6a43790d7c63ef7488/src/companions.ts#L27)

## Type Declaration

### fromIter

> `readonly` **fromIter**: \{\<`T`\>(`iter`): [`Option`](../type-aliases/Option.md)\<`T`[]\>; \<`O`\>(`iter`): [`Option`](../type-aliases/Option.md)\<`SomeOf`\<`O`\>[]\>; \} = `optionFromIter`

Returns `Some` with an array of all the values, in order. Stops at the first
`None` and returns `None`.

#### Call Signature

> \<`T`\>(`iter`): [`Option`](../type-aliases/Option.md)\<`T`[]\>

##### Type Parameters

###### T

`T`

##### Parameters

###### iter

`Iterable`\<[`Option`](../type-aliases/Option.md)\<`T`\>\>

##### Returns

[`Option`](../type-aliases/Option.md)\<`T`[]\>

#### Call Signature

> \<`O`\>(`iter`): [`Option`](../type-aliases/Option.md)\<`SomeOf`\<`O`\>[]\>

##### Type Parameters

###### O

`O` *extends* [`Option`](../type-aliases/Option.md)\<`unknown`\>

##### Parameters

###### iter

`Iterable`\<`O`\>

##### Returns

[`Option`](../type-aliases/Option.md)\<`SomeOf`\<`O`\>[]\>
