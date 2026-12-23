import { None, Some, type AsyncOption } from '../src/index';
import { describe, expect, it, vi } from 'vitest';

const present = (value = 2): AsyncOption<number> =>
    Some(value).mapAsync(async (n) => n);
const absent = (): AsyncOption<number> =>
    None<number>().mapAsync(async (n) => n);

type Run = (
    option: AsyncOption<number>,
    callback: (...args: readonly unknown[]) => never
) => PromiseLike<unknown>;
const onSome: ReadonlyArray<readonly [string, Run]> = [
    ['map', (o, f) => o.map(f)],
    ['mapAsync', (o, f) => o.mapAsync(f)],
    ['filter', (o, f) => o.filter(f)],
    ['filterAsync', (o, f) => o.filterAsync(f)],
    ['andThen', (o, f) => o.andThen(f)],
    ['andThenAsync', (o, f) => o.andThenAsync(f)],
    ['inspect', (o, f) => o.inspect(f)],
    ['inspectAsync', (o, f) => o.inspectAsync(f)],
    ['isSomeAnd', (o, f) => o.isSomeAnd(f)],
    ['isNoneOr', (o, f) => o.isNoneOr(f)],
    ['mapOr', (o, f) => o.mapOr(0, f)],
    ['mapOrElse', (o, f) => o.mapOrElse(() => 0, f)],
    ['mapOrElseAsync', (o, f) => o.mapOrElseAsync(async () => 0, f)],
    ['match', (o, f) => o.match({ Some: f, None: () => 0 })]
];
const onNone: ReadonlyArray<readonly [string, Run]> = [
    ['orElse', (o, f) => o.orElse(f)],
    ['orElseAsync', (o, f) => o.orElseAsync(f)],
    ['okOrElse', (o, f) => o.okOrElse(f)],
    ['okOrElseAsync', (o, f) => o.okOrElseAsync(f)],
    ['unwrapOrElse', (o, f) => o.unwrapOrElse(f)],
    ['unwrapOrElseAsync', (o, f) => o.unwrapOrElseAsync(f)],
    ['mapOrElse', (o, f) => o.mapOrElse(f, () => 0)],
    ['mapOrElseAsync', (o, f) => o.mapOrElseAsync(f, async () => 0)],
    ['match', (o, f) => o.match({ Some: () => 0, None: f })]
];

describe.each([
    ['Some', present, absent, onSome, [2]],
    ['None', absent, present, onNone, []]
] as const)(
    'AsyncOption callbacks for %s',
    (_variant, matching, other, table, args) => {
        it.each(table)(
            '%s calls it once with the documented arguments and propagates its throw',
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
                expect(callback.mock.calls).toStrictEqual([args]);
                callback.mockClear();
                await run(other(), callback);
                expect(callback).not.toHaveBeenCalled();
            }
        );
    }
);
