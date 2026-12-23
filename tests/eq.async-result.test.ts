import { describe, expect, expectTypeOf, it, vi } from 'vitest';
import { Err, Ok, Some } from '../src/index';
import type { Result } from '../src/index';
import { rejectionOf, thenable, untyped } from './support/helpers';
import { liftResult, rejectedResult } from './support/lift';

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
    ['Ok and Err', Ok(1), Err(1), false],
    ['Err and Ok', Err(1), Ok(1), false],
    ['Ok(NaN) and Ok(NaN)', Ok(NaN), Ok(NaN), false],
    ['distinct objects in Err', Err({}), Err({}), false],
    ['a number and its text', Ok(1), Ok('1'), false],
    ['equal nested options in Ok', Ok(Some(1)), Ok(Some(1)), true],
    ['equal nested options in Err', Err(Some(1)), Err(Some(1)), true],
    ['different nested options', Ok(Some(1)), Ok(Some(2)), false]
];

const sameText = (a: number, b: string): boolean => String(a) === b;

describe('AsyncResult.eq', () => {
    it.each(pairs)('compares %s', async (_label, a, b, expected) => {
        const receiver = liftResult(a);

        expect(await receiver.eq(b)).toBe(expected);
        expect(await receiver.eq(Promise.resolve(b))).toBe(expected);
        expect(await receiver.eq(thenable(b))).toBe(expected);
        expect(await receiver.eq(liftResult(b))).toBe(expected);
    });

    it('returns a promise of a boolean', async () => {
        const pending = liftResult(Ok(1)).eq(Ok('1'));

        expectTypeOf(pending).toEqualTypeOf<Promise<boolean>>();
        expect(pending).toBeInstanceOf(Promise);
        expect(await pending).toBe(false);
    });

    it('is reflexive', async () => {
        const okay = liftResult(Ok(1));
        const failed = liftResult(Err('a'));

        expect(await okay.eq(okay)).toBe(true);
        expect(await failed.eq(failed)).toBe(true);
    });

    it('calls only the function for the shared variant', async () => {
        const okEq = vi.fn(sameText);
        const errEq = vi.fn(sameText);

        expect(await liftResult(Ok(1)).eq(Ok('1'), okEq, errEq)).toBe(true);
        expect(okEq.mock.calls).toStrictEqual([[1, '1']]);
        expect(errEq).not.toHaveBeenCalled();

        okEq.mockClear();
        const failed = liftResult(Err(2));

        expect(await failed.eq(thenable(Err('2')), okEq, errEq)).toBe(true);
        expect(errEq.mock.calls).toStrictEqual([[2, '2']]);
        expect(await failed.eq(Ok('2'), okEq, errEq)).toBe(false);
        expect(errEq).toHaveBeenCalledTimes(1);
        expect(okEq).not.toHaveBeenCalled();
    });

    it('rejects when the receiver, the operand, or okEq fails', async () => {
        const reason = new Error('failed');
        const okay = liftResult(Ok(1));
        const rejected = rejectedResult(reason);
        const fail = (): boolean => {
            throw reason;
        };

        expect(await rejectionOf(rejected.eq(Ok(1)))).toBe(reason);
        expect(await rejectionOf(okay.eq(rejected))).toBe(reason);
        expect(await rejectionOf(okay.eq(Ok(1), fail))).toBe(reason);
        expect(
            await rejectionOf(liftResult(Err(1)).eq(Err(1), undefined, fail))
        ).toBe(reason);
    });

    it('rejects with one of the reasons when both sides fail', async () => {
        const pending = rejectedResult('a').eq(rejectedResult('b'));

        expect(['a', 'b']).toContain(await rejectionOf(pending));
    });

    it.each([
        ['undefined', undefined],
        ['null', null],
        ['a number', 1],
        ['a plain object', {}],
        ['an Option', Some(1)],
        ['a promise of a number', Promise.resolve(1)],
        ['a promise of an Option', Promise.resolve(Some(1))]
    ])('rejects for %s as the operand', async (_label, operand) => {
        const other = untyped<Result<number, number>>(operand);

        for (const receiver of [Ok(1), Err(1)])
            expect(
                await rejectionOf(liftResult(receiver).eq(other))
            ).toBeInstanceOf(Error);
    });

    it('rejects for an invalid okEq or errEq', async () => {
        const eq = untyped<() => boolean>('eq');
        const okay = liftResult(Ok(1));

        expect(await rejectionOf(okay.eq(Ok(1), eq))).toBeInstanceOf(Error);
        expect(await rejectionOf(okay.eq(Ok(1), undefined, eq))).toBeInstanceOf(
            Error
        );
    });
});
