import { Err, None, Ok, Some, type Result } from '../src/index';
import { describe, expect, it, vi } from 'vitest';
import { rejectionOf, resultState, thenable, untyped } from './support/helpers';

type R = Result<number, string>;
const okOf = (value: number): R => Ok(value);
const errOf = (error: string): R => Err(error);

const methods: ReadonlyArray<
    readonly [
        'and' | 'or',
        (r: R, operand: PromiseLike<R>) => PromiseLike<R>,
        (r: R, o: R) => R
    ]
> = [
    ['and', (r, operand) => r.and(operand), (r, o) => r.and(o)],
    ['or', (r, operand) => r.or(operand), (r, o) => r.or(o)]
];

describe.each(methods)(
    'Result.%s with a promise-like operand',
    (name, combine, combineSync) => {
        it.each([
            ['Ok', okOf(1)],
            ['Err', errOf('early')]
        ])(
            'on %s settles like the synchronous operand, but only after it',
            async (_variant, receiver) => {
                for (const operand of [okOf(2), errOf('late')]) {
                    const expected = resultState(
                        combineSync(receiver, operand)
                    );
                    expect(
                        resultState(await combine(receiver, thenable(operand)))
                    ).toStrictEqual(expected);
                }
                const gate = Promise.withResolvers<R>();
                const settled = vi.fn();
                const pending = combine(receiver, gate.promise).then(settled);
                await new Promise((resolve) => setTimeout(resolve, 5));
                expect(settled).not.toHaveBeenCalled();
                gate.resolve(okOf(2));
                await pending;
                expect(settled).toHaveBeenCalledTimes(1);
            }
        );

        it.each([
            ['Ok', okOf(1)],
            ['Err', errOf('early')]
        ])(
            'on %s propagates an operand rejection',
            async (_variant, receiver) => {
                const failure = new Error('operand failed');
                expect(
                    await rejectionOf(
                        combine(receiver, Promise.reject(failure))
                    )
                ).toBe(failure);
            }
        );

        it('rejects when a used operand resolves to something else', async () => {
            const receiver = name === 'and' ? okOf(1) : errOf('early');
            for (const value of [5, undefined, Some(1), None()]) {
                const operand = untyped<PromiseLike<R>>(Promise.resolve(value));
                expect(
                    await rejectionOf(combine(receiver, operand))
                ).toBeInstanceOf(Error);
            }
        });
    }
);
