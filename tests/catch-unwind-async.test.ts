import { catchUnwindAsync, Ok, type AsyncResult } from '../src/index';
import { describe, expect, expectTypeOf, it, vi } from 'vitest';
import {
    err,
    ok,
    rejectionOf,
    resultState,
    thenable,
    untyped
} from './support/helpers';
import { plainPayloads } from './support/payloads';

const divide = async (a: number, b: number): Promise<number> => {
    if (b === 0) throw new RangeError('division by zero');
    return a / b;
};
const throwNow = (_a: number, _b: string): Promise<number> => {
    throw new Error('sync boom');
};

describe('catchUnwindAsync', () => {
    it('does not call the function until the wrapper is called', async () => {
        const fn = vi.fn(divide);
        const wrapped = catchUnwindAsync(fn);
        expect(fn).not.toHaveBeenCalled();
        expect(resultState(await wrapped(6, 3))).toStrictEqual(ok(2));
        expect(fn).toHaveBeenCalledExactlyOnceWith(6, 3);
    });

    it('accepts plain values and thenables', async () => {
        expect(resultState(await catchUnwindAsync(() => 1)())).toStrictEqual(
            ok(1)
        );
        expect(
            resultState(await catchUnwindAsync(() => thenable(1))())
        ).toStrictEqual(ok(1));
    });

    it('turns a synchronous throw into Err without throwing', async () => {
        const pending = catchUnwindAsync(throwNow)(1, 'x');
        expect((await pending).unwrapErr()).toHaveProperty(
            'message',
            'sync boom'
        );
    });

    it.each(plainPayloads)(
        'stores a resolved, rejected or thrown %s unchanged',
        async (_name, payload) => {
            const resolved = await catchUnwindAsync(async () => payload)();
            const rejected = await catchUnwindAsync(() =>
                Promise.reject(payload)
            )();
            const thrown = await catchUnwindAsync(() => {
                throw payload;
            })();
            expect(resolved.unwrap()).toBe(payload);
            expect(rejected.isErr()).toBe(true);
            expect(rejected.unwrapErr()).toBe(payload);
            expect(thrown.unwrapErr()).toBe(payload);
        }
    );

    it('does not flatten a resolved Result', async () => {
        const inner = Ok(1);
        expect((await catchUnwindAsync(async () => inner)()).unwrap()).toBe(
            inner
        );
    });

    it('calls onThrow once with the cause and the original arguments', async () => {
        const cause = new Error('boom');
        const onThrow = vi.fn(
            (_cause: unknown, a: number, b: string) => `${a}${b}`
        );
        const reject = (_a: number, _b: string): Promise<number> =>
            Promise.reject(cause);
        expect(
            resultState(await catchUnwindAsync(reject, onThrow)(1, 'x'))
        ).toStrictEqual(err('1x'));
        expect(onThrow).toHaveBeenCalledExactlyOnceWith(cause, 1, 'x');
        expect(
            resultState(await catchUnwindAsync(throwNow, onThrow)(2, 'y'))
        ).toStrictEqual(err('2y'));
    });

    it('does not call onThrow on success', async () => {
        const onThrow = vi.fn(() => 'failed');
        await catchUnwindAsync(divide, onThrow)(4, 2);
        expect(onThrow).not.toHaveBeenCalled();
    });

    it('rejects the wrapper when onThrow throws', async () => {
        const failure = new Error('handler failed');
        const onThrow = (): never => {
            throw failure;
        };
        const afterRejection = catchUnwindAsync(divide, onThrow)(1, 0);
        const afterThrow = catchUnwindAsync(throwNow, onThrow)(1, 'x');
        const failures = await Promise.all([
            rejectionOf(afterRejection),
            rejectionOf(afterThrow)
        ]);
        expect(failures[0]).toBe(failure);
        expect(failures[1]).toBe(failure);
    });

    it('stores a promise returned by onThrow as the error payload', async () => {
        const payload = Promise.resolve('late');
        const wrapped = catchUnwindAsync(divide, () => payload);
        expectTypeOf(wrapped(1, 0)).toEqualTypeOf<
            AsyncResult<number, Promise<string>>
        >();
        expect((await wrapped(1, 0)).unwrapErr()).toBe(payload);
    });

    it('returns a chainable AsyncResult', async () => {
        const wrapped = catchUnwindAsync(divide, () => 'failed');
        expect(
            await wrapped(4, 2)
                .map((n) => n + 1)
                .unwrapOr(0)
        ).toBe(3);
        expect(
            await wrapped(1, 0)
                .map((n) => n + 1)
                .unwrapOr(0)
        ).toBe(0);
    });

    // The docs do not say when validation happens, only that it fails.
    it('fails for invalid callbacks', async () => {
        const bad = untyped<never>('not a function');
        expect(
            await rejectionOf((async () => catchUnwindAsync(bad)())())
        ).toBeInstanceOf(Error);
        expect(
            await rejectionOf(
                (async () => catchUnwindAsync(divide, bad)(1, 0))()
            )
        ).toBeInstanceOf(Error);
    });

    it('types the error as unknown without a handler', () => {
        expectTypeOf(catchUnwindAsync(divide)).toEqualTypeOf<
            (a: number, b: number) => AsyncResult<number, unknown>
        >();
    });
});
