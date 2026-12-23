import {
    Err,
    None,
    Ok,
    Some,
    type AsyncResult,
    type Option,
    type Result
} from '../src/index';
import { describe, expect, it } from 'vitest';
import {
    err,
    ok,
    rejectionOf,
    resultState,
    tick,
    untyped
} from './support/helpers';
import { plainPayloads } from './support/payloads';

const lift = <T, E>(result: Result<T, E>): AsyncResult<T, E> =>
    result.inspectAsync(async () => undefined);

describe('AsyncResult.flatten', () => {
    type Nested = Result<Result<string, number>, number>;

    it.each<readonly [string, Nested, unknown]>([
        ['Ok(Ok)', Ok(Ok('hello')), ok('hello')],
        ['Ok(Err)', Ok(Err(6)), err(6)],
        ['Err', Err(6), err(6)]
    ])('ports the Rust example for %s', async (_name, nested, expected) => {
        expect(resultState(await lift(nested).flatten())).toStrictEqual(
            expected
        );
    });

    it.each([
        ['a number', 1],
        ['undefined', undefined],
        ['null', null],
        ['an Option', Some(1)]
    ])(
        'rejects with FlattenError for Ok holding %s',
        async (_name, payload) => {
            const pending = untyped<
                AsyncResult<Result<string, number>, number>
            >(lift(Ok(payload))).flatten();
            expect(await rejectionOf(pending)).toHaveProperty(
                'name',
                'FlattenError'
            );
        }
    );
});

describe('AsyncResult.transpose', () => {
    type Fallible = Result<Option<number>, string>;

    it('maps every documented case', async () => {
        const present: Fallible = Ok(Some(5));
        const absent: Fallible = Ok(None());
        const failed: Fallible = Err('bad');
        expect(
            resultState((await lift(present).transpose()).unwrap())
        ).toStrictEqual(ok(5));
        expect((await lift(absent).transpose()).isNone()).toBe(true);
        expect(
            resultState((await lift(failed).transpose()).unwrap())
        ).toStrictEqual(err('bad'));
    });

    it.each([
        ['a number', 1],
        ['undefined', undefined],
        ['null', null],
        ['a Result', Ok(1)]
    ])(
        'rejects with TransposeError for Ok holding %s',
        async (_name, payload) => {
            const pending = untyped<AsyncResult<Option<number>, string>>(
                lift(Ok(payload))
            ).transpose();
            expect(await rejectionOf(pending)).toHaveProperty(
                'name',
                'TransposeError'
            );
        }
    );
});

describe('AsyncResult inspection', () => {
    it('resolves to the original result after the callbacks finish', async () => {
        const good: Result<number, string> = Ok(1);
        const bad: Result<number, string> = Err('bad');
        const seen: Array<number | string> = [];
        const record = async (payload: number | string): Promise<void> => {
            await tick();
            seen.push(payload);
        };
        expect(
            await lift(good)
                .inspect((n) => void seen.push(n))
                .inspectAsync(record)
        ).toBe(good);
        expect(
            await lift(bad)
                .inspectErr((e) => void seen.push(e))
                .inspectErrAsync(record)
        ).toBe(bad);
        expect(seen).toStrictEqual([1, 1, 'bad', 'bad']);
    });
});

describe('AsyncResult payloads', () => {
    it.each(plainPayloads)(
        'passes %s through unchanged as value and error',
        async (_name, payload) => {
            const good = Ok(1).mapAsync(async () => payload);
            const bad = Err(1).mapErrAsync(async () => payload);
            expect((await good.map((value) => value)).unwrap()).toBe(payload);
            expect(await good.unwrapOr('fallback')).toBe(payload);
            expect((await bad.mapErr((error) => error)).unwrapErr()).toBe(
                payload
            );
            expect(await bad.unwrapErr()).toBe(payload);
            expect((await good.ok()).unwrap()).toBe(payload);
            expect((await bad.err()).unwrap()).toBe(payload);
        }
    );

    it('map and mapErr keep a promise as the payload', async () => {
        const inner = Promise.resolve(5);
        expect((await lift(Ok(1)).map(() => inner)).unwrap()).toBe(inner);
        expect((await lift(Err(1)).mapErr(() => inner)).unwrapErr()).toBe(
            inner
        );
    });
});
