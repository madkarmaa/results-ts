import { bench, do_not_optimize, group, run } from 'mitata';
import type { AsyncResult } from '../src/async-result';
import { Some } from '../src/option';
import { Ok, Err } from '../src/result';
import { ok, err, inc, asyncInc, gt0 } from './fixtures';

// Keep this map exhaustive as the public wrapper interface grows.
for (const [variant, input] of [
    ['Ok', ok],
    ['Err', err]
] as const) {
    const result = input.mapAsync(async (value) => value);
    const nested = input.mapAsync(async (value) => Ok(value));
    const transposed = input.mapAsync(async (value) => Some(value));
    const operations = {
        toString: () => result.toString(),
        iter: async () => {
            for await (const value of result.iter()) do_not_optimize(value);
        },
        then: () => result.then((value) => value),
        isOk: () => result.isOk(),
        isOkAnd: () => result.isOkAnd(gt0),
        isErr: () => result.isErr(),
        isErrAnd: () => result.isErrAnd(gt0),
        ok: () => result.ok(),
        err: () => result.err(),
        map: () => result.map(inc),
        mapAsync: () => result.mapAsync(asyncInc),
        mapOr: () => result.mapOr(0, inc),
        mapOrElse: () => result.mapOrElse(inc, inc),
        mapOrElseAsync: () => result.mapOrElseAsync(asyncInc, asyncInc),
        mapErr: () => result.mapErr(inc),
        mapErrAsync: () => result.mapErrAsync(asyncInc),
        inspect: () => result.inspect(do_not_optimize),
        inspectAsync: () =>
            result.inspectAsync(async (value) => {
                do_not_optimize(value);
            }),
        inspectErr: () => result.inspectErr(do_not_optimize),
        inspectErrAsync: () =>
            result.inspectErrAsync(async (value) => {
                do_not_optimize(value);
            }),
        expect: () => result.expect('benchmark'),
        unwrap: () => result.unwrap(),
        expectErr: () => result.expectErr('benchmark'),
        unwrapErr: () => result.unwrapErr(),
        and: () => result.and(ok),
        andThen: () => result.andThen((value) => Ok(value + 1)),
        andThenAsync: () => result.andThenAsync(async (value) => Ok(value + 1)),
        or: () => result.or(err),
        orElse: () => result.orElse((error) => Err(error + 1)),
        orElseAsync: () => result.orElseAsync(async (error) => Err(error + 1)),
        unwrapOr: () => result.unwrapOr(0),
        unwrapOrElse: () => result.unwrapOrElse(inc),
        unwrapOrElseAsync: () => result.unwrapOrElseAsync(asyncInc),
        flatten: () => nested.flatten(),
        transpose: () => transposed.transpose(),
        match: () => result.match({ Ok: inc, Err: inc }),
        eq: () => result.eq(ok),
        [Symbol.asyncIterator]: async () => {
            for await (const value of result) do_not_optimize(value);
        }
    } satisfies Record<keyof AsyncResult<number, number>, () => unknown>;

    group(`AsyncResult - ${variant} wrapper methods`, () => {
        for (const [method, operation] of Object.entries(operations)) {
            const panics =
                variant === 'Err'
                    ? method === 'expect' || method === 'unwrap'
                    : method === 'expectErr' || method === 'unwrapErr';
            bench(`AsyncResult.${method} (${variant})`, async () => {
                if (panics) {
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
        bench(`AsyncResult[Symbol.asyncIterator] (${variant})`, async () => {
            do_not_optimize(await operations[Symbol.asyncIterator]());
        }).gc('once');
    });
}

if (import.meta.main) await run();
