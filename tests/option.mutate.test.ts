import { None, Some } from '../src/index';
import { describe, expect, it, vi } from 'vitest';
import { none, optionState, some } from './support/helpers';

const failure = new Error('callback failed');
const fail = (): never => {
    throw failure;
};

describe('Option.insert', () => {
    it('ports the Rust example', () => {
        const option = None<{ n: number }>();
        expect(option.insert({ n: 1 }).n).toBe(1);
        expect(option.unwrap().n).toBe(1);
        const value = option.insert({ n: 2 });
        expect(value.n).toBe(2);
        value.n = 3;
        expect(option.unwrap().n).toBe(3);
    });

    it('keeps the discriminant and the query methods in step', () => {
        const option = None<number>();
        option.insert(1);
        expect(option._isSome).toBe(true);
        expect(option.isSome()).toBe(true);
        expect(option.isNone()).toBe(false);
    });
});

describe('Option.getOrInsert and Option.getOrInsertWith', () => {
    it('ports the Rust examples', () => {
        const eager = None<{ n: number }>();
        eager.getOrInsert({ n: 5 }).n = 7;
        expect(eager.unwrap().n).toBe(7);
        const lazy = None<{ n: number }>();
        lazy.getOrInsertWith(() => ({ n: 5 })).n = 7;
        expect(lazy.unwrap().n).toBe(7);
    });

    it('keeps an existing value', () => {
        const option = Some(1);
        expect(option.getOrInsert(2)).toBe(1);
        expect(option.getOrInsertWith(() => 3)).toBe(1);
        expect(option.unwrap()).toBe(1);
    });

    it('calls the function once, without arguments, on None only', () => {
        const create = vi.fn(() => 5);
        const option = None<number>();
        option.getOrInsertWith(create);
        option.getOrInsertWith(create);
        expect(create).toHaveBeenCalledExactlyOnceWith();
    });

    it('treats an inserted undefined as present', () => {
        const create = vi.fn((): undefined => undefined);
        const option = None<undefined>();
        option.getOrInsertWith(create);
        option.getOrInsertWith(create);
        expect(option.isSome()).toBe(true);
        expect(create).toHaveBeenCalledTimes(1);
    });

    it('stays None when the function throws', () => {
        const option = None<number>();
        expect(() => option.getOrInsertWith(fail)).toThrow(failure);
        expect(option.isNone()).toBe(true);
    });
});

describe('Option.take', () => {
    it('ports the Rust examples', () => {
        const present = Some(2);
        expect(optionState(present.take())).toStrictEqual(some(2));
        expect(optionState(present)).toStrictEqual(none);
        const absent = None<number>();
        expect(optionState(absent.take())).toStrictEqual(none);
        expect(optionState(absent)).toStrictEqual(none);
    });

    it('updates the discriminant and allows reuse', () => {
        const option = Some(2);
        option.take();
        expect(option._isSome).toBe(false);
        expect(option.unwrapOr(9)).toBe(9);
        expect([...option.iter()]).toStrictEqual([]);
        option.insert(3);
        expect(option.unwrap()).toBe(3);
    });
});

describe('Option.takeIf', () => {
    it('ports the Rust example, including mutation through the predicate', () => {
        const option = Some({ n: 42 });
        const kept = option.takeIf((v) => {
            if (v.n === 42) v.n += 1;
            return false;
        });
        expect(option.unwrap()).toStrictEqual({ n: 43 });
        expect(kept.isNone()).toBe(true);
        const taken = option.takeIf((v) => v.n === 43);
        expect(option.isNone()).toBe(true);
        expect(taken.unwrap()).toStrictEqual({ n: 43 });
    });

    it('calls the predicate once with the value on Some only', () => {
        const predicate = vi.fn((_value: number) => true);
        Some(1).takeIf(predicate);
        expect(predicate).toHaveBeenCalledExactlyOnceWith(1);
        predicate.mockClear();
        expect(None<number>().takeIf(predicate).isNone()).toBe(true);
        expect(predicate).not.toHaveBeenCalled();
    });

    it('keeps the value when the predicate throws', () => {
        const option = Some(1);
        expect(() => option.takeIf(fail)).toThrow(failure);
        expect(optionState(option)).toStrictEqual(some(1));
    });
});

describe('Option.replace', () => {
    it('ports the Rust examples', () => {
        const present = Some(2);
        expect(optionState(present.replace(5))).toStrictEqual(some(2));
        expect(optionState(present)).toStrictEqual(some(5));
        const absent = None<number>();
        expect(optionState(absent.replace(3))).toStrictEqual(none);
        expect(optionState(absent)).toStrictEqual(some(3));
    });
});
