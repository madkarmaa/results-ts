import { describe, expect, expectTypeOf, it } from 'vitest';
import { Err, None, Ok, Result, Some } from '../src/index';
import { collect, err, ok, resultState } from './support/helpers';

const parsePort = (text: string) => {
    const port = Number(text);
    return Number.isInteger(port) ? Ok(port) : Err(`Invalid port: ${text}`);
};

describe('the guide on collecting, iterating, and comparing', () => {
    it('collects parsed ports', () => {
        const ports = Result.fromIter(['80', '443'].map(parsePort));

        expectTypeOf(ports).toEqualTypeOf<Result<number[], string>>();
        expect(resultState(ports)).toStrictEqual(ok([80, 443]));
    });

    it('returns the first invalid port', () => {
        const failed = Result.fromIter(['80', 'http'].map(parsePort));

        expect(resultState(failed)).toStrictEqual(err('Invalid port: http'));
    });

    it('reads the contained value, or nothing for Err and None', async () => {
        expect([...parsePort('80')]).toStrictEqual([80]);
        expect([...parsePort('http'), ...None()]).toStrictEqual([]);
        expect(
            await collect(Some(1).mapAsync(async (n) => n + 1))
        ).toStrictEqual([2]);
    });

    it('compares by value or with a comparison function', () => {
        const same = Ok(Some(1)).eq(Ok(Some(1)));
        const sameId = Some({ id: 1 }).eq(
            Some({ id: 1 }),
            (a, b) => a.id === b.id
        );

        expect(same).toBe(true);
        expect(sameId).toBe(true);
        expect(Some({ id: 1 }).eq(Some({ id: 1 }))).toBe(false);
    });

    it('needs the tester because toEqual cannot tell errors apart', () => {
        expect(Err('a')).toEqual(Err('b'));
    });
});
