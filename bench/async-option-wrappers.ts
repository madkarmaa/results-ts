import { bench, do_not_optimize, group, run } from 'mitata';
import type { AsyncOption } from '../src/async-option';
import { Some } from '../src/option';
import { Ok } from '../src/result';
import { some, none, inc, asyncInc, gt0 } from './fixtures';

// Keep this map exhaustive as the public wrapper interface grows.
for (const [variant, input] of [
    ['Some', some],
    ['None', none]
] as const) {
    const option = input.mapAsync(async (value) => value);
    const nested = input.mapAsync(async (value) => Some(value));
    const transposed = input.mapAsync(async (value) => Ok(value));
    const pair = input.mapAsync(async (value): Promise<[number, number]> => [
        value,
        2
    ]);
    const operations = {
        toString: () => option.toString(),
        iter: async () => {
            for await (const value of option.iter()) do_not_optimize(value);
        },
        then: () => option.then((value) => value),
        isSome: () => option.isSome(),
        isSomeAnd: () => option.isSomeAnd(gt0),
        isNone: () => option.isNone(),
        isNoneOr: () => option.isNoneOr(gt0),
        expect: () => option.expect('benchmark'),
        unwrap: () => option.unwrap(),
        unwrapOr: () => option.unwrapOr(0),
        unwrapOrElse: () => option.unwrapOrElse(() => 0),
        unwrapOrElseAsync: () => option.unwrapOrElseAsync(async () => 0),
        map: () => option.map(inc),
        mapAsync: () => option.mapAsync(asyncInc),
        inspect: () => option.inspect(do_not_optimize),
        inspectAsync: () =>
            option.inspectAsync(async (value) => {
                do_not_optimize(value);
            }),
        mapOr: () => option.mapOr(0, inc),
        mapOrElse: () => option.mapOrElse(() => 0, inc),
        mapOrElseAsync: () => option.mapOrElseAsync(async () => 0, asyncInc),
        okOr: () => option.okOr(0),
        okOrElse: () => option.okOrElse(() => 0),
        okOrElseAsync: () => option.okOrElseAsync(async () => 0),
        and: () => option.and(some),
        andThen: () => option.andThen((value) => Some(value + 1)),
        andThenAsync: () =>
            option.andThenAsync(async (value) => Some(value + 1)),
        filter: () => option.filter(gt0),
        filterAsync: () => option.filterAsync(async (value) => gt0(value)),
        or: () => option.or(some),
        orElse: () => option.orElse(() => some),
        orElseAsync: () => option.orElseAsync(async () => some),
        xor: () => option.xor(some),
        flatten: () => nested.flatten(),
        transpose: () => transposed.transpose(),
        zip: () => option.zip(some),
        unzip: () => Promise.all(pair.unzip()),
        match: () => option.match({ Some: inc, None: () => 0 }),
        eq: () => option.eq(some),
        [Symbol.asyncIterator]: async () => {
            for await (const value of option) do_not_optimize(value);
        }
    } satisfies Record<keyof AsyncOption<number>, () => unknown>;

    group(`AsyncOption - ${variant} wrapper methods`, () => {
        for (const [method, operation] of Object.entries(operations)) {
            bench(`AsyncOption.${method} (${variant})`, async () => {
                if (
                    variant === 'None' &&
                    (method === 'expect' || method === 'unwrap')
                ) {
                    try {
                        await operation();
                    } catch (error) {
                        do_not_optimize(error);
                    }
                } else {
                    do_not_optimize(await operation());
                }
            }).gc('once');
        }

        // Object.entries skips symbol keys.
        bench(`AsyncOption[Symbol.asyncIterator] (${variant})`, async () => {
            do_not_optimize(await operations[Symbol.asyncIterator]());
        }).gc('once');
    });
}

if (import.meta.main) await run();
