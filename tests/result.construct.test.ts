import { Err, Ok, type Result } from '../src/index';
import { describe, expect, it, vi } from 'vitest';
import { plainPayloads } from './support/payloads';

describe('constructing a Result', () => {
    it('exposes the documented _isOk discriminant', () => {
        expect(Ok(1)._isOk).toBe(true);
        expect(Err(1)._isOk).toBe(false);
    });

    describe.each(plainPayloads)('holding %s', (_name, payload) => {
        it('Ok keeps the identical value', () => {
            const result: Result<unknown, string> = Ok(payload);
            expect(result.isOk()).toBe(true);
            expect(result.isErr()).toBe(false);
            expect(result.unwrap()).toBe(payload);
            expect(result.expect('present')).toBe(payload);
            expect(result.unwrapOr('fallback')).toBe(payload);
            expect(result.map((value) => value).unwrap()).toBe(payload);
            expect(result.mapErr(() => 'other').unwrap()).toBe(payload);
            expect(result.or(Err('late')).unwrap()).toBe(payload);
            expect(result.ok().unwrap()).toBe(payload);
        });

        it('has a string representation', () => {
            expect(Ok(payload).toString()).toBeTypeOf('string');
            expect(Err(payload).toString()).toBeTypeOf('string');
        });

        it('Ok is yielded once by iter', () => {
            const values = [...Ok(payload).iter()];
            expect(values).toHaveLength(1);
            expect(values[0]).toBe(payload);
        });

        it('Err keeps the identical error', () => {
            const result: Result<string, unknown> = Err(payload);
            expect(result.isErr()).toBe(true);
            expect(result.isOk()).toBe(false);
            expect(result.unwrapErr()).toBe(payload);
            expect(result.expectErr('failed')).toBe(payload);
            expect(result.map(() => 'other').unwrapErr()).toBe(payload);
            expect(result.mapErr((error) => error).unwrapErr()).toBe(payload);
            expect(result.and(Ok('late')).unwrapErr()).toBe(payload);
            expect(result.andThen(() => Ok('late')).unwrapErr()).toBe(payload);
            expect(result.err().unwrap()).toBe(payload);
            expect([...result.iter()]).toStrictEqual([]);
        });
    });
});

describe('Result.match', () => {
    it('calls only the Ok handler, once, with the value', () => {
        const onOk = vi.fn((value: number) => `ok ${value}`);
        const onErr = vi.fn((error: string) => `err ${error}`);
        const result: Result<number, string> = Ok(2);
        expect(result.match({ Ok: onOk, Err: onErr })).toBe('ok 2');
        expect(onOk).toHaveBeenCalledExactlyOnceWith(2);
        expect(onErr).not.toHaveBeenCalled();
    });

    it('calls only the Err handler, once, with the error', () => {
        const onOk = vi.fn((value: number) => `ok ${value}`);
        const onErr = vi.fn((error: string) => `err ${error}`);
        const result: Result<number, string> = Err('bad');
        expect(result.match({ Ok: onOk, Err: onErr })).toBe('err bad');
        expect(onErr).toHaveBeenCalledExactlyOnceWith('bad');
        expect(onOk).not.toHaveBeenCalled();
    });
});

describe('Result.iter', () => {
    it('ports the Rust examples', () => {
        const present: Result<number, string> = Ok(7);
        const absent: Result<number, string> = Err('nothing!');
        expect(present.iter().next().value).toBe(7);
        expect(absent.iter().next().done).toBe(true);
    });

    it('is exhausted after one value', () => {
        const iterator = Ok(7).iter();
        expect(iterator.next()).toMatchObject({ value: 7, done: false });
        expect(iterator.next().done).toBe(true);
        expect([...iterator]).toStrictEqual([]);
    });

    it('yields an array payload as one item and starts over on each call', () => {
        const result = Ok([1, 2]);
        expect([...result.iter(), ...result.iter()]).toStrictEqual([
            [1, 2],
            [1, 2]
        ]);
    });
});

describe('Result.toString', () => {
    it.each([
        ['Ok', Ok(1)],
        ['Err', Err('bad')]
    ])(
        'returns the string used by implicit conversion for %s',
        (_name, result) => {
            expect(result.toString()).toBeTypeOf('string');
            expect(`${result}`).toBe(result.toString());
        }
    );

    it('tells the variants apart', () => {
        expect(Ok(1).toString()).not.toBe(Err(1).toString());
    });
});
