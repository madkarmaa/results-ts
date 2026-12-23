import {
    Err,
    None,
    Ok,
    Some,
    type AsyncOption,
    type Option,
    type Result
} from '../src/index';
import { describe, expect, it } from 'vitest';
import {
    collect,
    err,
    none,
    optionState,
    resultState,
    some,
    tick
} from './support/helpers';
import { plainPayloads } from './support/payloads';

const lift = <T>(option: Option<T>): AsyncOption<T> =>
    option.inspectAsync(async () => undefined);

describe('AsyncOption nesting', () => {
    it('flatten removes one level', async () => {
        expect(optionState(await lift(Some(Some(6))).flatten())).toStrictEqual(
            some(6)
        );
        expect(
            optionState(await lift(Some(None<number>())).flatten())
        ).toStrictEqual(none);
        expect(
            optionState(await lift(None<Option<number>>()).flatten())
        ).toStrictEqual(none);
        const once = await lift(Some(Some(Some(6)))).flatten();
        expect(optionState(once.unwrap())).toStrictEqual(some(6));
    });

    it('transpose maps every documented case', async () => {
        const present: Option<Result<number, string>> = Some(Ok(5));
        const failed: Option<Result<number, string>> = Some(Err('bad'));
        const absent: Option<Result<number, string>> = None();
        expect(
            optionState((await lift(present).transpose()).unwrap())
        ).toStrictEqual(some(5));
        expect(resultState(await lift(failed).transpose())).toStrictEqual(
            err('bad')
        );
        expect((await lift(absent).transpose()).unwrap().isNone()).toBe(true);
    });

    it('unzip returns two async options synchronously', async () => {
        const [first, second] = lift(Some<[number, string]>([1, 'hi'])).unzip();
        expect(optionState(await first)).toStrictEqual(some(1));
        expect(optionState(await second.map((s) => s.length))).toStrictEqual(
            some(2)
        );
        const [left, right] = lift(None<[number, string]>()).unzip();
        expect(optionState(await left)).toStrictEqual(none);
        expect(optionState(await right)).toStrictEqual(none);
    });

    it('unzip of None resolves to options that do not share state', async () => {
        const [left, right] = lift(None<[number, number]>()).unzip();
        (await left).insert(1);
        expect((await right).isNone()).toBe(true);
    });
});

describe('AsyncOption.inspect and inspectAsync', () => {
    it('resolve to the original option after the callback finishes', async () => {
        const option = Some(1);
        const seen: number[] = [];
        const settled = await lift(option)
            .inspect((n) => void seen.push(n))
            .inspectAsync(async (n) => {
                await tick();
                seen.push(n * 10);
            });
        expect(settled).toBe(option);
        expect(seen).toStrictEqual([1, 10]);
    });
});

describe('AsyncOption payloads', () => {
    it.each(plainPayloads)(
        'passes %s through unchanged',
        async (_name, payload) => {
            const pending = Some(1).mapAsync(async () => payload);
            expect((await pending).isSome()).toBe(true);
            expect((await pending.map((value) => value)).unwrap()).toBe(
                payload
            );
            expect(await pending.unwrapOr('fallback')).toBe(payload);
            const items = await collect(pending.iter());
            expect(items).toHaveLength(1);
            expect(items[0]).toBe(payload);
        }
    );

    it('map keeps a promise as the payload, since U is the callback return type', async () => {
        const inner = Promise.resolve(5);
        expect((await lift(Some(1)).map(() => inner)).unwrap()).toBe(inner);
    });
});
