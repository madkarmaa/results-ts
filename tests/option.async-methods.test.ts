import { None, Some, type Option } from '../src/index';
import { describe, expect, it, vi } from 'vitest';
import {
    err,
    none,
    ok,
    optionState,
    resultState,
    some,
    thenable
} from './support/helpers';

describe('Option.mapAsync', () => {
    it('awaits the function on Some and skips it on None', async () => {
        const map = vi.fn((value: number) => thenable(value + 1));
        expect(optionState(await Some(1).mapAsync(map))).toStrictEqual(some(2));
        expect(map).toHaveBeenCalledExactlyOnceWith(1);
        map.mockClear();
        expect(optionState(await None<number>().mapAsync(map))).toStrictEqual(
            none
        );
        expect(map).not.toHaveBeenCalled();
    });

    it('keeps a resolved undefined as Some', async () => {
        expect((await Some(1).mapAsync(async () => undefined)).isSome()).toBe(
            true
        );
    });

    it('does not run the function again when awaited or chained twice', async () => {
        const map = vi.fn(async (value: number) => value + 1);
        const pending = Some(1).mapAsync(map);
        await pending;
        await pending;
        await pending.map((n) => n);
        expect(map).toHaveBeenCalledTimes(1);
    });
});

describe('Option.andThenAsync and Option.orElseAsync', () => {
    it('andThenAsync returns the resolved option on Some only', async () => {
        const next = vi.fn((value: number): PromiseLike<Option<string>> =>
            thenable(Some(`${value}`))
        );
        expect(optionState(await Some(1).andThenAsync(next))).toStrictEqual(
            some('1')
        );
        expect(next).toHaveBeenCalledExactlyOnceWith(1);
        next.mockClear();
        expect(
            optionState(await None<number>().andThenAsync(next))
        ).toStrictEqual(none);
        expect(next).not.toHaveBeenCalled();
        expect(
            optionState(await Some(1).andThenAsync(async () => None()))
        ).toStrictEqual(none);
    });

    it('orElseAsync calls the function without arguments on None only', async () => {
        const recover = vi.fn((): PromiseLike<Option<number>> =>
            thenable(Some(9))
        );
        expect(
            optionState(await None<number>().orElseAsync(recover))
        ).toStrictEqual(some(9));
        expect(recover).toHaveBeenCalledExactlyOnceWith();
        recover.mockClear();
        expect(optionState(await Some(1).orElseAsync(recover))).toStrictEqual(
            some(1)
        );
        expect(recover).not.toHaveBeenCalled();
    });
});

describe('Option.filterAsync', () => {
    it('keeps or drops the value by the resolved boolean', async () => {
        const isEven = vi.fn((n: number) => thenable(n % 2 === 0));
        expect(optionState(await Some(4).filterAsync(isEven))).toStrictEqual(
            some(4)
        );
        expect(isEven).toHaveBeenCalledExactlyOnceWith(4);
        expect(optionState(await Some(3).filterAsync(isEven))).toStrictEqual(
            none
        );
        isEven.mockClear();
        expect(
            optionState(await None<number>().filterAsync(isEven))
        ).toStrictEqual(none);
        expect(isEven).not.toHaveBeenCalled();
    });
});

describe('Option.inspectAsync', () => {
    it('awaits the function before resolving to the original option', async () => {
        const events: string[] = [];
        const option = Some('v');
        const inspected = await option.inspectAsync(async (value) => {
            await Promise.resolve();
            events.push(`inspected ${value}`);
        });
        events.push('resolved');
        expect(events).toStrictEqual(['inspected v', 'resolved']);
        expect(inspected).toBe(option);
    });

    it('skips the function on None', async () => {
        const inspect = vi.fn(async (_value: number) => undefined);
        expect((await None<number>().inspectAsync(inspect)).isNone()).toBe(
            true
        );
        expect(inspect).not.toHaveBeenCalled();
    });
});

describe('Option.okOrElseAsync', () => {
    it('awaits the error on None only', async () => {
        const makeError = vi.fn(() => thenable('missing'));
        expect(
            resultState(await None<number>().okOrElseAsync(makeError))
        ).toStrictEqual(err('missing'));
        expect(makeError).toHaveBeenCalledExactlyOnceWith();
        makeError.mockClear();
        expect(
            resultState(await Some(1).okOrElseAsync(makeError))
        ).toStrictEqual(ok(1));
        expect(makeError).not.toHaveBeenCalled();
    });
});
