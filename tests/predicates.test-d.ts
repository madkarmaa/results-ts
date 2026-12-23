import { describe, expectTypeOf, test } from 'vitest';
import type { Option } from '../src/option';
import type { Result } from '../src/result';

declare const option: Option<number | string>;
declare const result: Result<number | string, number | string>;
const isString = (value: unknown): value is string => typeof value === 'string';

describe('a failed predicate leaves the variant open', () => {
    test('plain predicates', () => {
        if (!option.isSomeAnd((value) => value === 1) && option.isSome())
            expectTypeOf(option.unwrap()).toEqualTypeOf<number | string>();
        if (!result.isOkAnd((value) => value === 1) && result.isOk())
            expectTypeOf(result.unwrap()).toEqualTypeOf<number | string>();
        if (!result.isErrAnd((value) => value === 1) && result.isErr())
            expectTypeOf(result.unwrapErr()).toEqualTypeOf<number | string>();
    });

    test('type guards', () => {
        if (!option.isSomeAnd(isString) && option.isSome())
            expectTypeOf(option.unwrap()).toEqualTypeOf<number | string>();
        if (!result.isOkAnd(isString) && result.isOk())
            expectTypeOf(result.unwrap()).toEqualTypeOf<number | string>();
    });
});

test('both sync iterators expose next', () => {
    expectTypeOf(option.iter()).toEqualTypeOf<
        IterableIterator<number | string>
    >();
    expectTypeOf(result.iter()).toEqualTypeOf<
        IterableIterator<number | string>
    >();
});
