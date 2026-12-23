import { describe, expect, expectTypeOf, it } from 'vitest';
import { Err, None, Ok, Some } from '../src/index';
import { collect, rejectionOf, thenable } from './support/helpers';
import {
    liftOption,
    liftResult,
    rejectedOption,
    rejectedResult
} from './support/lift';

type AsyncNumbers = AsyncIterable<number> & {
    readonly iter: () => AsyncIterableIterator<number>;
};

const present: ReadonlyArray<readonly [string, AsyncNumbers]> = [
    ['an async Some', liftOption(Some(1))],
    ['an async Ok', liftResult(Ok(1))]
];

const absent: ReadonlyArray<readonly [string, AsyncNumbers]> = [
    ['an async None', liftOption(None<number>())],
    ['an async Err', liftResult(Err('a'))]
];

describe('for await over async containers', () => {
    it.each(present)('%s yields its value once', async (_label, source) => {
        expect(await collect(source)).toStrictEqual([1]);
        expect(await collect(source.iter())).toStrictEqual([1]);
    });

    it.each(absent)('%s yields nothing', async (_label, source) => {
        expect(await collect(source)).toStrictEqual([]);
        expect(await collect(source.iter())).toStrictEqual([]);
    });

    it.each(present)('%s can be iterated again', async (_label, source) => {
        expect(await collect(source)).toStrictEqual([1]);
        expect(await collect(source)).toStrictEqual([1]);
    });

    it.each(present)('%s survives an early exit', async (_label, source) => {
        const seen: number[] = [];
        for await (const value of source) {
            seen.push(value);
            break;
        }

        expect(seen).toStrictEqual([1]);
        expect(await collect(source)).toStrictEqual([1]);
    });

    it.each(present)('%s ends after one value', async (_label, source) => {
        const iterator = source[Symbol.asyncIterator]();

        expect(await iterator.next()).toMatchObject({ value: 1 });
        expect((await iterator.next()).done).toBe(true);
        expect((await iterator.next()).done).toBe(true);
    });

    it('works on a mapped chain', async () => {
        const seen: string[] = [];
        for await (const value of Ok(1)
            .mapAsync(async (n) => n + 1)
            .map(String)) {
            expectTypeOf(value).toEqualTypeOf<string>();
            seen.push(value);
        }

        expect(seen).toStrictEqual(['2']);
    });

    it('awaits promise-like payloads', async () => {
        const option = liftOption(Some(Promise.resolve(1)));
        const result = liftResult(Ok(thenable('a')));

        expectTypeOf(await collect(option)).toEqualTypeOf<readonly number[]>();
        expectTypeOf(await collect(result)).toEqualTypeOf<readonly string[]>();
        expect(await collect(option)).toStrictEqual([1]);
        expect(await collect(result)).toStrictEqual(['a']);
    });

    it('rejects when the source rejects', async () => {
        const reason = new Error('source failed');

        expect(await rejectionOf(collect(rejectedOption(reason)))).toBe(reason);
        expect(await rejectionOf(collect(rejectedResult(reason)))).toBe(reason);
    });

    it('rejects when the payload rejects', async () => {
        const reason = new Error('payload failed');
        const option = liftOption(Some(Promise.reject<number>(reason)));
        const result = liftResult(Ok(Promise.reject<number>(reason)));

        expect(await rejectionOf(collect(option))).toBe(reason);
        expect(await rejectionOf(collect(result))).toBe(reason);
    });

    it('has the documented iterator type', async () => {
        type Numbers = AsyncIterableIterator<number, undefined, unknown>;
        const option = liftOption(Some(1));
        const result = liftResult(Ok(1));

        expectTypeOf(option.iter()).toEqualTypeOf<Numbers>();
        expectTypeOf(option[Symbol.asyncIterator]()).toEqualTypeOf<Numbers>();
        expectTypeOf(result.iter()).toEqualTypeOf<Numbers>();
        expectTypeOf(result[Symbol.asyncIterator]()).toEqualTypeOf<Numbers>();
        expect(await collect(option.iter())).toStrictEqual([1]);
    });
});
