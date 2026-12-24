import {
    None,
    Ok,
    Some,
    type AsyncOption,
    type Option,
    type Result
} from '../src/index';
import { describe, expect, it, vi } from 'vitest';
import { rejectionOf, untyped } from './support/helpers';

const present = (): AsyncOption<number> => Some(1).mapAsync(async (n) => n);
const absent = (): AsyncOption<number> =>
    None<number>().mapAsync(async (n) => n);

describe('AsyncOption panics', () => {
    it('unwrap and expect resolve on Some', async () => {
        expect(present().unwrap()).toBeInstanceOf(Promise);
        expect(await present().unwrap()).toBe(1);
        expect(await present().expect('present')).toBe(1);
    });

    it('unwrap and expect reject with PanicError on None', async () => {
        const unwrap = absent().unwrap();
        const expectation = absent().expect('fruits are healthy');
        expect(await rejectionOf(unwrap)).toHaveProperty('name', 'PanicError');
        const failure = await rejectionOf(expectation);
        expect(failure).toHaveProperty('name', 'PanicError');
        expect(failure).toHaveProperty('message', 'fruits are healthy');
    });

    it.each([
        ['a number', 1],
        ['undefined', undefined],
        ['null', null]
    ])(
        'flatten and transpose reject by name for Some holding %s',
        async (_name, payload) => {
            const source = Some(1).mapAsync(async () => payload);
            const flattened =
                untyped<AsyncOption<Option<number>>>(source).flatten();
            const transposed =
                untyped<AsyncOption<Result<number, string>>>(
                    source
                ).transpose();
            const failures = await Promise.all([
                rejectionOf(flattened),
                rejectionOf(transposed)
            ]);
            expect.soft(failures[0]).toHaveProperty('name', 'FlattenError');
            expect.soft(failures[1]).toHaveProperty('name', 'TransposeError');
        }
    );
});

const bad = untyped<never>('not a function');
const id = (n: number): number => n;
const misuse: ReadonlyArray<
    readonly [string, (option: AsyncOption<number>) => PromiseLike<unknown>]
> = [
    ['map', (o) => o.map(bad)],
    ['mapAsync', (o) => o.mapAsync(bad)],
    ['inspect', (o) => o.inspect(bad)],
    ['inspectAsync', (o) => o.inspectAsync(bad)],
    ['filter', (o) => o.filter(bad)],
    ['filterAsync', (o) => o.filterAsync(bad)],
    ['andThen', (o) => o.andThen(bad)],
    ['andThenAsync', (o) => o.andThenAsync(bad)],
    ['orElse', (o) => o.orElse(bad)],
    ['orElseAsync', (o) => o.orElseAsync(bad)],
    ['okOrElse', (o) => o.okOrElse(bad)],
    ['okOrElseAsync', (o) => o.okOrElseAsync(bad)],
    ['unwrapOrElse', (o) => o.unwrapOrElse(bad)],
    ['unwrapOrElseAsync', (o) => o.unwrapOrElseAsync(bad)],
    ['isSomeAnd', (o) => o.isSomeAnd(bad)],
    ['isNoneOr', (o) => o.isNoneOr(bad)],
    ['mapOr', (o) => o.mapOr(0, bad)],
    ['mapOrElse', (o) => o.mapOrElse(bad, id)],
    ['mapOrElseAsync', (o) => o.mapOrElseAsync(async () => 0, bad)],
    ['match', (o) => o.match({ Some: id, None: bad })],
    ['and', (o) => o.and(bad)],
    ['or', (o) => o.or(bad)],
    ['xor', (o) => o.xor(bad)],
    ['zip', (o) => o.zip(untyped<never>(Ok(1)))]
];

// "Methods that throw on `Option` reject on `AsyncOption`."
describe.each([
    ['Some', present],
    ['None', absent]
])('invalid arguments on an AsyncOption of %s', (_variant, make) => {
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

describe('a rejected AsyncOption', () => {
    const failure = new Error('source failed');
    const source = (): AsyncOption<number> =>
        Some(1).mapAsync(() => Promise.reject(failure));
    const callback = vi.fn((): never => {
        throw new Error('must not run');
    });
    const calls: ReadonlyArray<
        readonly [string, (option: AsyncOption<number>) => PromiseLike<unknown>]
    > = [
        ['map', (o) => o.map(callback)],
        ['filterAsync', (o) => o.filterAsync(callback)],
        ['inspect', (o) => o.inspect(callback)],
        ['orElse', (o) => o.orElse(callback)],
        ['okOrElse', (o) => o.okOrElse(callback)],
        ['unwrapOr', (o) => o.unwrapOr(0)],
        ['unwrapOrElseAsync', (o) => o.unwrapOrElseAsync(callback)],
        ['mapOrElse', (o) => o.mapOrElse(callback, callback)],
        ['match', (o) => o.match({ Some: callback, None: callback })],
        ['isNone', (o) => o.isNone()],
        ['toString', (o) => o.toString()],
        ['unwrap', (o) => o.unwrap()]
    ];

    it.each(calls)(
        '%s propagates the reason without running callbacks',
        async (_name, call) => {
            expect(await rejectionOf(call(source()))).toBe(failure);
            expect(callback).not.toHaveBeenCalled();
        }
    );
});
