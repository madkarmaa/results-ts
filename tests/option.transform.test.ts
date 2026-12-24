import { None, Some, type Option } from '../src/index';
import { describe, expect, it, vi } from 'vitest';
import {
    err,
    none,
    ok,
    optionState,
    resultState,
    some
} from './support/helpers';

const failure = new Error('callback failed');
const fail = (): never => {
    throw failure;
};

describe('Option.map', () => {
    it('ports the Rust examples', () => {
        expect(
            optionState(Some('Hello, World!').map((s) => s.length))
        ).toStrictEqual(some(13));
        expect(optionState(None<string>().map((s) => s.length))).toStrictEqual(
            none
        );
    });

    it('calls the function once with the value on Some only', () => {
        const map = vi.fn((value: number) => value + 1);
        Some(1).map(map);
        expect(map).toHaveBeenCalledExactlyOnceWith(1);
        map.mockClear();
        None<number>().map(map);
        expect(map).not.toHaveBeenCalled();
    });

    it('keeps an undefined result as Some', () => {
        expect(
            Some(1)
                .map(() => undefined)
                .isSome()
        ).toBe(true);
    });

    it('does not flatten an Option returned by the function', () => {
        const mapped = Some(1).map(() => None<number>());
        expect(mapped.isSome()).toBe(true);
        expect(mapped.unwrap().isNone()).toBe(true);
    });

    it('composes', () => {
        const double = (n: number): number => n * 2;
        const show = (n: number): string => `<${n}>`;
        expect(optionState(Some(4).map(double).map(show))).toStrictEqual(
            optionState(Some(4).map((n) => show(double(n))))
        );
    });

    it('leaves the receiver unchanged', () => {
        const option = Some(1);
        option.map((n) => n + 1);
        expect(option.unwrap()).toBe(1);
    });
});

describe('Option.inspect', () => {
    it('ports the Rust example', () => {
        const seen: number[] = [];
        const at = (index: number): Option<number> => {
            const value = [1, 2, 3][index];
            return value === undefined ? None() : Some(value);
        };
        const inspected = at(1).inspect((x) => void seen.push(x));
        expect(inspected.expect('list should be long enough')).toBe(2);
        at(5).inspect((x) => void seen.push(x));
        expect(seen).toStrictEqual([2]);
    });

    it('returns the original option', () => {
        const present = Some(1);
        const absent = None<number>();
        expect(present.inspect(() => undefined)).toBe(present);
        expect(absent.inspect(() => undefined)).toBe(absent);
    });
});

describe('Option.filter', () => {
    const isEven = (n: number): boolean => n % 2 === 0;

    it('ports the Rust examples', () => {
        expect(optionState(None<number>().filter(isEven))).toStrictEqual(none);
        expect(optionState(Some(3).filter(isEven))).toStrictEqual(none);
        expect(optionState(Some(4).filter(isEven))).toStrictEqual(some(4));
    });

    it('calls the predicate once with the value on Some only', () => {
        const predicate = vi.fn(isEven);
        Some(4).filter(predicate);
        expect(predicate).toHaveBeenCalledExactlyOnceWith(4);
        predicate.mockClear();
        None<number>().filter(predicate);
        expect(predicate).not.toHaveBeenCalled();
    });

    it('does not empty the receiver when the predicate rejects', () => {
        const option = Some(3);
        option.filter(isEven);
        expect(optionState(option)).toStrictEqual(some(3));
    });
});

describe('Option.okOr and Option.okOrElse', () => {
    it('ports the Rust examples', () => {
        expect(resultState(Some('foo').okOr(0))).toStrictEqual(ok('foo'));
        expect(resultState(None<string>().okOr(0))).toStrictEqual(err(0));
        expect(resultState(Some('foo').okOrElse(() => 0))).toStrictEqual(
            ok('foo')
        );
        expect(resultState(None<string>().okOrElse(() => 0))).toStrictEqual(
            err(0)
        );
    });

    it('okOrElse calls the function once, without arguments, on None only', () => {
        const makeError = vi.fn(() => 'missing');
        None<number>().okOrElse(makeError);
        expect(makeError).toHaveBeenCalledExactlyOnceWith();
        makeError.mockClear();
        Some(1).okOrElse(makeError);
        expect(makeError).not.toHaveBeenCalled();
    });

    it('okOr keeps an undefined error', () => {
        expect(None<number>().okOr(undefined).isErr()).toBe(true);
    });
});

describe('callback exceptions', () => {
    it('propagate unchanged', () => {
        expect(() => Some(1).map(fail)).toThrow(failure);
        expect(() => Some(1).inspect(fail)).toThrow(failure);
        expect(() => Some(1).filter(fail)).toThrow(failure);
        expect(() => Some(1).andThen(fail)).toThrow(failure);
        expect(() => None<number>().orElse(fail)).toThrow(failure);
        expect(() => None<number>().okOrElse(fail)).toThrow(failure);
        expect(() => Some(1).match({ Some: fail, None: () => 0 })).toThrow(
            failure
        );
    });
});
