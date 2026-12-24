import { describe, expect, expectTypeOf, it } from 'vitest';
import { None, Some } from '../src/index';
import type { AsyncOption, Option } from '../src/index';
import { none, optionState } from './support/helpers';
import { liftOption } from './support/lift';

type MaybeAsync<T> = Option<T> | AsyncOption<T>;

const cached = (hit: boolean) => (hit ? Some(1) : liftOption(Some(1)));
const missing = (hit: boolean) =>
    hit ? None<number>() : liftOption(None<number>());
const operand = (sync: boolean) =>
    sync ? Some('next') : Promise.resolve(Some('next'));

describe.each([
    [true, true],
    [true, false],
    [false, true],
    [false, false]
])('sync receiver %s and sync operand %s', (receiverSync, operandSync) => {
    const isAsync = !(receiverSync && operandSync);

    it('and works', async () => {
        const combined = cached(receiverSync).and(operand(operandSync));
        const absent = missing(receiverSync).and(operand(operandSync));

        expectTypeOf(combined).toExtend<MaybeAsync<string>>();
        expectTypeOf((await combined).unwrap()).toEqualTypeOf<string>();
        expect('then' in combined).toBe(isAsync);
        expect((await combined).unwrap()).toBe('next');
        expect(optionState(await absent)).toStrictEqual(none);
    });

    it('or works', async () => {
        const combined = missing(receiverSync).or(operand(operandSync));
        const kept = cached(receiverSync).or(operand(operandSync));

        expectTypeOf(combined).toExtend<MaybeAsync<number | string>>();
        expect('then' in combined).toBe(isAsync);
        expect((await combined).unwrap()).toBe('next');
        expect((await kept).unwrap()).toBe(1);
    });

    it('xor works', async () => {
        const combined = missing(receiverSync).xor(operand(operandSync));
        const both = cached(receiverSync).xor(operand(operandSync));

        expectTypeOf(combined).toExtend<MaybeAsync<number | string>>();
        expect('then' in combined).toBe(isAsync);
        expect((await combined).unwrap()).toBe('next');
        expect((await both).isNone()).toBe(true);
    });

    it('zip works', async () => {
        const combined = cached(receiverSync).zip(operand(operandSync));
        const absent = missing(receiverSync).zip(operand(operandSync));

        expectTypeOf(combined).toExtend<MaybeAsync<[number, string]>>();
        expect('then' in combined).toBe(isAsync);
        expect((await combined).unwrap()).toStrictEqual([1, 'next']);
        expect((await absent).isNone()).toBe(true);
    });
});

describe('combinators on a union of async options', () => {
    const pick = (first: boolean) =>
        first
            ? Some(1).mapAsync(async (n) => n)
            : Some('a').mapAsync(async (text) => text);

    it('accept sync and async operands', async () => {
        const anded = pick(true).and(Some(true));
        const ored = pick(false).or(Promise.resolve(Some(true)));
        const xored = pick(false).xor(None<boolean>());
        const zipped = pick(true).zip(pick(false));

        expectTypeOf(anded).toExtend<AsyncOption<boolean>>();
        expectTypeOf(ored).toExtend<AsyncOption<number | string | boolean>>();
        expectTypeOf(xored).toExtend<AsyncOption<number | string | boolean>>();
        expectTypeOf(zipped).toExtend<
            AsyncOption<[number | string, number | string]>
        >();
        expect(await anded.unwrap()).toBe(true);
        expect(await ored.unwrap()).toBe('a');
        expect(await xored.unwrap()).toBe('a');
        expect(await zipped.unwrap()).toStrictEqual([1, 'a']);
    });
});
