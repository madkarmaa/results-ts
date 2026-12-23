import { describe, expect, it } from 'vitest';
import { Err, None, Ok, Some } from '../src/index';
import type { Option, Result } from '../src/index';

const shared = { id: 1 };
const plain = [1, 1, 2, '1', undefined, null, 0, -0, shared, shared, {}];
const nested = [Some(1), Some(1), None(), Ok(1), Ok(1), Err(1), Ok(None())];
const payloads: readonly unknown[] = [...plain, ...nested, Ok(None())];

const options: readonly Option<unknown>[] = [
    None(),
    None(),
    ...payloads.map((payload) => Some<unknown>(payload))
];

const results: readonly Result<unknown, unknown>[] = [
    ...payloads.map((payload) => Ok<unknown>(payload)),
    ...payloads.map((payload) => Err<unknown>(payload))
];

const looseEquals = (a: unknown, b: unknown): boolean =>
    String(a) === String(b);

type Equality<C> = (a: C, b: C) => boolean;

const expectEquivalence = <C>(
    items: readonly C[],
    equals: Equality<C>
): void => {
    for (const a of items) {
        expect(equals(a, a)).toBe(true);
        for (const b of items) {
            expect(equals(a, b)).toBe(equals(b, a));
            if (!equals(a, b)) continue;
            for (const c of items)
                if (equals(b, c)) expect(equals(a, c)).toBe(true);
        }
    }
};

describe('eq as an equivalence relation', () => {
    it('holds for options compared by value', () => {
        expectEquivalence(options, (a, b) => a.eq(b));
    });

    it('holds for results compared by value', () => {
        expectEquivalence(results, (a, b) => a.eq(b));
    });

    it('holds for options with an equivalence function', () => {
        expectEquivalence(options, (a, b) => a.eq(b, looseEquals));
    });

    it('holds for results with equivalence functions', () => {
        expectEquivalence(results, (a, b) => a.eq(b, looseEquals, looseEquals));
    });

    it('is not reflexive for NaN, like PartialEq for floats', () => {
        const some = Some(NaN);
        const okay = Ok(NaN);
        const failed = Err(NaN);

        expect(some.eq(some)).toBe(false);
        expect(okay.eq(okay)).toBe(false);
        expect(failed.eq(failed)).toBe(false);
    });
});
