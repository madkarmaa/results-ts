import {
    Err,
    Ok,
    Some,
    type AsyncResult,
    type Option,
    type Result
} from '../src/index';
import { describe, expect, it, vi } from 'vitest';
import { rejectionOf, untyped } from './support/helpers';

type A = AsyncResult<number, string>;
const lift = (result: Result<number, string>): A =>
    result.mapAsync(async (n) => n);
const good = (): A => lift(Ok(10));
const bad = (): A => lift(Err('emergency failure'));

const messageOf = (failure: unknown): string => {
    if (!(failure instanceof Error)) throw new Error('expected an Error');
    expect(failure.name).toBe('PanicError');
    return failure.message;
};

describe('AsyncResult panics', () => {
    it('resolve to the payload on the matching variant', async () => {
        expect(good().unwrap()).toBeInstanceOf(Promise);
        expect(await good().unwrap()).toBe(10);
        expect(await good().expect('present')).toBe(10);
        expect(await bad().unwrapErr()).toBe('emergency failure');
        expect(await bad().expectErr('failed')).toBe('emergency failure');
    });

    it('unwrap rejects with the message shown in the async guide', async () => {
        const pending = bad().unwrap();
        expect(messageOf(await rejectionOf(pending))).toContain(
            'called `Result.unwrap()` on an `Err` value'
        );
    });

    it('unwrap rejects with a message provided by the error value', async () => {
        expect(messageOf(await rejectionOf(bad().unwrap()))).toContain(
            'emergency failure'
        );
    });

    it('expect rejects with the passed message and the content of the Err', async () => {
        const message = messageOf(
            await rejectionOf(bad().expect('Testing expect'))
        );
        expect(message).toContain('Testing expect');
        expect(message).toContain('emergency failure');
    });

    it('unwrapErr rejects with a message provided by the Ok value', async () => {
        expect(messageOf(await rejectionOf(good().unwrapErr()))).toContain(
            '10'
        );
    });

    it('expectErr rejects with the passed message and the content of the Ok', async () => {
        const message = messageOf(
            await rejectionOf(good().expectErr('Testing expect_err'))
        );
        expect(message).toContain('Testing expect_err');
        expect(message).toContain('10');
    });
});

const invalid = untyped<never>('not a function');
const id = (n: number): number => n;
const misuse: ReadonlyArray<
    readonly [string, (result: A) => PromiseLike<unknown>]
> = [
    ['map', (r) => r.map(invalid)],
    ['mapAsync', (r) => r.mapAsync(invalid)],
    ['mapErr', (r) => r.mapErr(invalid)],
    ['mapErrAsync', (r) => r.mapErrAsync(invalid)],
    ['inspect', (r) => r.inspect(invalid)],
    ['inspectAsync', (r) => r.inspectAsync(invalid)],
    ['inspectErr', (r) => r.inspectErr(invalid)],
    ['inspectErrAsync', (r) => r.inspectErrAsync(invalid)],
    ['andThen', (r) => r.andThen(invalid)],
    ['andThenAsync', (r) => r.andThenAsync(invalid)],
    ['orElse', (r) => r.orElse(invalid)],
    ['orElseAsync', (r) => r.orElseAsync(invalid)],
    ['isOkAnd', (r) => r.isOkAnd(invalid)],
    ['isErrAnd', (r) => r.isErrAnd(invalid)],
    ['unwrapOrElse', (r) => r.unwrapOrElse(invalid)],
    ['unwrapOrElseAsync', (r) => r.unwrapOrElseAsync(invalid)],
    ['mapOr', (r) => r.mapOr(0, invalid)],
    ['mapOrElse', (r) => r.mapOrElse(invalid, id)],
    ['mapOrElseAsync', (r) => r.mapOrElseAsync(async () => 0, invalid)],
    ['match', (r) => r.match({ Ok: id, Err: invalid })],
    ['and', (r) => r.and(invalid)],
    ['or', (r) => r.or(untyped<never>(Some(1)))]
];

// "Methods that throw on `Result` reject on `AsyncResult`."
describe.each([
    ['Ok', good],
    ['Err', bad]
])('invalid arguments on an AsyncResult of %s', (_variant, make) => {
    it.each(misuse)(
        '%s rejects with InvalidArgumentError instead of throwing',
        async (_name, call) => {
            const pending = call(make());
            expect(await rejectionOf(pending)).toHaveProperty(
                'name',
                'InvalidArgumentError'
            );
        }
    );
});

describe('a rejected AsyncResult', () => {
    const failure = new Error('source failed');
    const source = (): A => good().mapAsync(() => Promise.reject(failure));
    const callback = vi.fn((): never => {
        throw new Error('must not run');
    });
    const calls: ReadonlyArray<
        readonly [string, (result: A) => PromiseLike<unknown>]
    > = [
        ['map', (r) => r.map(callback)],
        ['mapErr', (r) => r.mapErr(callback)],
        ['orElseAsync', (r) => r.orElseAsync(callback)],
        ['inspectErr', (r) => r.inspectErr(callback)],
        ['unwrapOr', (r) => r.unwrapOr(0)],
        ['unwrapOrElse', (r) => r.unwrapOrElse(callback)],
        ['mapOrElse', (r) => r.mapOrElse(callback, callback)],
        ['match', (r) => r.match({ Ok: callback, Err: callback })],
        ['ok', (r) => r.ok()],
        ['isErr', (r) => r.isErr()],
        ['unwrapErr', (r) => r.unwrapErr()],
        ['toString', (r) => r.toString()],
        [
            'transpose',
            (r) => untyped<AsyncResult<Option<number>, string>>(r).transpose()
        ]
    ];

    it.each(calls)(
        '%s propagates the reason without converting it to Err',
        async (_name, call) => {
            expect(await rejectionOf(call(source()))).toBe(failure);
            expect(callback).not.toHaveBeenCalled();
        }
    );
});
