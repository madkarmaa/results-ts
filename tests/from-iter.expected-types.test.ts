import { describe, expect, expectTypeOf, it } from 'vitest';
import { Err, None, Ok, Option, Result, Some } from '../src/index';
import { err, none, ok } from './support/helpers';
import { optionState, resultState, some } from './support/helpers';

type Letter = 'a' | 'b';

describe('fromIter with an expected type', () => {
    it('infers literal types', () => {
        const letters: Result<Letter[], string> = Result.fromIter([Ok('a')]);
        const failed: Result<number[], Letter> = Result.fromIter([Err('b')]);
        const options: Option<Letter[]> = Option.fromIter([
            Some('a'),
            Some('b')
        ]);

        expect(resultState(letters)).toStrictEqual(ok(['a']));
        expect(resultState(failed)).toStrictEqual(err('b'));
        expect(optionState(options)).toStrictEqual(some(['a', 'b']));
    });

    it('accepts an empty array', () => {
        const results: Result<number[], string> = Result.fromIter([]);
        const options: Option<number[]> = Option.fromIter([]);

        expect(resultState(results)).toStrictEqual(ok([]));
        expect(optionState(options)).toStrictEqual(some([]));
    });

    it('uses the return type of a function', () => {
        const results = (): Result<Letter[], 'missing'> =>
            Result.fromIter([Ok('a'), Err('missing')]);
        const options = (): Option<Letter[]> =>
            Option.fromIter([Some('a'), None()]);

        expect(resultState(results())).toStrictEqual(err('missing'));
        expect(optionState(options())).toStrictEqual(none);
    });

    it('accepts mixed items for an expected union', () => {
        const results: Result<(number | string)[], Error> = Result.fromIter([
            Ok(1),
            Ok('a')
        ]);
        const options: Option<(number | string)[]> = Option.fromIter([
            Some(1),
            Some('a')
        ]);

        expect(resultState(results)).toStrictEqual(ok([1, 'a']));
        expect(optionState(options)).toStrictEqual(some([1, 'a']));
    });
});

describe('fromIter without an expected type', () => {
    it('gives the union for mixed items', () => {
        const results = Result.fromIter([Ok(1), Ok('a'), Err(true), Err(2n)]);
        const options = Option.fromIter([Some(1), Some('a'), None()]);

        expectTypeOf(results).toEqualTypeOf<
            Result<(number | string)[], boolean | bigint>
        >();
        expectTypeOf(options).toEqualTypeOf<Option<(number | string)[]>>();
        expect(resultState(results)).toStrictEqual(err(true));
        expect(optionState(options)).toStrictEqual(none);
    });

    it('gives the union for annotated items of different types', () => {
        const count: Result<number, Error> = Ok(1);
        const name: Result<string, 'missing'> = Ok('a');
        const items = [count, name];
        const collected = Result.fromIter(items);

        expectTypeOf(collected).toExtend<
            Result<(number | string)[], Error | 'missing'>
        >();
        expect(resultState(collected)).toStrictEqual(ok([1, 'a']));
    });

    it('rejects an expected type that the items do not match', () => {
        // @ts-expect-error the items hold strings
        const numbers: Result<number[], string> = Result.fromIter([Ok('a')]);
        // @ts-expect-error the items hold strings
        const options: Option<number[]> = Option.fromIter([Some('a')]);

        expect(resultState(numbers)).toStrictEqual(ok(['a']));
        expect(optionState(options)).toStrictEqual(some(['a']));
    });
});
