import { describe, expect, expectTypeOf, it, vi } from 'vitest';
import { None, Some } from '../src/index';
import type { Option } from '../src/index';
import { errorFrom, none, optionState, some } from './support/helpers';

const shared = { id: 1 };

const pairs: ReadonlyArray<
    readonly [string, Option<unknown>, Option<unknown>, boolean]
> = [
    ['Some and an equal Some', Some(1), Some(1), true],
    ['Some and a different Some', Some(1), Some(2), false],
    ['Some and None', Some(1), None(), false],
    ['None and Some', None(), Some(1), false],
    ['None and None', None(), None(), true],
    ['Some(undefined) and None', Some(undefined), None(), false],
    ['Some(null) and Some(undefined)', Some(null), Some(undefined), false],
    ['Some(0) and Some(-0)', Some(0), Some(-0), true],
    ['Some(NaN) and Some(NaN)', Some(NaN), Some(NaN), false],
    ['the same object', Some(shared), Some(shared), true],
    ['equal but distinct objects', Some({ id: 1 }), Some({ id: 1 }), false],
    ['a number and its text', Some(1), Some('1'), false],
    ['equal nested options', Some(Some(1)), Some(Some(1)), true],
    ['different nested options', Some(Some(1)), Some(Some(2)), false]
];

describe('Option.eq', () => {
    it.each(pairs)('compares %s', (_label, a, b, expected) => {
        expect(a.eq(b)).toBe(expected);
    });

    it('returns a boolean for payloads of different types', () => {
        const equal = Some(1).eq(Some('1'));

        expectTypeOf(equal).toEqualTypeOf<boolean>();
        expect(equal).toBe(false);
    });

    it('does not change either option', () => {
        const a = Some(1);
        const b = None<number>();

        a.eq(b);

        expect(optionState(a)).toStrictEqual(some(1));
        expect(optionState(b)).toStrictEqual(none);
    });

    it('compares the current state of a mutated option', () => {
        const option = None<number>();
        option.insert(1);

        expect(option.eq(Some(1))).toBe(true);

        option.take();

        expect(option.eq(None())).toBe(true);
    });
});

describe('Option.eq with a comparison function', () => {
    it('calls it once with the receiver value first', () => {
        const eq = vi.fn((a: number, b: string) => String(a) === b);

        expect(Some(1).eq(Some('1'), eq)).toBe(true);
        expect(eq.mock.calls).toStrictEqual([[1, '1']]);
    });

    it('types its arguments from each side', () => {
        const equal = Some(1).eq(Some('1'), (a, b) => {
            expectTypeOf(a).toEqualTypeOf<number>();
            expectTypeOf(b).toEqualTypeOf<string>();
            return a === Number(b);
        });

        expect(equal).toBe(true);
    });

    it.each([
        ['Some and None', Some(1), None<number>(), false],
        ['None and Some', None<number>(), Some(1), false],
        ['None and None', None<number>(), None<number>(), true]
    ])('does not call it for %s', (_label, a, b, expected) => {
        const eq = vi.fn(() => !expected);

        expect(a.eq(b, eq)).toBe(expected);
        expect(eq).not.toHaveBeenCalled();
    });

    it('uses its answer instead of ===', () => {
        const option = Some(1);

        expect(option.eq(option, () => false)).toBe(false);
        expect(Some(1).eq(Some(2), () => true)).toBe(true);
        expect(Some(NaN).eq(Some(NaN), Object.is)).toBe(true);
        expect(Some(0).eq(Some(-0), Object.is)).toBe(false);
    });

    it('uses === when it is undefined', () => {
        expect(Some(1).eq(Some(1), undefined)).toBe(true);
        expect(Some({}).eq(Some({}), undefined)).toBe(false);
    });

    it('compares nested options', () => {
        const eq = (a: Option<number>, b: Option<number>) => a.eq(b);

        expect(Some(Some(1)).eq(Some(Some(1)), eq)).toBe(true);
        expect(Some(Some(1)).eq(Some(Some(2)), eq)).toBe(false);
        expect(Some(Some(1)).eq(Some(None<number>()), eq)).toBe(false);
        expect(Some(None<number>()).eq(Some(None<number>()), eq)).toBe(true);
        expect(Some(None<number>()).eq(None(), eq)).toBe(false);
    });

    it('lets its exception propagate', () => {
        const failure = new Error('comparison failed');
        const thrown = errorFrom(() =>
            Some(1).eq(Some(1), () => {
                throw failure;
            })
        );

        expect(thrown).toBe(failure);
    });
});
