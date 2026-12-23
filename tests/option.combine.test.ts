import { None, Some, type Option } from '../src/index';
import { describe, expect, it, vi } from 'vitest';
import { none, optionState, some } from './support/helpers';

describe('Option.and', () => {
    it('ports the Rust examples', () => {
        expect(optionState(Some(2).and(None<string>()))).toStrictEqual(none);
        expect(optionState(None<number>().and(Some('foo')))).toStrictEqual(
            none
        );
        expect(optionState(Some(2).and(Some('foo')))).toStrictEqual(
            some('foo')
        );
        expect(optionState(None<number>().and(None<string>()))).toStrictEqual(
            none
        );
    });

    it('returns optb itself on Some', () => {
        const optb = Some('foo');
        expect(Some(2).and(optb)).toBe(optb);
    });
});

describe('Option.andThen', () => {
    const squareToString = (x: number): Option<string> =>
        x * x > 4_294_967_295 ? None() : Some(String(x * x));

    it('ports the Rust examples', () => {
        expect(optionState(Some(2).andThen(squareToString))).toStrictEqual(
            some('4')
        );
        expect(
            optionState(Some(1_000_000).andThen(squareToString))
        ).toStrictEqual(none);
        expect(
            optionState(None<number>().andThen(squareToString))
        ).toStrictEqual(none);
    });

    it('chains fallible lookups', () => {
        const grid = [
            ['A0', 'A1'],
            ['B0', 'B1']
        ];
        const get = <T>(items: readonly T[], index: number): Option<T> => {
            const item = items[index];
            return item === undefined ? None() : Some(item);
        };
        expect(
            optionState(get(grid, 0).andThen((row) => get(row, 1)))
        ).toStrictEqual(some('A1'));
        expect(
            optionState(get(grid, 2).andThen((row) => get(row, 0)))
        ).toStrictEqual(none);
    });

    it('calls the function once with the value on Some only and returns its result', () => {
        const result = Some('x');
        const next = vi.fn((_value: number) => result);
        expect(Some(1).andThen(next)).toBe(result);
        expect(next).toHaveBeenCalledExactlyOnceWith(1);
        next.mockClear();
        None<number>().andThen(next);
        expect(next).not.toHaveBeenCalled();
    });
});

describe('Option.or', () => {
    it('ports the Rust examples', () => {
        expect(optionState(Some(2).or(None<number>()))).toStrictEqual(some(2));
        expect(optionState(None<number>().or(Some(100)))).toStrictEqual(
            some(100)
        );
        expect(optionState(Some(2).or(Some(100)))).toStrictEqual(some(2));
        expect(optionState(None<number>().or(None<number>()))).toStrictEqual(
            none
        );
    });

    it('returns the option itself on Some and optb itself on None', () => {
        const option = Some(2);
        const optb = Some(100);
        expect(option.or(optb)).toBe(option);
        expect(None<number>().or(optb)).toBe(optb);
    });
});

describe('Option.orElse', () => {
    const nobody = (): Option<string> => None();
    const vikings = (): Option<string> => Some('vikings');

    it('ports the Rust examples', () => {
        expect(optionState(Some('barbarians').orElse(vikings))).toStrictEqual(
            some('barbarians')
        );
        expect(optionState(None<string>().orElse(vikings))).toStrictEqual(
            some('vikings')
        );
        expect(optionState(None<string>().orElse(nobody))).toStrictEqual(none);
    });

    it('calls the function once, without arguments, on None only', () => {
        const recover = vi.fn(vikings);
        None<string>().orElse(recover);
        expect(recover).toHaveBeenCalledExactlyOnceWith();
        recover.mockClear();
        Some('barbarians').orElse(recover);
        expect(recover).not.toHaveBeenCalled();
    });
});

describe('Option.xor', () => {
    it('ports the Rust examples', () => {
        expect(optionState(Some(2).xor(None<number>()))).toStrictEqual(some(2));
        expect(optionState(None<number>().xor(Some(2)))).toStrictEqual(some(2));
        expect(optionState(Some(2).xor(Some(2)))).toStrictEqual(none);
        expect(optionState(None<number>().xor(None<number>()))).toStrictEqual(
            none
        );
    });

    it('looks at the variant and not at falsy payloads', () => {
        expect(Some(undefined).xor(Some(0)).isNone()).toBe(true);
        expect(
            optionState(None<undefined>().xor(Some(undefined)))
        ).toStrictEqual(some(undefined));
    });
});

describe('Option.zip', () => {
    it('ports the Rust examples', () => {
        expect(optionState(Some(1).zip(Some('hi')))).toStrictEqual(
            some([1, 'hi'])
        );
        expect(optionState(Some(1).zip(None<number>()))).toStrictEqual(none);
    });

    it('is None when the receiver is None', () => {
        expect(optionState(None<number>().zip(Some('hi')))).toStrictEqual(none);
        expect(optionState(None<number>().zip(None<string>()))).toStrictEqual(
            none
        );
    });

    it('is the inverse of unzip', () => {
        const [left, right] = Some(1).zip(Some('hi')).unzip();
        expect(optionState(left)).toStrictEqual(some(1));
        expect(optionState(right)).toStrictEqual(some('hi'));
    });
});
