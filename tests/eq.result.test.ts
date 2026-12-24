import { describe, expect, expectTypeOf, it } from 'vitest';
import { Err, None, Ok, Some } from '../src/index';
import type { Result } from '../src/index';
import { err, ok, resultState } from './support/helpers';

const shared = { id: 1 };

const pairs: ReadonlyArray<
    readonly [
        string,
        Result<unknown, unknown>,
        Result<unknown, unknown>,
        boolean
    ]
> = [
    ['Ok and an equal Ok', Ok(1), Ok(1), true],
    ['Ok and a different Ok', Ok(1), Ok(2), false],
    ['Err and an equal Err', Err(1), Err(1), true],
    ['Err and a different Err', Err(1), Err(2), false],
    ['Ok and Err with the same payload', Ok(1), Err(1), false],
    ['Err and Ok with the same payload', Err(1), Ok(1), false],
    ['Ok(undefined) and Err(undefined)', Ok(undefined), Err(undefined), false],
    ['Ok(undefined) twice', Ok(undefined), Ok(undefined), true],
    ['Err(null) and Err(undefined)', Err(null), Err(undefined), false],
    ['Ok(NaN) and Ok(NaN)', Ok(NaN), Ok(NaN), false],
    ['Err(NaN) and Err(NaN)', Err(NaN), Err(NaN), false],
    ['Ok(0) and Ok(-0)', Ok(0), Ok(-0), true],
    ['the same object in Ok', Ok(shared), Ok(shared), true],
    ['the same object in Err', Err(shared), Err(shared), true],
    ['distinct objects in Ok', Ok({ id: 1 }), Ok({ id: 1 }), false],
    ['distinct objects in Err', Err({ id: 1 }), Err({ id: 1 }), false],
    ['a number and its text in Ok', Ok(1), Ok('1'), false],
    ['a number and its text in Err', Err(1), Err('1'), false],
    ['equal nested results', Ok(Ok(1)), Ok(Ok(1)), true],
    ['equal nested options', Ok(Some(1)), Ok(Some(1)), true],
    ['nested None values in Err', Err(None()), Err(None()), true]
];

describe('Result.eq', () => {
    it.each(pairs)('compares %s', (_label, a, b, expected) => {
        expect(a.eq(b)).toBe(expected);
    });

    it('returns a boolean for payloads of different types', () => {
        const left: Result<number, string> = Ok(1);
        const right: Result<boolean, Error> = Ok(true);
        const equal = left.eq(right);

        expectTypeOf(equal).toEqualTypeOf<boolean>();
        expect(equal).toBe(false);
    });

    it('does not change either result', () => {
        const a = Ok(1);
        const b = Err('a');

        a.eq(b);

        expect(resultState(a)).toStrictEqual(ok(1));
        expect(resultState(b)).toStrictEqual(err('a'));
    });
});
