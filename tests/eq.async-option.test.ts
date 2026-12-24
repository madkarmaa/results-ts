import { describe, expect, expectTypeOf, it, vi } from 'vitest';
import { Err, None, Ok, Some } from '../src/index';
import type { Option } from '../src/index';
import { rejectionOf, thenable, untyped } from './support/helpers';
import { liftOption, rejectedOption } from './support/lift';

const pairs: ReadonlyArray<
    readonly [string, Option<unknown>, Option<unknown>, boolean]
> = [
    ['Some and an equal Some', Some(1), Some(1), true],
    ['Some and a different Some', Some(1), Some(2), false],
    ['Some and None', Some(1), None(), false],
    ['None and Some', None(), Some(1), false],
    ['None and None', None(), None(), true],
    ['Some(NaN) and Some(NaN)', Some(NaN), Some(NaN), false],
    ['distinct objects', Some({}), Some({}), false],
    ['a number and its text', Some(1), Some('1'), false],
    ['equal nested results', Some(Err(1)), Some(Err(1)), true],
    ['different nested results', Some(Err(1)), Some(Ok(1)), false]
];

describe('AsyncOption.eq', () => {
    it.each(pairs)('compares %s', async (_label, a, b, expected) => {
        const receiver = liftOption(a);

        expect(await receiver.eq(b)).toBe(expected);
        expect(await receiver.eq(Promise.resolve(b))).toBe(expected);
        expect(await receiver.eq(thenable(b))).toBe(expected);
        expect(await receiver.eq(liftOption(b))).toBe(expected);
    });

    it('returns a promise of a boolean', async () => {
        const pending = liftOption(Some(1)).eq(Some('1'));

        expectTypeOf(pending).toEqualTypeOf<Promise<boolean>>();
        expect(pending).toBeInstanceOf(Promise);
        expect(await pending).toBe(false);
    });

    it('is reflexive', async () => {
        const some = liftOption(Some(1));
        const none = liftOption(None());

        expect(await some.eq(some)).toBe(true);
        expect(await none.eq(none)).toBe(true);
    });

    it('calls eq once with the receiver value first', async () => {
        const eq = vi.fn((a: number, b: string) => String(a) === b);
        const receiver = liftOption(Some(1));

        expect(await receiver.eq(Some('1'), eq)).toBe(true);
        expect(await receiver.eq(thenable(Some('2')), eq)).toBe(false);
        expect(eq.mock.calls).toStrictEqual([
            [1, '1'],
            [1, '2']
        ]);
    });

    it('does not call eq without two values', async () => {
        const eq = vi.fn(() => true);
        const none = liftOption(None<number>());

        expect(await liftOption(Some(1)).eq(None(), eq)).toBe(false);
        expect(await none.eq(Some(1), eq)).toBe(false);
        expect(await none.eq(None(), eq)).toBe(true);
        expect(eq).not.toHaveBeenCalled();
    });

    it('rejects when the receiver, the operand, or eq fails', async () => {
        const reason = new Error('failed');
        const some = liftOption(Some(1));
        const fail = (): boolean => {
            throw reason;
        };

        expect(await rejectionOf(rejectedOption(reason).eq(Some(1)))).toBe(
            reason
        );
        expect(await rejectionOf(some.eq(rejectedOption(reason)))).toBe(reason);
        expect(
            await rejectionOf(liftOption(None()).eq(rejectedOption(reason)))
        ).toBe(reason);
        expect(await rejectionOf(some.eq(Some(1), fail))).toBe(reason);
    });

    it('rejects with one of the reasons when both sides fail', async () => {
        const pending = rejectedOption('a').eq(rejectedOption('b'));

        expect(['a', 'b']).toContain(await rejectionOf(pending));
    });

    it.each([
        ['undefined', undefined],
        ['null', null],
        ['a number', 1],
        ['a plain object', {}],
        ['a Result', Ok(1)],
        ['a promise of a number', Promise.resolve(1)],
        ['a promise of a Result', Promise.resolve(Ok(1))]
    ])('rejects for %s as the operand', async (_label, operand) => {
        const other = untyped<Option<number>>(operand);

        for (const receiver of [Some(1), None<number>()])
            expect(
                await rejectionOf(liftOption(receiver).eq(other))
            ).toBeInstanceOf(Error);
    });

    it('rejects for an invalid eq', async () => {
        const eq = untyped<() => boolean>('eq');
        const some = liftOption(Some(1));

        expect(await rejectionOf(some.eq(Some(1), eq))).toBeInstanceOf(Error);
        expect(await rejectionOf(some.eq(None(), eq))).toBeInstanceOf(Error);
    });
});
