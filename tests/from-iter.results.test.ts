import { describe, expect, expectTypeOf, it } from 'vitest';
import { Err, Ok, Result } from '../src/index';
import { err, ok, resultState } from './support/helpers';
import { plainPayloads } from './support/payloads';

describe('Result.fromIter', () => {
    it('returns Ok with the values in order', () => {
        const collected = Result.fromIter([Ok(3), Ok(1), Ok(2)]);

        expectTypeOf(collected).toEqualTypeOf<Result<number[], never>>();
        expect(resultState(collected)).toStrictEqual(ok([3, 1, 2]));
    });

    it('returns Ok of an empty array for an empty iterable', () => {
        const empty: Result<number, string>[] = [];
        const collected = Result.fromIter(empty);

        expectTypeOf(collected).toEqualTypeOf<Result<number[], string>>();
        expect(resultState(collected)).toStrictEqual(ok([]));
        expect(resultState(Result.fromIter(new Set(empty)))).toStrictEqual(
            ok([])
        );
    });

    it.each([
        ['first', [Err('a'), Ok(1), Err('b')]],
        ['in the middle', [Ok(1), Err('a'), Ok(2), Err('b')]],
        ['last', [Ok(1), Ok(2), Err('a')]],
        ['the only item', [Err('a')]]
    ])('returns the first Err when it is %s', (_position, results) => {
        expect(resultState(Result.fromIter(results))).toStrictEqual(err('a'));
    });

    it('accepts a Set and a generator', () => {
        function* generate(): Generator<Result<number, string>> {
            yield Ok(1);
            yield Ok(2);
        }
        const set = new Set([Ok('a'), Ok('b')]);

        expect(resultState(Result.fromIter(set))).toStrictEqual(ok(['a', 'b']));
        expect(resultState(Result.fromIter(generate()))).toStrictEqual(
            ok([1, 2])
        );
    });

    it('infers unions of the value types and of the error types', () => {
        const parse = (ok: boolean): Result<number, Error> =>
            ok ? Ok(1) : Err(new Error('parse'));
        const read = (ok: boolean): Result<string, 'missing'> =>
            ok ? Ok('text') : Err('missing');
        const collected = Result.fromIter([parse(true), read(true)]);

        expectTypeOf(collected).toEqualTypeOf<
            Result<(number | string)[], Error | 'missing'>
        >();
        expect(resultState(collected)).toStrictEqual(ok([1, 'text']));
        expect(
            resultState(Result.fromIter([parse(true), read(false)]))
        ).toStrictEqual(err('missing'));
    });

    it('infers from a mix of bare Ok and Err items', () => {
        const collected = Result.fromIter([Ok(1), Err('a'), Ok(true)]);

        expectTypeOf(collected).toEqualTypeOf<
            Result<(number | boolean)[], string>
        >();
        expect(resultState(collected)).toStrictEqual(err('a'));
    });

    it.each(plainPayloads)('keeps %s as a value', (_label, payload) => {
        const values = Result.fromIter([Ok(payload), Ok(1)]).unwrap();

        expect(values).toHaveLength(2);
        expect(Object.is(values[0], payload)).toBe(true);
        expect(values[1]).toBe(1);
    });

    it.each(plainPayloads)('keeps %s as an error', (_label, payload) => {
        const error = Result.fromIter([Ok(1), Err(payload)]).unwrapErr();

        expect(Object.is(error, payload)).toBe(true);
    });
});
