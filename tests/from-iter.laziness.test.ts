import { describe, expect, it } from 'vitest';
import { Err, None, Ok, Option, Result, Some } from '../src/index';
import {
    err,
    none,
    ok,
    optionState,
    resultState,
    some,
    untyped
} from './support/helpers';
import { tracked } from './support/tracked';

describe('Option.fromIter reading its source', () => {
    it('stops at the first None and closes the source', () => {
        const items = tracked([Some(1), None<number>(), Some(3), Some(4)]);

        expect(optionState(Option.fromIter(items.source))).toStrictEqual(none);
        expect(items.reads()).toBe(2);
        expect(items.closed()).toBe(true);
        expect(items.source.next().done).toBe(true);
    });

    it('reads every item once when all are Some', () => {
        const items = tracked([Some(1), Some(2), Some(3)]);

        expect(optionState(Option.fromIter(items.source))).toStrictEqual(
            some([1, 2, 3])
        );
        expect(items.reads()).toBe(3);
    });

    it('returns None from an endless source', () => {
        function* endless(): Generator<Option<number>> {
            for (let n = 0; ; n += 1) yield n < 5 ? Some(n) : None();
        }

        expect(optionState(Option.fromIter(endless()))).toStrictEqual(none);
    });

    it('does not check items after the first None', () => {
        const items = [None<number>(), untyped<Option<number>>('invalid')];

        expect(optionState(Option.fromIter(items))).toStrictEqual(none);
    });
});

describe('Result.fromIter reading its source', () => {
    it('stops at the first Err and closes the source', () => {
        const items = tracked([Ok(1), Err('a'), Ok(3), Err('b')]);

        expect(resultState(Result.fromIter(items.source))).toStrictEqual(
            err('a')
        );
        expect(items.reads()).toBe(2);
        expect(items.closed()).toBe(true);
        expect(items.source.next().done).toBe(true);
    });

    it('reads every item once when all are Ok', () => {
        const items = tracked([Ok(1), Ok(2), Ok(3)]);

        expect(resultState(Result.fromIter(items.source))).toStrictEqual(
            ok([1, 2, 3])
        );
        expect(items.reads()).toBe(3);
    });

    it('returns the first Err from an endless source', () => {
        function* endless(): Generator<Result<number, number>> {
            for (let n = 0; ; n += 1) yield n < 5 ? Ok(n) : Err(n);
        }

        expect(resultState(Result.fromIter(endless()))).toStrictEqual(err(5));
    });

    it('does not check items after the first Err', () => {
        const items = [Err('a'), untyped<Result<never, string>>('invalid')];

        expect(resultState(Result.fromIter(items))).toStrictEqual(err('a'));
    });
});
