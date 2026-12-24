import { Err, Ok, type Result } from '../src/index';
import { describe, expect, it, vi } from 'vitest';
import { thenable } from './support/helpers';

const failure = new Error('callback failed');
const fail = (): never => {
    throw failure;
};
const count = (text: string): number => text.length;
const okOf = <T>(value: T): Result<T, string> => Ok(value);
const errOf = <T = number>(error: string): Result<T, string> => Err(error);

describe('Result fallbacks', () => {
    it('unwrapOr ports the Rust examples', () => {
        expect(okOf(9).unwrapOr(2)).toBe(9);
        expect(errOf('error').unwrapOr(2)).toBe(2);
    });

    it('unwrapOrElse ports the Rust examples', () => {
        expect(okOf(2).unwrapOrElse(count)).toBe(2);
        expect(errOf('foo').unwrapOrElse(count)).toBe(3);
    });

    it('unwrapOrElse calls the function once with the error on Err only', () => {
        const fallback = vi.fn(count);
        errOf('foo').unwrapOrElse(fallback);
        expect(fallback).toHaveBeenCalledExactlyOnceWith('foo');
        fallback.mockClear();
        okOf(2).unwrapOrElse(fallback);
        expect(fallback).not.toHaveBeenCalled();
    });

    it('unwrapOrElseAsync returns a Promise and awaits the function on Err only', async () => {
        const fallback = vi.fn((error: string) => thenable(error.length));
        const pending = errOf('foo').unwrapOrElseAsync(fallback);
        expect(pending).toBeInstanceOf(Promise);
        expect(await pending).toBe(3);
        expect(fallback).toHaveBeenCalledExactlyOnceWith('foo');
        fallback.mockClear();
        const present = okOf(2).unwrapOrElseAsync(fallback);
        expect(present).toBeInstanceOf(Promise);
        expect(await present).toBe(2);
        expect(fallback).not.toHaveBeenCalled();
    });
});

describe('Result.mapOr family', () => {
    it('mapOr ports the Rust examples', () => {
        expect(okOf('foo').mapOr(42, (v) => v.length)).toBe(3);
        expect(errOf<string>('bar').mapOr(42, (v) => v.length)).toBe(42);
    });

    it('mapOr calls the function once with the value on Ok only', () => {
        const map = vi.fn(count);
        okOf('foo').mapOr(42, map);
        expect(map).toHaveBeenCalledExactlyOnceWith('foo');
        map.mockClear();
        errOf<string>('bar').mapOr(42, map);
        expect(map).not.toHaveBeenCalled();
    });

    it('mapOrElse ports the Rust examples', () => {
        const k = 21;
        expect(
            okOf('foo').mapOrElse(
                () => k * 2,
                (v) => v.length
            )
        ).toBe(3);
        expect(
            errOf<string>('bar').mapOrElse(
                () => k * 2,
                (v) => v.length
            )
        ).toBe(42);
    });

    it('mapOrElse calls exactly one function with its payload', () => {
        const onErr = vi.fn((error: string) => `err ${error}`);
        const onOk = vi.fn((value: number) => `ok ${value}`);
        expect(okOf(1).mapOrElse(onErr, onOk)).toBe('ok 1');
        expect(onOk).toHaveBeenCalledExactlyOnceWith(1);
        expect(onErr).not.toHaveBeenCalled();
        onOk.mockClear();
        expect(errOf('bad').mapOrElse(onErr, onOk)).toBe('err bad');
        expect(onErr).toHaveBeenCalledExactlyOnceWith('bad');
        expect(onOk).not.toHaveBeenCalled();
    });

    it('mapOrElseAsync awaits exactly one function with its payload', async () => {
        const onErr = vi.fn((error: string) => thenable(`err ${error}`));
        const onOk = vi.fn((value: number) => thenable(`ok ${value}`));
        const pending = okOf(1).mapOrElseAsync(onErr, onOk);
        expect(pending).toBeInstanceOf(Promise);
        expect(await pending).toBe('ok 1');
        expect(onOk).toHaveBeenCalledExactlyOnceWith(1);
        expect(onErr).not.toHaveBeenCalled();
        onOk.mockClear();
        expect(await errOf('bad').mapOrElseAsync(onErr, onOk)).toBe('err bad');
        expect(onErr).toHaveBeenCalledExactlyOnceWith('bad');
        expect(onOk).not.toHaveBeenCalled();
    });

    it('propagates callback failures', async () => {
        expect(() => errOf('bad').unwrapOrElse(fail)).toThrow(failure);
        expect(() => okOf(1).mapOr(0, fail)).toThrow(failure);
        expect(() => errOf('bad').mapOrElse(fail, () => 1)).toThrow(failure);
        await expect(
            errOf('bad').unwrapOrElseAsync(() => Promise.reject(failure))
        ).rejects.toBe(failure);
        await expect(
            okOf(1).mapOrElseAsync(
                async () => 0,
                () => Promise.reject(failure)
            )
        ).rejects.toBe(failure);
    });
});
