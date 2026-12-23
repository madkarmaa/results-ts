import { describe, expect, it, vi } from 'vitest';
import { Err, None, Ok, Some } from '../src/index';
import type { Option, Result } from '../src/index';

const cases: ReadonlyArray<readonly [string, unknown, unknown, boolean]> = [
    ['equal options', Some(1), Some(1), true],
    ['different options', Some(1), Some(2), false],
    ['a Some and a None', Some(1), None(), false],
    ['two None values', None(), None(), true],
    ['equal Ok values', Ok(1), Ok(1), true],
    ['equal Err values', Err('a'), Err('a'), true],
    ['different Err values', Err('a'), Err('b'), false],
    ['an Ok and an Err', Ok(1), Err(1), false],
    ['three equal levels', Ok(Some(Err('a'))), Ok(Some(Err('a'))), true],
    ['a difference deep inside', Ok(Some(Err('a'))), Ok(Some(Err('b'))), false],
    ['different nesting', Some(Some(1)), Some(1), false],
    ['an option and its value', Some(1), 1, false],
    ['a value and an option of it', 1, Some(1), false],
    ['a None and undefined', None(), undefined, false],
    ['an option and a result', Some(1), Ok(1), false],
    ['a result and an option', Ok(1), Some(1), false],
    ['nested NaN values', Some(NaN), Some(NaN), false],
    ['nested distinct objects', Some({ id: 1 }), Some({ id: 1 }), false],
    ['options inside distinct arrays', [Some(1)], [Some(1)], false],
    ['options inside distinct objects', { a: Some(1) }, { a: Some(1) }, false]
];

describe('eq on nested containers', () => {
    it.each(cases)('compares %s', (_label, a, b, expected) => {
        expect(Some(a).eq(Some(b))).toBe(expected);
        expect(Ok(a).eq(Ok(b))).toBe(expected);
        expect(Err(a).eq(Err(b))).toBe(expected);
        expect(Some(b).eq(Some(a))).toBe(expected);
    });

    it('is false for a shared nested container that holds NaN', () => {
        const inner = Some(NaN);

        expect(Some(inner).eq(Some(inner))).toBe(false);
        expect(Ok(inner).eq(Ok(inner))).toBe(false);
    });

    it('compares many levels', () => {
        const nest = (value: number): Option<unknown> => {
            let option = Some<unknown>(value);
            for (let level = 0; level < 20; level += 1)
                option = Some<unknown>(option);
            return option;
        };

        expect(nest(1).eq(nest(1))).toBe(true);
        expect(nest(1).eq(nest(2))).toBe(false);
    });

    it('passes the nested containers to a comparison function', () => {
        const a = Some(1);
        const b = Some(2);
        const someEq = vi.fn((_a: Option<number>, _b: Option<number>) => true);

        expect(Some(a).eq(Some(b), someEq)).toBe(true);
        expect(someEq).toHaveBeenCalledTimes(1);
        expect(someEq.mock.calls[0]?.[0]).toBe(a);
        expect(someEq.mock.calls[0]?.[1]).toBe(b);
    });

    it('lets a comparison function replace the nested comparison', () => {
        const never = () => false;

        expect(Some(Some(1)).eq(Some(Some(1)), never)).toBe(false);
        expect(Ok(Ok(1)).eq(Ok(Ok(1)), never)).toBe(false);
        expect(Err(Ok(1)).eq(Err(Ok(1)), undefined, never)).toBe(false);
    });

    it('keeps the nested comparison on the side without a function', () => {
        const never = () => false;
        const failed = (): Result<Option<number>, Option<number>> =>
            Err(Some(1));

        expect(failed().eq(failed(), never)).toBe(true);
        expect(Ok(Some(1)).eq(Ok(Some(1)), undefined, never)).toBe(true);
    });
});
