import { describe, expect, expectTypeOf, it } from 'vitest';
import { None, Some } from '../src/index';
import type { AsyncOption, Option } from '../src/index';
import { none, optionState, some } from './support/helpers';

const pick = (first: boolean) => (first ? Some(1) : Some('a'));

const find = (id: number) => {
    if (id < 0) return None();
    if (id === 0) return Some('root');
    return Some(id);
};

type Picked = number | string;

describe('combinators on an unannotated union of options', () => {
    it('and returns the operand on Some, otherwise None', () => {
        const combined = pick(true).and(Some(true));

        expectTypeOf(combined).toExtend<Option<boolean>>();
        expectTypeOf(combined.unwrap()).toEqualTypeOf<boolean>();
        expect(optionState(combined)).toStrictEqual(some(true));
        expect(optionState(pick(false).and(Some(true)))).toStrictEqual(
            some(true)
        );
        expect(optionState(find(-1).and(Some(true)))).toStrictEqual(none);
        expect(optionState(find(1).and(None<boolean>()))).toStrictEqual(none);
    });

    it('or keeps the value of Some, otherwise returns the operand', () => {
        const combined = pick(true).or(Some(true));

        expectTypeOf(combined).toExtend<Option<Picked | boolean>>();
        expectTypeOf(combined.unwrap()).toEqualTypeOf<Picked | boolean>();
        expect(combined.unwrap()).toBe(1);
        expect(pick(false).or(Some(true)).unwrap()).toBe('a');
        expect(find(-1).or(Some(true)).unwrap()).toBe(true);
    });

    it('xor returns Some when exactly one side is Some', () => {
        const combined = find(0).xor(None<boolean>());

        expectTypeOf(combined).toExtend<Option<Picked | boolean>>();
        expectTypeOf(combined.unwrap()).toEqualTypeOf<Picked | boolean>();
        expect(combined.unwrap()).toBe('root');
        expect(find(-1).xor(Some(true)).unwrap()).toBe(true);
        expect(pick(true).xor(Some(true)).isNone()).toBe(true);
        expect(find(-1).xor(None<boolean>()).isNone()).toBe(true);
    });

    it('zip pairs the values when both sides are Some', () => {
        const combined = pick(false).zip(Some(true));

        expectTypeOf(combined).toExtend<Option<[Picked, boolean]>>();
        expectTypeOf(combined.unwrap()[0]).toEqualTypeOf<Picked>();
        expectTypeOf(combined.unwrap()[1]).toEqualTypeOf<boolean>();
        expect(combined.unwrap()).toStrictEqual(['a', true]);
        expect(find(-1).zip(Some(true)).isNone()).toBe(true);
        expect(pick(true).zip(None<boolean>()).isNone()).toBe(true);
    });

    it('accept a union as the operand', () => {
        const zipped = pick(true).zip(find(0));

        expectTypeOf(zipped).toExtend<Option<[Picked, Picked]>>();
        expect(zipped.unwrap()).toStrictEqual([1, 'root']);
        expect(pick(true).and(find(5)).unwrap()).toBe(5);
        expect(find(-1).or(pick(false)).unwrap()).toBe('a');
        expect(find(-1).xor(pick(true)).unwrap()).toBe(1);
        expect(Some(true).and(pick(false)).unwrap()).toBe('a');
    });

    it('accept a promise as the operand', async () => {
        const later = Promise.resolve(Some(true));
        const anded = pick(true).and(later);
        const ored = pick(true).or(later);
        const xored = find(-1).xor(later);
        const zipped = pick(false).zip(later);

        expectTypeOf(anded).toExtend<AsyncOption<boolean>>();
        expectTypeOf(ored).toExtend<AsyncOption<Picked | boolean>>();
        expectTypeOf(xored).toExtend<AsyncOption<Picked | boolean>>();
        expectTypeOf(zipped).toExtend<AsyncOption<[Picked, boolean]>>();
        expect((await anded).unwrap()).toBe(true);
        expect((await ored).unwrap()).toBe(1);
        expect((await xored).unwrap()).toBe(true);
        expect((await zipped).unwrap()).toStrictEqual(['a', true]);
    });
});
