import { Err, Ok, type AsyncResult, type Result } from '../src/index';
import { describe, expect, it, vi } from 'vitest';

type R = Result<number, string>;
const lift = (result: R): AsyncResult<number, string> =>
    result.mapAsync(async (n) => n);
const good = (): AsyncResult<number, string> => lift(Ok(2));
const bad = (): AsyncResult<number, string> => lift(Err('bad'));

type Run = (
    result: AsyncResult<number, string>,
    callback: (...args: readonly unknown[]) => never
) => PromiseLike<unknown>;
const onOk: ReadonlyArray<readonly [string, Run]> = [
    ['map', (r, f) => r.map(f)],
    ['mapAsync', (r, f) => r.mapAsync(f)],
    ['andThen', (r, f) => r.andThen(f)],
    ['andThenAsync', (r, f) => r.andThenAsync(f)],
    ['inspect', (r, f) => r.inspect(f)],
    ['inspectAsync', (r, f) => r.inspectAsync(f)],
    ['isOkAnd', (r, f) => r.isOkAnd(f)],
    ['mapOr', (r, f) => r.mapOr(0, f)],
    ['mapOrElse', (r, f) => r.mapOrElse(() => 0, f)],
    ['mapOrElseAsync', (r, f) => r.mapOrElseAsync(async () => 0, f)],
    ['match', (r, f) => r.match({ Ok: f, Err: () => 0 })]
];
const onErr: ReadonlyArray<readonly [string, Run]> = [
    ['mapErr', (r, f) => r.mapErr(f)],
    ['mapErrAsync', (r, f) => r.mapErrAsync(f)],
    ['orElse', (r, f) => r.orElse(f)],
    ['orElseAsync', (r, f) => r.orElseAsync(f)],
    ['inspectErr', (r, f) => r.inspectErr(f)],
    ['inspectErrAsync', (r, f) => r.inspectErrAsync(f)],
    ['isErrAnd', (r, f) => r.isErrAnd(f)],
    ['unwrapOrElse', (r, f) => r.unwrapOrElse(f)],
    ['unwrapOrElseAsync', (r, f) => r.unwrapOrElseAsync(f)],
    ['mapOrElse', (r, f) => r.mapOrElse(f, () => 0)],
    ['mapOrElseAsync', (r, f) => r.mapOrElseAsync(f, async () => 0)],
    ['match', (r, f) => r.match({ Ok: () => 0, Err: f })]
];

describe.each([
    ['Ok', good, bad, onOk, 2],
    ['Err', bad, good, onErr, 'bad']
] as const)(
    'AsyncResult callbacks for %s',
    (_variant, matching, other, table, payload) => {
        it.each(table)(
            '%s calls it once with the payload and propagates its throw',
            async (_name, run) => {
                const failure = new Error('callback failed');
                const callback = vi.fn(
                    (..._args: readonly unknown[]): never => {
                        throw failure;
                    }
                );
                await expect(
                    (async () => await run(matching(), callback))()
                ).rejects.toBe(failure);
                expect(callback.mock.calls).toStrictEqual([[payload]]);
                callback.mockClear();
                await run(other(), callback);
                expect(callback).not.toHaveBeenCalled();
            }
        );
    }
);
