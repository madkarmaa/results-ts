import { Err, Ok, type AsyncResult, type Result } from '../src/index';
import { describe, expect, it } from 'vitest';
import {
    err,
    none,
    ok,
    optionState,
    resultState,
    some,
    thenable
} from './support/helpers';

type R = Result<number, string>;
const lift = (result: R): AsyncResult<number, string> =>
    result.mapAsync(async (n) => n);
const good = (): AsyncResult<number, string> => lift(Ok(2));
const bad = (): AsyncResult<number, string> => lift(Err('bad'));

describe('AsyncResult transformations', () => {
    it('map, mapAsync, mapErr and mapErrAsync', async () => {
        expect(resultState(await good().map((n) => n + 1))).toStrictEqual(
            ok(3)
        );
        expect(
            resultState(await good().mapAsync((n) => thenable(n + 1)))
        ).toStrictEqual(ok(3));
        expect(resultState(await bad().map((n) => n + 1))).toStrictEqual(
            err('bad')
        );
        expect(resultState(await bad().mapErr((e) => e.length))).toStrictEqual(
            err(3)
        );
        expect(
            resultState(await bad().mapErrAsync((e) => thenable(e.length)))
        ).toStrictEqual(err(3));
        expect(resultState(await good().mapErr((e) => e.length))).toStrictEqual(
            ok(2)
        );
    });

    it('andThen, andThenAsync, orElse and orElseAsync', async () => {
        const next = (n: number): R => (n > 1 ? Ok(n * 10) : Err('small'));
        const recover = (e: string): R => Ok(e.length);
        expect(resultState(await good().andThen(next))).toStrictEqual(ok(20));
        expect(
            resultState(await good().andThenAsync((n) => thenable(next(n))))
        ).toStrictEqual(ok(20));
        expect(resultState(await lift(Ok(1)).andThen(next))).toStrictEqual(
            err('small')
        );
        expect(resultState(await bad().andThen(next))).toStrictEqual(
            err('bad')
        );
        expect(resultState(await bad().orElse(recover))).toStrictEqual(ok(3));
        expect(
            resultState(await bad().orElseAsync((e) => thenable(recover(e))))
        ).toStrictEqual(ok(3));
        expect(resultState(await good().orElse(recover))).toStrictEqual(ok(2));
    });

    it('ok and err convert to async options', async () => {
        expect(optionState(await good().ok())).toStrictEqual(some(2));
        expect(optionState(await good().err())).toStrictEqual(none);
        expect(optionState(await bad().ok())).toStrictEqual(none);
        expect(
            optionState(
                await bad()
                    .err()
                    .map((e) => e.length)
            )
        ).toStrictEqual(some(3));
    });
});

describe('AsyncResult queries and extraction', () => {
    it('isOk, isErr, isOkAnd and isErrAnd resolve to booleans', async () => {
        expect(
            await Promise.all([good().isOk(), good().isErr()])
        ).toStrictEqual([true, false]);
        expect(await Promise.all([bad().isOk(), bad().isErr()])).toStrictEqual([
            false,
            true
        ]);
        expect(await good().isOkAnd((n) => n > 1)).toBe(true);
        expect(await good().isOkAnd((n) => n > 5)).toBe(false);
        expect(await bad().isOkAnd(() => true)).toBe(false);
        expect(await bad().isErrAnd((e) => e.length > 1)).toBe(true);
        expect(await bad().isErrAnd((e) => e.length > 5)).toBe(false);
        expect(await good().isErrAnd(() => true)).toBe(false);
    });

    it('fallback methods return promises of the value or the fallback', async () => {
        expect(good().unwrapOr(9)).toBeInstanceOf(Promise);
        expect(await good().unwrapOr(9)).toBe(2);
        expect(await bad().unwrapOr(null)).toBe(null);
        expect(await bad().unwrapOrElse((e) => e.length)).toBe(3);
        expect(await bad().unwrapOrElseAsync((e) => thenable(e.length))).toBe(
            3
        );
        expect(await good().unwrapOrElseAsync(async () => 9)).toBe(2);
    });

    it('mapOr, mapOrElse, mapOrElseAsync and match pick one side', async () => {
        const show = (n: number): string => `ok ${n}`;
        const fallback = (e: string): string => `err ${e}`;
        for (const [make, mapOr, other] of [
            [good, 'ok 2', 'ok 2'],
            [bad, 'default', 'err bad']
        ] as const) {
            expect(await make().mapOr('default', show)).toBe(mapOr);
            expect(await make().mapOrElse(fallback, show)).toBe(other);
            expect(
                await make().mapOrElseAsync(
                    (e) => thenable(fallback(e)),
                    async (n) => show(n)
                )
            ).toBe(other);
            expect(await make().match({ Ok: show, Err: fallback })).toBe(other);
        }
    });

    it('toString resolves to the string of the contained result', async () => {
        expect(await good().toString()).toBe(Ok(2).toString());
        expect(await bad().toString()).toBe(Err('bad').toString());
    });
});
