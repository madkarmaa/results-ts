import { describe, expect, expectTypeOf, it } from 'vitest';
import { Err, None, Ok, Option, Result, Some } from '../src/index';
import type { AsyncOption, AsyncResult } from '../src/index';
import {
    err,
    none,
    ok,
    optionState,
    resultState,
    some
} from './support/helpers';

const double = (n: number): AsyncResult<number, string> =>
    (n < 0 ? Err('negative') : Ok(n)).andThenAsync(async (value) =>
        Ok(value * 2)
    );

const positive = (n: number): AsyncOption<number> =>
    (n < 0 ? None<number>() : Some(n)).mapAsync(async (value) => value);

describe('collecting awaited async containers', () => {
    it('collects async results after Promise.all', async () => {
        const collected = Result.fromIter(
            await Promise.all([1, 2, 3].map(double))
        );

        expectTypeOf(collected).toEqualTypeOf<Result<number[], string>>();
        expect(resultState(collected)).toStrictEqual(ok([2, 4, 6]));
    });

    it('returns the first Err of the awaited results', async () => {
        const results = await Promise.all([1, -1, 3].map(double));

        expect(resultState(Result.fromIter(results))).toStrictEqual(
            err('negative')
        );
    });

    it('collects async options after Promise.all', async () => {
        const collected = Option.fromIter(
            await Promise.all([1, 2].map(positive))
        );

        expectTypeOf(collected).toEqualTypeOf<Option<number[]>>();
        expect(optionState(collected)).toStrictEqual(some([1, 2]));
    });

    it('returns None when an awaited option is None', async () => {
        const options = await Promise.all([1, -1].map(positive));

        expect(optionState(Option.fromIter(options))).toStrictEqual(none);
    });
});
