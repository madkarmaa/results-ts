import { Err, None, Ok, Some } from '../src/index';
import { describe, expect, it } from 'vitest';
import { errorFrom, rejectionOf, untyped } from './support/helpers';

const messages: ReadonlyArray<readonly [string, unknown]> = [
    ['undefined', undefined],
    ['a number', 1],
    ['a symbol', Symbol('message')],
    ['a null-prototype object', Object.create(null)],
    ['a function', () => 'message']
];

type Expectation = readonly [string, (message: string) => unknown];
const syncCalls: readonly Expectation[] = [
    ['Option.expect on Some', (m) => Some(1).expect(m)],
    ['Option.expect on None', (m) => None().expect(m)],
    ['Result.expect on Ok', (m) => Ok(1).expect(m)],
    ['Result.expect on Err', (m) => Err(1).expect(m)],
    ['Result.expectErr on Ok', (m) => Ok(1).expectErr(m)],
    ['Result.expectErr on Err', (m) => Err(1).expectErr(m)]
];
const some = Some(1).mapAsync(async (n) => n);
const ok = Ok(1).mapAsync(async (n) => n);
const asyncCalls: ReadonlyArray<
    readonly [string, (message: string) => PromiseLike<unknown>]
> = [
    ['AsyncOption.expect on Some', (m) => some.expect(m)],
    ['AsyncOption.expect on None', (m) => some.filter(() => false).expect(m)],
    ['AsyncResult.expect on Ok', (m) => ok.expect(m)],
    ['AsyncResult.expect on Err', (m) => ok.and(Err(1)).expect(m)],
    ['AsyncResult.expectErr on Ok', (m) => ok.expectErr(m)],
    ['AsyncResult.expectErr on Err', (m) => ok.and(Err(1)).expectErr(m)]
];

// `msg` is documented as a string, and "Invalid arguments throw errors, including
// when untyped JavaScript or a type assertion bypasses TypeScript's checks."
describe.each(messages)('expect with %s as the message', (_name, value) => {
    const message = untyped<string>(value);

    it.each(syncCalls)('%s throws InvalidArgumentError', (_call, call) => {
        expect(errorFrom(() => call(message)).name).toBe(
            'InvalidArgumentError'
        );
    });

    it.each(asyncCalls)(
        '%s rejects with InvalidArgumentError',
        async (_call, call) => {
            const pending = call(message);
            expect(await rejectionOf(pending)).toHaveProperty(
                'name',
                'InvalidArgumentError'
            );
        }
    );
});

describe('panic messages', () => {
    it('are the same for sync and async methods', async () => {
        const good = Ok(1).mapAsync(async (n) => n);
        const bad = Err('bad').mapErrAsync(async (e) => e);
        const none = None<number>().mapAsync(async (n) => n);
        const pairs = [
            [() => Err('bad').unwrap(), bad.unwrap()],
            [() => Err('bad').expect('ctx'), bad.expect('ctx')],
            [() => Ok(1).unwrapErr(), good.unwrapErr()],
            [() => Ok(1).expectErr('ctx'), good.expectErr('ctx')],
            [() => None().unwrap(), none.unwrap()]
        ] as const;
        const causes = await Promise.all(
            pairs.map(([, pending]) => rejectionOf(pending))
        );
        expect(causes.map(String)).toStrictEqual(
            pairs.map(([action]) => String(errorFrom(action)))
        );
    });
});
