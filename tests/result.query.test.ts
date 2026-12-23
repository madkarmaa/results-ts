import { Err, Ok, type Result } from '../src/index';
import { describe, expect, it, vi } from 'vitest';
import { none, optionState, some } from './support/helpers';

const failure = new Error('callback failed');
const fail = (): never => {
    throw failure;
};
const okOf = (value: number): Result<number, string> => Ok(value);
const errOf = (error: string): Result<number, string> => Err(error);

describe('Result.isOk and Result.isErr', () => {
    it('ports the Rust examples', () => {
        expect(okOf(-3).isOk()).toBe(true);
        expect(errOf('Some error message').isOk()).toBe(false);
        expect(okOf(-3).isErr()).toBe(false);
        expect(errOf('Some error message').isErr()).toBe(true);
    });
});

describe('Result.isOkAnd', () => {
    it('ports the Rust examples', () => {
        expect(okOf(2).isOkAnd((x) => x > 1)).toBe(true);
        expect(okOf(0).isOkAnd((x) => x > 1)).toBe(false);
        expect(errOf('hey').isOkAnd((x) => x > 1)).toBe(false);
        expect(Ok('ownership').isOkAnd((x) => x.length > 1)).toBe(true);
    });

    it('calls the predicate once with the value on Ok only', () => {
        const predicate = vi.fn((value: number) => value > 1);
        okOf(2).isOkAnd(predicate);
        expect(predicate).toHaveBeenCalledExactlyOnceWith(2);
        predicate.mockClear();
        errOf('hey').isOkAnd(predicate);
        expect(predicate).not.toHaveBeenCalled();
    });

    it('propagates a predicate exception', () => {
        expect(() => okOf(1).isOkAnd(fail)).toThrow(failure);
    });
});

describe('Result.isErrAnd', () => {
    type Kind = { readonly kind: 'NotFound' | 'PermissionDenied' };
    const isNotFound = (error: Kind): boolean => error.kind === 'NotFound';

    it('ports the Rust examples', () => {
        const missing: Result<number, Kind> = Err({ kind: 'NotFound' });
        const denied: Result<number, Kind> = Err({ kind: 'PermissionDenied' });
        const present: Result<number, Kind> = Ok(123);
        expect(missing.isErrAnd(isNotFound)).toBe(true);
        expect(denied.isErrAnd(isNotFound)).toBe(false);
        expect(present.isErrAnd(isNotFound)).toBe(false);
        expect(Err('ownership').isErrAnd((x) => x.length > 1)).toBe(true);
    });

    it('calls the predicate once with the error on Err only', () => {
        const predicate = vi.fn((error: string) => error.length > 1);
        errOf('hey').isErrAnd(predicate);
        expect(predicate).toHaveBeenCalledExactlyOnceWith('hey');
        predicate.mockClear();
        okOf(1).isErrAnd(predicate);
        expect(predicate).not.toHaveBeenCalled();
    });

    it('propagates a predicate exception', () => {
        expect(() => errOf('hey').isErrAnd(fail)).toThrow(failure);
    });
});

describe('Result.ok and Result.err', () => {
    it('ports the Rust examples', () => {
        expect(optionState(okOf(2).ok())).toStrictEqual(some(2));
        expect(optionState(errOf('Nothing here').ok())).toStrictEqual(none);
        expect(optionState(okOf(2).err())).toStrictEqual(none);
        expect(optionState(errOf('Nothing here').err())).toStrictEqual(
            some('Nothing here')
        );
    });

    it('produce options that do not affect the result when mutated', () => {
        const result = okOf(2);
        result.ok().insert(9);
        result.ok().take();
        result.err().insert('late');
        expect(result.unwrap()).toBe(2);
        expect(result.err().isNone()).toBe(true);
    });
});
