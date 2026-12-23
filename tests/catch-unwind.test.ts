import { catchUnwind, Ok, type Result } from '../src/index';
import { describe, expect, expectTypeOf, it, vi } from 'vitest';
import { err, ok, resultState, untyped } from './support/helpers';
import { plainPayloads } from './support/payloads';

const divide = (a: number, b: number): number => {
    if (b === 0) throw new RangeError('division by zero');
    return a / b;
};

describe('catchUnwind', () => {
    it('does not call the function until the wrapper is called', () => {
        const fn = vi.fn(divide);
        const wrapped = catchUnwind(fn);
        expect(fn).not.toHaveBeenCalled();
        expect(resultState(wrapped(6, 3))).toStrictEqual(ok(2));
        expect(fn).toHaveBeenCalledExactlyOnceWith(6, 3);
    });

    it.each(plainPayloads)(
        'stores a returned or thrown %s unchanged',
        (_name, payload) => {
            const returned = catchUnwind(() => payload)();
            const thrown = catchUnwind(() => {
                throw payload;
            })();
            expect(returned.isOk()).toBe(true);
            expect(returned.unwrap()).toBe(payload);
            expect(thrown.isErr()).toBe(true);
            expect(thrown.unwrapErr()).toBe(payload);
        }
    );

    it('does not flatten a returned Result or await a returned promise', () => {
        const inner = Ok(1);
        const promise = Promise.resolve(1);
        expect(catchUnwind(() => inner)().unwrap()).toBe(inner);
        expect(catchUnwind(() => promise)().unwrap()).toBe(promise);
    });

    it('calls onThrow once with the thrown value and the original arguments', () => {
        const thrown = new Error('boom');
        const onThrow = vi.fn(
            (_thrown: unknown, a: number, b: string) => `${a}${b}`
        );
        const wrapped = catchUnwind((_a: number, _b: string): number => {
            throw thrown;
        }, onThrow);
        expect(resultState(wrapped(1, 'x'))).toStrictEqual(err('1x'));
        expect(onThrow).toHaveBeenCalledExactlyOnceWith(thrown, 1, 'x');
    });

    it('does not call onThrow on success', () => {
        const onThrow = vi.fn(() => 'failed');
        expect(resultState(catchUnwind(divide, onThrow)(4, 2))).toStrictEqual(
            ok(2)
        );
        expect(onThrow).not.toHaveBeenCalled();
    });

    it('propagates an exception from onThrow', () => {
        const failure = new Error('handler failed');
        const wrapped = catchUnwind(divide, () => {
            throw failure;
        });
        expect(() => wrapped(1, 0)).toThrow(failure);
    });

    it('accepts an explicit undefined handler', () => {
        expect(catchUnwind(divide, undefined)(1, 0).unwrapErr()).toBeInstanceOf(
            RangeError
        );
    });

    it('adapts JSON.parse as shown in the guide', () => {
        const parse = catchUnwind(
            (text: string): unknown => JSON.parse(text),
            (thrown) =>
                thrown instanceof Error ? thrown.message : 'Invalid JSON'
        );
        expect(resultState(parse('{"a":1}'))).toStrictEqual(ok({ a: 1 }));
        expect(parse('{').unwrapErr()).toBeTypeOf('string');
        expectTypeOf(parse).toEqualTypeOf<
            (text: string) => Result<unknown, string>
        >();
    });

    it('can be called again after a failure', () => {
        const wrapped = catchUnwind(divide);
        expect(wrapped(1, 0).isErr()).toBe(true);
        expect(wrapped(4, 2).unwrap()).toBe(2);
    });

    // The docs do not say whether validation happens when wrapping or when calling.
    it('throws for invalid callbacks', () => {
        const bad = untyped<never>('not a function');
        expect(() => catchUnwind(bad)()).toThrow();
        expect(() => catchUnwind(divide, bad)(1, 0)).toThrow();
    });

    it('types the error as unknown without a handler', () => {
        expectTypeOf(catchUnwind(divide)).toEqualTypeOf<
            (a: number, b: number) => Result<number, unknown>
        >();
        expectTypeOf(
            catchUnwind(divide, () => 'e' as const)(1, 1)
        ).toEqualTypeOf<Result<number, 'e'>>();
    });
});
