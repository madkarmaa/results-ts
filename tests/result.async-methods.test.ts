import { Err, Ok, type Result } from '../src/index';
import { describe, expect, it, vi } from 'vitest';
import { err, ok, rejectionOf, resultState, thenable } from './support/helpers';

type R = Result<number, string>;
const failure = new Error('callback failed');
const okOf = (value: number): R => Ok(value);
const errOf = (error: string): R => Err(error);

describe('Result.mapAsync and Result.mapErrAsync', () => {
    it('mapAsync awaits the function on Ok only', async () => {
        const map = vi.fn((value: number) => thenable(value + 1));
        expect(resultState(await okOf(1).mapAsync(map))).toStrictEqual(ok(2));
        expect(map).toHaveBeenCalledExactlyOnceWith(1);
        map.mockClear();
        expect(resultState(await errOf('bad').mapAsync(map))).toStrictEqual(
            err('bad')
        );
        expect(map).not.toHaveBeenCalled();
    });

    it('mapErrAsync awaits the function on Err only', async () => {
        const map = vi.fn((error: string) => thenable(error.length));
        expect(resultState(await errOf('bad').mapErrAsync(map))).toStrictEqual(
            err(3)
        );
        expect(map).toHaveBeenCalledExactlyOnceWith('bad');
        map.mockClear();
        expect(resultState(await okOf(1).mapErrAsync(map))).toStrictEqual(
            ok(1)
        );
        expect(map).not.toHaveBeenCalled();
    });

    it('do not run the function again when awaited or chained twice', async () => {
        const map = vi.fn(async (value: number) => value + 1);
        const pending = okOf(1).mapAsync(map);
        await pending;
        await pending;
        await pending.map((n) => n);
        expect(map).toHaveBeenCalledTimes(1);
    });
});

describe('Result.andThenAsync and Result.orElseAsync', () => {
    it('andThenAsync resolves to the returned result on Ok only', async () => {
        const next = vi.fn((value: number): PromiseLike<R> =>
            thenable(okOf(value * 2))
        );
        expect(resultState(await okOf(2).andThenAsync(next))).toStrictEqual(
            ok(4)
        );
        expect(next).toHaveBeenCalledExactlyOnceWith(2);
        next.mockClear();
        expect(
            resultState(await errOf('bad').andThenAsync(next))
        ).toStrictEqual(err('bad'));
        expect(next).not.toHaveBeenCalled();
        expect(
            resultState(await okOf(2).andThenAsync(async () => Err('late')))
        ).toStrictEqual(err('late'));
    });

    it('orElseAsync resolves to the returned result on Err only', async () => {
        const recover = vi.fn((error: string): PromiseLike<R> =>
            thenable(okOf(error.length))
        );
        expect(
            resultState(await errOf('bad').orElseAsync(recover))
        ).toStrictEqual(ok(3));
        expect(recover).toHaveBeenCalledExactlyOnceWith('bad');
        recover.mockClear();
        expect(resultState(await okOf(2).orElseAsync(recover))).toStrictEqual(
            ok(2)
        );
        expect(recover).not.toHaveBeenCalled();
    });
});

describe('Result.inspectAsync and Result.inspectErrAsync', () => {
    it('await the function, then resolve to the original result', async () => {
        const events: string[] = [];
        const record = async (payload: number | string): Promise<void> => {
            await Promise.resolve();
            events.push(`saw ${payload}`);
        };
        const good = okOf(1);
        const bad = errOf('bad');
        expect(await good.inspectAsync(record)).toBe(good);
        events.push('resolved');
        expect(await bad.inspectErrAsync(record)).toBe(bad);
        expect(events).toStrictEqual(['saw 1', 'resolved', 'saw bad']);
    });

    it('skip the function on the other variant', async () => {
        const inspect = vi.fn(async (_payload: number | string) => undefined);
        await errOf('bad').inspectAsync(inspect);
        await okOf(1).inspectErrAsync(inspect);
        expect(inspect).not.toHaveBeenCalled();
    });
});

describe('callback failures', () => {
    const reject = (): Promise<never> => Promise.reject(failure);
    const throwNow = (): never => {
        throw failure;
    };
    type Callback = () => Promise<never>;
    const calls: ReadonlyArray<
        readonly [string, (callback: Callback) => PromiseLike<unknown>]
    > = [
        ['mapAsync', (callback) => okOf(1).mapAsync(callback)],
        ['mapErrAsync', (callback) => errOf('bad').mapErrAsync(callback)],
        ['andThenAsync', (callback) => okOf(1).andThenAsync(callback)],
        ['orElseAsync', (callback) => errOf('bad').orElseAsync(callback)],
        ['inspectAsync', (callback) => okOf(1).inspectAsync(callback)],
        [
            'inspectErrAsync',
            (callback) => errOf('bad').inspectErrAsync(callback)
        ]
    ];

    it.each(calls)(
        '%s propagates a rejection instead of producing Err',
        async (_name, call) => {
            expect(await rejectionOf(call(reject))).toBe(failure);
        }
    );

    // Throwing at the call and rejecting are both "propagation", so both are accepted.
    it.each(calls)('%s propagates a synchronous throw', async (_name, call) => {
        expect(await rejectionOf((async () => call(throwNow))())).toBe(failure);
    });
});
