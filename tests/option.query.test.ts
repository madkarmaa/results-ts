import { None, Some, type Option } from '../src/index';
import { describe, expect, it, vi } from 'vitest';

const failure = new Error('callback failed');
const fail = (): never => {
    throw failure;
};

describe('Option.isSome and Option.isNone', () => {
    it('ports the Rust examples', () => {
        expect(Some(2).isSome()).toBe(true);
        expect(None<number>().isSome()).toBe(false);
        expect(Some(2).isNone()).toBe(false);
        expect(None<number>().isNone()).toBe(true);
    });
});

describe('Option.isSomeAnd', () => {
    it('ports the Rust examples', () => {
        expect(Some(2).isSomeAnd((x) => x > 1)).toBe(true);
        expect(Some(0).isSomeAnd((x) => x > 1)).toBe(false);
        expect(None<number>().isSomeAnd((x) => x > 1)).toBe(false);
        expect(Some('ownership').isSomeAnd((x) => x.length > 1)).toBe(true);
    });

    it('calls the predicate once with the value on Some only', () => {
        const predicate = vi.fn((value: number) => value > 1);
        Some(2).isSomeAnd(predicate);
        expect(predicate).toHaveBeenCalledExactlyOnceWith(2);
        predicate.mockClear();
        None<number>().isSomeAnd(predicate);
        expect(predicate).not.toHaveBeenCalled();
    });

    it('propagates a predicate exception', () => {
        expect(() => Some(1).isSomeAnd(fail)).toThrow(failure);
    });
});

describe('Option.isNoneOr', () => {
    it('ports the Rust examples', () => {
        expect(Some(2).isNoneOr((x) => x > 1)).toBe(true);
        expect(Some(0).isNoneOr((x) => x > 1)).toBe(false);
        expect(None<number>().isNoneOr((x) => x > 1)).toBe(true);
        expect(Some('ownership').isNoneOr((x) => x.length > 1)).toBe(true);
    });

    it('calls the predicate once with the value on Some only', () => {
        const predicate = vi.fn((value: number) => value > 1);
        Some(2).isNoneOr(predicate);
        expect(predicate).toHaveBeenCalledExactlyOnceWith(2);
        predicate.mockClear();
        None<number>().isNoneOr(predicate);
        expect(predicate).not.toHaveBeenCalled();
    });

    it('propagates a predicate exception', () => {
        expect(() => Some(1).isNoneOr(fail)).toThrow(failure);
    });
});

describe('Option.toString', () => {
    const cases: ReadonlyArray<readonly [string, Option<unknown>]> = [
        ['Some', Some(1)],
        ['None', None()],
        ['nested Some', Some(Some('x'))]
    ];

    it.each(cases)(
        'returns the string used by implicit conversion for %s',
        (_name, option) => {
            expect(option.toString()).toBeTypeOf('string');
            expect(`${option}`).toBe(option.toString());
        }
    );

    it('tells the variants apart', () => {
        expect(Some(1).toString()).not.toBe(None().toString());
    });
});
