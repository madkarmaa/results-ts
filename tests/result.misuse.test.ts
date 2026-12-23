import { Err, Ok, Some, type Result } from '../src/index';
import { describe, expect, it } from 'vitest';
import { errorFrom, rejectionOf, untyped } from './support/helpers';

type R = Result<number, string>;
const bad = untyped<never>('not a function');
const id = (n: number): number => n;

const syncCalls: ReadonlyArray<readonly [string, (result: R) => unknown]> = [
    ['map', (result) => result.map(bad)],
    ['mapErr', (result) => result.mapErr(bad)],
    ['inspect', (result) => result.inspect(bad)],
    ['inspectErr', (result) => result.inspectErr(bad)],
    ['andThen', (result) => result.andThen(bad)],
    ['orElse', (result) => result.orElse(bad)],
    ['isOkAnd', (result) => result.isOkAnd(bad)],
    ['isErrAnd', (result) => result.isErrAnd(bad)],
    ['mapOr', (result) => result.mapOr(0, bad)],
    ['mapOrElse fallback', (result) => result.mapOrElse(bad, id)],
    ['mapOrElse mapper', (result) => result.mapOrElse(() => 0, bad)],
    ['unwrapOrElse', (result) => result.unwrapOrElse(bad)],
    ['match Ok', (result) => result.match({ Ok: bad, Err: () => 0 })],
    ['match Err', (result) => result.match({ Ok: id, Err: bad })],
    [
        'match without handlers',
        (result) => result.match(untyped<never>(undefined))
    ],
    ['and', (result) => result.and(bad)],
    ['or', (result) => result.or(bad)],
    ['and with an Option', (result) => result.and(untyped<never>(Some(1)))],
    ['or with undefined', (result) => result.or(untyped<never>(undefined))],
    [
        'and with a look-alike',
        (result) => result.and(untyped<never>({ _isOk: true }))
    ],
    [
        'or with a look-alike',
        (result) => result.or(untyped<never>({ _isOk: true }))
    ]
];

const asyncCalls: ReadonlyArray<
    readonly [string, (result: R) => PromiseLike<unknown>]
> = [
    ['mapAsync', (result) => result.mapAsync(bad)],
    ['mapErrAsync', (result) => result.mapErrAsync(bad)],
    ['inspectAsync', (result) => result.inspectAsync(bad)],
    ['inspectErrAsync', (result) => result.inspectErrAsync(bad)],
    ['andThenAsync', (result) => result.andThenAsync(bad)],
    ['orElseAsync', (result) => result.orElseAsync(bad)],
    ['unwrapOrElseAsync', (result) => result.unwrapOrElseAsync(bad)],
    [
        'mapOrElseAsync fallback',
        (result) => result.mapOrElseAsync(bad, async (n) => n)
    ],
    [
        'mapOrElseAsync mapper',
        (result) => result.mapOrElseAsync(async () => 0, bad)
    ]
];

const variants: ReadonlyArray<readonly [string, () => R]> = [
    ['Ok', () => Ok(1)],
    ['Err', () => Err('bad')]
];

describe.each(variants)('invalid arguments on %s', (_variant, make) => {
    it.each(syncCalls)('%s throws InvalidArgumentError', (_name, call) => {
        expect(errorFrom(() => call(make())).name).toBe('InvalidArgumentError');
    });

    // The docs do not say whether these throw or reject, so both are accepted.
    it.each(asyncCalls)(
        '%s fails with InvalidArgumentError',
        async (_name, call) => {
            const failure = await rejectionOf((async () => call(make()))());
            expect(failure).toBeInstanceOf(Error);
            expect(failure).toHaveProperty('name', 'InvalidArgumentError');
        }
    );
});
