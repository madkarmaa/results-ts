import { None, Ok, Some, type Option } from '../src/index';
import { describe, expect, it } from 'vitest';
import { errorFrom, rejectionOf, untyped } from './support/helpers';

const bad = untyped<never>('not a function');
const id = (n: number): number => n;

const syncCalls: ReadonlyArray<
    readonly [string, (option: Option<number>) => unknown]
> = [
    ['map', (option) => option.map(bad)],
    ['inspect', (option) => option.inspect(bad)],
    ['filter', (option) => option.filter(bad)],
    ['andThen', (option) => option.andThen(bad)],
    ['orElse', (option) => option.orElse(bad)],
    ['isSomeAnd', (option) => option.isSomeAnd(bad)],
    ['isNoneOr', (option) => option.isNoneOr(bad)],
    ['mapOr', (option) => option.mapOr(0, bad)],
    ['mapOrElse default', (option) => option.mapOrElse(bad, id)],
    ['mapOrElse mapper', (option) => option.mapOrElse(() => 0, bad)],
    ['okOrElse', (option) => option.okOrElse(bad)],
    ['unwrapOrElse', (option) => option.unwrapOrElse(bad)],
    ['getOrInsertWith', (option) => option.getOrInsertWith(bad)],
    ['takeIf', (option) => option.takeIf(bad)],
    ['match Some', (option) => option.match({ Some: bad, None: () => 0 })],
    ['match None', (option) => option.match({ Some: id, None: bad })],
    [
        'match without handlers',
        (option) => option.match(untyped<never>(undefined))
    ],
    ['and', (option) => option.and(bad)],
    ['or', (option) => option.or(bad)],
    ['xor', (option) => option.xor(bad)],
    ['zip', (option) => option.zip(bad)],
    ['and with a Result', (option) => option.and(untyped<never>(Ok(1)))],
    ['or with undefined', (option) => option.or(untyped<never>(undefined))],
    [
        'xor with a look-alike',
        (option) => option.xor(untyped<never>({ _isSome: true }))
    ]
];

const asyncCalls: ReadonlyArray<
    readonly [string, (option: Option<number>) => PromiseLike<unknown>]
> = [
    ['mapAsync', (option) => option.mapAsync(bad)],
    ['inspectAsync', (option) => option.inspectAsync(bad)],
    ['filterAsync', (option) => option.filterAsync(bad)],
    ['andThenAsync', (option) => option.andThenAsync(bad)],
    ['orElseAsync', (option) => option.orElseAsync(bad)],
    ['okOrElseAsync', (option) => option.okOrElseAsync(bad)],
    ['unwrapOrElseAsync', (option) => option.unwrapOrElseAsync(bad)],
    ['getOrInsertWithAsync', (option) => option.getOrInsertWithAsync(bad)],
    [
        'mapOrElseAsync default',
        (option) => option.mapOrElseAsync(bad, async (n) => n)
    ],
    [
        'mapOrElseAsync mapper',
        (option) => option.mapOrElseAsync(async () => 0, bad)
    ]
];

const variants: ReadonlyArray<readonly [string, () => Option<number>]> = [
    ['Some', () => Some(1)],
    ['None', () => None<number>()]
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

    it('leaves the option unchanged after a rejected mutation', () => {
        const option = make();
        const before = option.isSome();
        expect(() => option.takeIf(bad)).toThrow();
        expect(() => option.getOrInsertWith(bad)).toThrow();
        expect(option.isSome()).toBe(before);
    });
});
