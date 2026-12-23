import { describe, expect, expectTypeOf, it, vi } from 'vitest';
import { Err, Ok } from '../src/index';
import type { Result } from '../src/index';
import { errorFrom } from './support/helpers';

const left = (value: number): Result<number, number> =>
    value < 0 ? Err(value) : Ok(value);
const right = (value: number): Result<string, string> =>
    value < 0 ? Err(String(value)) : Ok(String(value));

const sameText = (a: number, b: string): boolean => String(a) === b;

describe('Result.eq with comparison functions', () => {
    it('calls only okEq, once, when both are Ok', () => {
        const okEq = vi.fn(sameText);
        const errEq = vi.fn(sameText);

        expect(left(1).eq(right(1), okEq, errEq)).toBe(true);
        expect(okEq.mock.calls).toStrictEqual([[1, '1']]);
        expect(errEq).not.toHaveBeenCalled();
    });

    it('calls only errEq, once, when both are Err', () => {
        const okEq = vi.fn(sameText);
        const errEq = vi.fn(sameText);

        expect(left(-1).eq(right(-1), okEq, errEq)).toBe(true);
        expect(okEq).not.toHaveBeenCalled();
        expect(errEq.mock.calls).toStrictEqual([[-1, '-1']]);
    });

    it('calls neither when the variants differ', () => {
        const okEq = vi.fn(() => true);
        const errEq = vi.fn(() => true);

        expect(left(1).eq(right(-1), okEq, errEq)).toBe(false);
        expect(left(-1).eq(right(1), okEq, errEq)).toBe(false);
        expect(okEq).not.toHaveBeenCalled();
        expect(errEq).not.toHaveBeenCalled();
    });

    it('types their arguments from each side', () => {
        const a: Result<number, Error> = left(1).mapErr(() => new Error('a'));
        const equal = a.eq(
            right(1),
            (x, y) => {
                expectTypeOf(x).toEqualTypeOf<number>();
                expectTypeOf(y).toEqualTypeOf<string>();
                return x === Number(y);
            },
            (x, y) => {
                expectTypeOf(x).toEqualTypeOf<Error>();
                expectTypeOf(y).toEqualTypeOf<string>();
                return x.message === y;
            }
        );

        expect(equal).toBe(true);
    });

    it('uses === for the side without a comparison function', () => {
        const always = () => true;

        expect(Err(1).eq(Err(2), always)).toBe(false);
        expect(Err(1).eq(Err(1), always)).toBe(true);
        expect(Ok(1).eq(Ok(2), undefined, always)).toBe(false);
        expect(Ok(1).eq(Ok(1), undefined, always)).toBe(true);
        expect(Err(1).eq(Err(2), undefined, always)).toBe(true);
    });

    it('uses their answer instead of ===', () => {
        const okay = Ok(1);
        const failed = Err(1);
        const never = () => false;

        expect(okay.eq(okay, never)).toBe(false);
        expect(failed.eq(failed, undefined, never)).toBe(false);
        expect(Ok(NaN).eq(Ok(NaN), Object.is)).toBe(true);
        expect(Err(NaN).eq(Err(NaN), undefined, Object.is)).toBe(true);
    });

    it('compares nested results', () => {
        const nest = (inner: Result<number, string>) => Ok(inner);
        const eq = (a: Result<number, string>, b: Result<number, string>) =>
            a.eq(b);

        expect(nest(Ok(1)).eq(nest(Ok(1)), eq)).toBe(true);
        expect(nest(Ok(1)).eq(nest(Ok(2)), eq)).toBe(false);
        expect(nest(Err('a')).eq(nest(Err('a')), eq)).toBe(true);
        expect(nest(Ok(1)).eq(nest(Err('a')), eq)).toBe(false);
    });

    it('lets their exceptions propagate', () => {
        const failure = new Error('comparison failed');
        const fail = (): boolean => {
            throw failure;
        };

        expect(errorFrom(() => Ok(1).eq(Ok(1), fail))).toBe(failure);
        expect(errorFrom(() => Err(1).eq(Err(1), undefined, fail))).toBe(
            failure
        );
    });
});
