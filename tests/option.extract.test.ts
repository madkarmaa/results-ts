import { None, Some } from '../src/index';
import { describe, expect, it, vi } from 'vitest';
import { errorFrom, thenable } from './support/helpers';

const failure = new Error('callback failed');
const fail = (): never => {
    throw failure;
};

describe('Option.unwrap and Option.expect', () => {
    it('returns the value on Some', () => {
        expect(Some('air').unwrap()).toBe('air');
        expect(Some('value').expect('fruits are healthy')).toBe('value');
    });

    it('unwrap throws PanicError on None', () => {
        expect(errorFrom(() => None<string>().unwrap()).name).toBe(
            'PanicError'
        );
    });

    it('expect throws PanicError with exactly the message on None', () => {
        const error = errorFrom(() =>
            None<string>().expect('fruits are healthy')
        );
        expect(error.name).toBe('PanicError');
        expect(error.message).toBe('fruits are healthy');
    });
});

describe('Option fallbacks', () => {
    it('unwrapOr ports the Rust examples', () => {
        expect(Some('car').unwrapOr('bike')).toBe('car');
        expect(None<string>().unwrapOr('bike')).toBe('bike');
    });

    it('unwrapOrElse ports the Rust examples', () => {
        const k = 10;
        expect(Some(4).unwrapOrElse(() => 2 * k)).toBe(4);
        expect(None<number>().unwrapOrElse(() => 2 * k)).toBe(20);
    });

    it('unwrapOrElse calls the function once, without arguments, on None only', () => {
        const fallback = vi.fn(() => 7);
        None<number>().unwrapOrElse(fallback);
        expect(fallback).toHaveBeenCalledExactlyOnceWith();
        fallback.mockClear();
        Some(1).unwrapOrElse(fallback);
        expect(fallback).not.toHaveBeenCalled();
    });

    it('does not insert the fallback into the option', () => {
        const option = None<number>();
        option.unwrapOr(1);
        option.unwrapOrElse(() => 2);
        expect(option.isNone()).toBe(true);
    });

    it('unwrapOrElseAsync returns a Promise and awaits the function on None only', async () => {
        const fallback = vi.fn(() => thenable(7));
        const pending = None<number>().unwrapOrElseAsync(fallback);
        expect(pending).toBeInstanceOf(Promise);
        expect(await pending).toBe(7);
        expect(fallback).toHaveBeenCalledExactlyOnceWith();
        fallback.mockClear();
        const present = Some(1).unwrapOrElseAsync(fallback);
        expect(present).toBeInstanceOf(Promise);
        expect(await present).toBe(1);
        expect(fallback).not.toHaveBeenCalled();
    });

    it('propagates callback failures', async () => {
        expect(() => None<number>().unwrapOrElse(fail)).toThrow(failure);
        await expect(
            None<number>().unwrapOrElseAsync(() => Promise.reject(failure))
        ).rejects.toBe(failure);
    });
});

describe('Option.mapOr family', () => {
    it('mapOr ports the Rust examples', () => {
        expect(Some('foo').mapOr(42, (v) => v.length)).toBe(3);
        expect(None<string>().mapOr(42, (v) => v.length)).toBe(42);
    });

    it('mapOr calls the function once with the value on Some only', () => {
        const map = vi.fn((value: string) => value.length);
        Some('foo').mapOr(42, map);
        expect(map).toHaveBeenCalledExactlyOnceWith('foo');
        map.mockClear();
        None<string>().mapOr(42, map);
        expect(map).not.toHaveBeenCalled();
    });

    it('mapOrElse ports the Rust examples', () => {
        const k = 21;
        expect(
            Some('foo').mapOrElse(
                () => 2 * k,
                (v) => v.length
            )
        ).toBe(3);
        expect(
            None<string>().mapOrElse(
                () => 2 * k,
                (v) => v.length
            )
        ).toBe(42);
    });

    it('mapOrElse calls exactly one function with the documented arguments', () => {
        const onNone = vi.fn(() => 0);
        const onSome = vi.fn((value: string) => value.length);
        Some('foo').mapOrElse(onNone, onSome);
        expect(onSome).toHaveBeenCalledExactlyOnceWith('foo');
        expect(onNone).not.toHaveBeenCalled();
        onSome.mockClear();
        None<string>().mapOrElse(onNone, onSome);
        expect(onNone).toHaveBeenCalledExactlyOnceWith();
        expect(onSome).not.toHaveBeenCalled();
    });

    it('mapOrElseAsync awaits exactly one function and returns a Promise', async () => {
        const onNone = vi.fn(() => thenable(0));
        const onSome = vi.fn((value: string) => thenable(value.length));
        const pending = Some('foo').mapOrElseAsync(onNone, onSome);
        expect(pending).toBeInstanceOf(Promise);
        expect(await pending).toBe(3);
        expect(onSome).toHaveBeenCalledExactlyOnceWith('foo');
        expect(onNone).not.toHaveBeenCalled();
        onSome.mockClear();
        expect(await None<string>().mapOrElseAsync(onNone, onSome)).toBe(0);
        expect(onNone).toHaveBeenCalledExactlyOnceWith();
        expect(onSome).not.toHaveBeenCalled();
    });

    it('propagates callback failures', async () => {
        expect(() => Some(1).mapOr(0, fail)).toThrow(failure);
        expect(() => None<number>().mapOrElse(fail, () => 1)).toThrow(failure);
        await expect(
            Some(1).mapOrElseAsync(
                async () => 0,
                () => Promise.reject(failure)
            )
        ).rejects.toBe(failure);
    });
});
