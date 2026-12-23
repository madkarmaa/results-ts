import { None, Some, type AsyncOption, type Option } from '../src/index';
import { describe, expect, it, vi } from 'vitest';
import {
    none,
    optionState,
    rejectionOf,
    some,
    thenable,
    tick
} from './support/helpers';

type Operand = Option<number> | PromiseLike<Option<number>>;
type Name = 'and' | 'or' | 'xor' | 'zip';

const combine: Readonly<
    Record<
        Name,
        (o: AsyncOption<number>, operand: Operand) => AsyncOption<unknown>
    >
> = {
    and: (o, operand) => o.and(operand),
    or: (o, operand) => o.or(operand),
    xor: (o, operand) => o.xor(operand),
    zip: (o, operand) => o.zip(operand)
};
const names: readonly Name[] = ['and', 'or', 'xor', 'zip'];
const lift = (option: Option<number>): AsyncOption<number> =>
    option.mapAsync(async (n) => n);

const table: ReadonlyArray<
    readonly [Name, unknown, unknown, unknown, unknown]
> = [
    ['and', some(2), none, none, none],
    ['or', some(1), some(1), some(2), none],
    ['xor', none, some(1), some(2), none],
    ['zip', some([1, 2]), none, none, none]
];

describe.each(table)(
    'AsyncOption.%s',
    (name, bothSome, onlyLeft, onlyRight, neither) => {
        const rows = [
            [() => Some(1), () => Some(2), bothSome],
            [() => Some(1), () => None<number>(), onlyLeft],
            [() => None<number>(), () => Some(2), onlyRight],
            [() => None<number>(), () => None<number>(), neither]
        ] as const;

        it.each([
            [
                'a synchronous operand',
                (option: Option<number>): Operand => option
            ],
            [
                'a promise',
                (option: Option<number>): Operand => Promise.resolve(option)
            ],
            [
                'a thenable',
                (option: Option<number>): Operand => thenable(option)
            ],
            [
                'an AsyncOption',
                (option: Option<number>): Operand => lift(option)
            ]
        ])('covers the truth table with %s', async (_kind, wrap) => {
            for (const [left, right, expected] of rows)
                expect(
                    optionState(
                        await combine[name](lift(left()), wrap(right()))
                    )
                ).toStrictEqual(expected);
        });

        it.each([
            ['Some', () => Some(1)],
            ['None', () => None<number>()]
        ])('propagates an operand rejection on %s', async (_variant, make) => {
            const failure = new Error('operand failed');
            expect(
                await rejectionOf(
                    combine[name](lift(make()), Promise.reject(failure))
                )
            ).toBe(failure);
        });

        it('propagates a receiver rejection', async () => {
            const failure = new Error('receiver failed');
            const receiver = Some(1).mapAsync((): Promise<number> =>
                Promise.reject(failure)
            );
            expect(
                await rejectionOf(
                    combine[name](receiver, Promise.resolve(Some(2)))
                )
            ).toBe(failure);
        });

        it('subscribes to the operand while the receiver is still pending', async () => {
            const gate = Promise.withResolvers<number>();
            const receiver = Some(1).mapAsync(() => gate.promise);
            const inner = Promise.resolve<Option<number>>(Some(2));
            const subscribed = vi.fn();
            const operand: PromiseLike<Option<number>> = {
                then: (onFulfilled, onRejected) => {
                    subscribed();
                    return inner.then(onFulfilled, onRejected);
                }
            };
            const pending = combine[name](receiver, operand);
            await tick();
            expect(subscribed).toHaveBeenCalled();
            gate.resolve(1);
            expect(optionState(await pending)).toStrictEqual(bothSome);
        });

        it('handles an operand that rejects long before the receiver settles', async () => {
            const failure = new Error('early operand failure');
            const gate = Promise.withResolvers<number>();
            const pending = combine[name](
                Some(1).mapAsync(() => gate.promise),
                Promise.reject(failure)
            );
            const outcome = rejectionOf(pending);
            await tick();
            gate.resolve(1);
            expect(await outcome).toBe(failure);
        });
    }
);

describe('AsyncOption operands', () => {
    it('may be shared by every combinator', async () => {
        const operand = lift(Some(2));
        const states = await Promise.all(
            names.map(async (name) =>
                optionState(await combine[name](lift(Some(1)), operand))
            )
        );
        expect(states).toStrictEqual([some(2), some(1), none, some([1, 2])]);
    });
});
