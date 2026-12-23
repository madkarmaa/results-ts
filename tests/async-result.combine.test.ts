import { Err, Ok, type AsyncResult, type Result } from '../src/index';
import { describe, expect, it, vi } from 'vitest';
import {
    err,
    ok,
    rejectionOf,
    resultState,
    thenable,
    tick
} from './support/helpers';

type R = Result<number, string>;
type Operand = R | PromiseLike<R>;
type Combine = (
    result: AsyncResult<number, string>,
    operand: Operand
) => AsyncResult<number, string>;
const lift = (result: R): AsyncResult<number, string> =>
    result.mapAsync(async (n) => n);

const table: ReadonlyArray<
    readonly [string, Combine, unknown, unknown, unknown, unknown]
> = [
    [
        'and',
        (r, operand) => r.and(operand),
        ok(2),
        err('late'),
        err('early'),
        err('early')
    ],
    ['or', (r, operand) => r.or(operand), ok(1), ok(1), ok(2), err('late')]
];

describe.each(table)(
    'AsyncResult.%s',
    (_name, combine, okOk, okErr, errOk, errErr) => {
        const rows: ReadonlyArray<readonly [() => R, () => R, unknown]> = [
            [() => Ok(1), () => Ok(2), okOk],
            [() => Ok(1), () => Err('late'), okErr],
            [() => Err('early'), () => Ok(2), errOk],
            [() => Err('early'), () => Err('late'), errErr]
        ];

        it.each([
            ['a synchronous operand', (result: R): Operand => result],
            ['a promise', (result: R): Operand => Promise.resolve(result)],
            ['a thenable', (result: R): Operand => thenable(result)],
            ['an AsyncResult', (result: R): Operand => lift(result)]
        ])('covers the truth table with %s', async (_kind, wrap) => {
            for (const [left, right, expected] of rows)
                expect(
                    resultState(await combine(lift(left()), wrap(right())))
                ).toStrictEqual(expected);
        });

        it.each<readonly [string, () => R]>([
            ['Ok', () => Ok(1)],
            ['Err', () => Err('early')]
        ])('propagates an operand rejection on %s', async (_variant, make) => {
            const failure = new Error('operand failed');
            expect(
                await rejectionOf(
                    combine(lift(make()), Promise.reject(failure))
                )
            ).toBe(failure);
        });

        it('propagates a receiver rejection', async () => {
            const failure = new Error('receiver failed');
            const receiver = lift(Ok(1)).mapAsync((): Promise<number> =>
                Promise.reject(failure)
            );
            expect(
                await rejectionOf(combine(receiver, Promise.resolve(Ok(2))))
            ).toBe(failure);
        });

        it('subscribes to the operand while the receiver is still pending', async () => {
            const gate = Promise.withResolvers<number>();
            const inner = Promise.resolve<R>(Ok(2));
            const subscribed = vi.fn();
            const operand: PromiseLike<R> = {
                then: (onFulfilled, onRejected) => {
                    subscribed();
                    return inner.then(onFulfilled, onRejected);
                }
            };
            const pending = combine(
                lift(Ok(1)).mapAsync(() => gate.promise),
                operand
            );
            await tick();
            expect(subscribed).toHaveBeenCalled();
            gate.resolve(1);
            expect(resultState(await pending)).toStrictEqual(okOk);
        });

        it('handles an operand that rejects long before the receiver settles', async () => {
            const failure = new Error('early operand failure');
            const gate = Promise.withResolvers<number>();
            const receiver = lift(Ok(1)).mapAsync(() => gate.promise);
            const outcome = rejectionOf(
                combine(receiver, Promise.reject(failure))
            );
            await tick();
            gate.resolve(1);
            expect(await outcome).toBe(failure);
        });
    }
);
