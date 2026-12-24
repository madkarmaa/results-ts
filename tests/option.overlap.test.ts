import { None, Some } from '../src/index';
import { describe, expect, it, vi } from 'vitest';
import {
    none,
    optionState,
    rejectionOf,
    some,
    thenable
} from './support/helpers';

describe('Option.getOrInsertWithAsync', () => {
    it('inserts the awaited value on None and returns a Promise', async () => {
        const create = vi.fn(() => thenable({ n: 5 }));
        const option = None<{ n: number }>();
        const pending = option.getOrInsertWithAsync(create);
        expect(pending).toBeInstanceOf(Promise);
        const value = await pending;
        expect(option.unwrap()).toBe(value);
        expect(create).toHaveBeenCalledExactlyOnceWith();
    });

    it('returns an existing value without calling the function', async () => {
        const create = vi.fn(async () => 5);
        const option = Some(1);
        expect(await option.getOrInsertWithAsync(create)).toBe(1);
        expect(create).not.toHaveBeenCalled();
    });

    it('stays None after a rejection and can be retried', async () => {
        const failure = new Error('rejected');
        const option = None<number>();
        expect(
            await rejectionOf(
                option.getOrInsertWithAsync(() => Promise.reject(failure))
            )
        ).toBe(failure);
        expect(option.isNone()).toBe(true);
        expect(await option.getOrInsertWithAsync(async () => 2)).toBe(2);
        expect(optionState(option)).toStrictEqual(some(2));
    });

    // "Inserts ... if it is `None`": a value that arrived in the meantime must survive.
    it('does not overwrite a value inserted while the function was pending', async () => {
        const gate = Promise.withResolvers<number>();
        const option = None<number>();
        const pending = option.getOrInsertWithAsync(() => gate.promise);
        option.insert(9);
        gate.resolve(1);
        expect(await pending).toBe(9);
        expect(optionState(option)).toStrictEqual(some(9));
    });

    it('gives overlapping calls the same contained value', async () => {
        const slow = Promise.withResolvers<number>();
        const fast = Promise.withResolvers<number>();
        const option = None<number>();
        const first = option.getOrInsertWithAsync(() => slow.promise);
        const second = option.getOrInsertWithAsync(() => fast.promise);
        fast.resolve(2);
        await fast.promise;
        slow.resolve(1);
        const values = await Promise.all([first, second]);
        expect(values[0]).toBe(values[1]);
        expect(option.unwrap()).toBe(values[0]);
    });

    it('returns the contained value when the option is filled and emptied while pending', async () => {
        const gate = Promise.withResolvers<number>();
        const option = None<number>();
        const pending = option.getOrInsertWithAsync(() => gate.promise);
        option.insert(9);
        option.take();
        gate.resolve(1);
        expect(await pending).toBe(1);
        expect(optionState(option)).toStrictEqual(some(1));
    });
});

describe('mutating an option while an async method is pending', () => {
    it('mapAsync resolves to the mapped value after take', async () => {
        const gate = Promise.withResolvers<void>();
        const option = Some(1);
        const pending = option.mapAsync(async (n) => {
            await gate.promise;
            return n + 1;
        });
        option.take();
        gate.resolve();
        expect(optionState(await pending)).toStrictEqual(some(2));
        expect(optionState(option)).toStrictEqual(none);
    });

    // The docs define `t` in `Some(t)` as the value the predicate received.
    it('filterAsync resolves to the value the predicate saw', async () => {
        const gate = Promise.withResolvers<boolean>();
        const option = Some(1);
        const pending = option.filterAsync(() => gate.promise);
        option.insert(2);
        gate.resolve(true);
        expect(optionState(await pending)).toStrictEqual(some(1));
    });

    it.each(['and', 'or', 'xor', 'zip'] as const)(
        '%s uses the state from the time of the call, not from settlement',
        async (method) => {
            const expected = {
                and: some(5),
                or: some(1),
                xor: none,
                zip: some([1, 5])
            };
            const gate =
                Promise.withResolvers<ReturnType<typeof Some<number>>>();
            const option = Some(1);
            const pending = {
                and: () => option.and(gate.promise),
                or: () => option.or(gate.promise),
                xor: () => option.xor(gate.promise),
                zip: () => option.zip(gate.promise)
            }[method]();
            option.take();
            gate.resolve(Some(5));
            const settled = await pending;
            expect(
                settled.isSome() ? some(settled.unwrap()) : none
            ).toStrictEqual(expected[method]);
        }
    );

    it('and, or and xor keep a None receiver that is filled while pending', async () => {
        const option = None<number>();
        const operand = Promise.resolve(Some(5));
        const pending = [
            option.and(operand),
            option.or(operand),
            option.xor(operand)
        ];
        option.insert(1);
        const [and, or, xor] = await Promise.all(pending);
        expect(and?.isNone()).toBe(true);
        expect(or?.unwrap()).toBe(5);
        expect(xor?.unwrap()).toBe(5);
    });

    it('or on Some with a pending operand keeps the value that insert replaced', async () => {
        const option = Some(1);
        const pending = option.or(Promise.resolve(Some(5)));
        option.insert(2);
        expect(optionState(await pending)).toStrictEqual(some(1));
    });
});
