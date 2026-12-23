import { None, Ok, Some, type Option } from '../src/index';
import { describe, expect, it, vi } from 'vitest';
import {
    none,
    optionState,
    rejectionOf,
    some,
    thenable,
    untyped
} from './support/helpers';

type Combine = (
    option: Option<number>,
    operand: PromiseLike<Option<number>>
) => PromiseLike<Option<unknown>>;

const methods: ReadonlyArray<readonly [string, Combine]> = [
    ['and', (option, operand) => option.and(operand)],
    ['or', (option, operand) => option.or(operand)],
    ['xor', (option, operand) => option.xor(operand)],
    ['zip', (option, operand) => option.zip(operand)]
];

const variants: ReadonlyArray<readonly [string, () => Option<number>]> = [
    ['Some', () => Some(1)],
    ['None', () => None<number>()]
];

const cases = methods.flatMap(([method, combine]) =>
    variants.map(([variant, make]) => [method, variant, combine, make] as const)
);

describe.each(cases)(
    'Option.%s on %s with a promise-like operand',
    (method, variant, combine, make) => {
        const syncStates: Readonly<
            Record<string, (operand: Option<number>) => Option<unknown>>
        > = {
            and: (operand) => make().and(operand),
            or: (operand) => make().or(operand),
            xor: (operand) => make().xor(operand),
            zip: (operand) => make().zip(operand)
        };

        it('resolves to the same outcome as the synchronous operand', async () => {
            for (const operand of [Some(2), None<number>()]) {
                const expected = syncStates[method]?.(operand);
                if (expected === undefined)
                    throw new Error(`no sync case for ${method} on ${variant}`);
                expect(
                    optionState(await combine(make(), Promise.resolve(operand)))
                ).toStrictEqual(optionState(expected));
                expect(
                    optionState(await combine(make(), thenable(operand)))
                ).toStrictEqual(optionState(expected));
            }
        });

        it('waits for the operand even when its value is unused', async () => {
            const gate = Promise.withResolvers<Option<number>>();
            const settled = vi.fn();
            const pending = combine(make(), gate.promise).then(settled);
            await new Promise((resolve) => setTimeout(resolve, 5));
            expect(settled).not.toHaveBeenCalled();
            gate.resolve(Some(2));
            await pending;
            expect(settled).toHaveBeenCalledTimes(1);
        });

        it('propagates an operand rejection', async () => {
            const failure = new Error('operand failed');
            expect(
                await rejectionOf(combine(make(), Promise.reject(failure)))
            ).toBe(failure);
        });
    }
);

describe('promise-like operands', () => {
    it('accept an AsyncOption', async () => {
        const operand = Some(2).mapAsync(async (n) => n * 2);
        expect(optionState(await Some(1).zip(operand))).toStrictEqual(
            some([1, 4])
        );
    });

    it('accept a callable thenable', async () => {
        const callable = Object.assign(() => undefined, thenable(Some(2)));
        expect(optionState(await Some(1).and(callable))).toStrictEqual(some(2));
    });

    it('return a chainable AsyncOption', async () => {
        const mapped = Some(1)
            .and(Promise.resolve(Some(2)))
            .map((n) => n + 1);
        expect(optionState(await mapped)).toStrictEqual(some(3));
        expect(
            optionState(
                await None<number>()
                    .and(thenable(Some(2)))
                    .map((n) => n)
            )
        ).toStrictEqual(none);
    });

    it.each([
        ['a number', 5],
        ['undefined', undefined],
        ['a Result', Ok(1)]
    ])('reject when the operand resolves to %s', async (_name, value) => {
        const operand = untyped<PromiseLike<Option<number>>>(
            Promise.resolve(value)
        );
        for (const [, combine] of methods) {
            expect(await rejectionOf(combine(Some(1), operand))).toBeInstanceOf(
                Error
            );
        }
    });
});
