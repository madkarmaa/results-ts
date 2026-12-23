import { None, Some, type AsyncOption, type Option } from '../src/index';
import { describe, expect, it } from 'vitest';
import {
    err,
    none,
    ok,
    optionState,
    resultState,
    some,
    thenable
} from './support/helpers';

const present = (value = 2): AsyncOption<number> =>
    Some(value).mapAsync(async (n) => n);
const absent = (): AsyncOption<number> =>
    None<number>().mapAsync(async (n) => n);
const isEven = (n: number): boolean => n % 2 === 0;

describe('AsyncOption transformations', () => {
    it('map and mapAsync', async () => {
        expect(optionState(await present().map((n) => n + 1))).toStrictEqual(
            some(3)
        );
        expect(
            optionState(await present().mapAsync((n) => thenable(n + 1)))
        ).toStrictEqual(some(3));
        expect(optionState(await absent().map((n) => n + 1))).toStrictEqual(
            none
        );
        expect((await present().map(() => undefined)).isSome()).toBe(true);
    });

    it('filter and filterAsync', async () => {
        expect(optionState(await present(4).filter(isEven))).toStrictEqual(
            some(4)
        );
        expect(optionState(await present(3).filter(isEven))).toStrictEqual(
            none
        );
        expect(
            optionState(await present(4).filterAsync(async (n) => isEven(n)))
        ).toStrictEqual(some(4));
        expect(
            optionState(
                await present(3).filterAsync((n) => thenable(isEven(n)))
            )
        ).toStrictEqual(none);
    });

    it('andThen and andThenAsync', async () => {
        const half = (n: number): Option<number> =>
            isEven(n) ? Some(n / 2) : None();
        expect(optionState(await present(4).andThen(half))).toStrictEqual(
            some(2)
        );
        expect(optionState(await present(3).andThen(half))).toStrictEqual(none);
        expect(
            optionState(await present(4).andThenAsync((n) => thenable(half(n))))
        ).toStrictEqual(some(2));
    });

    it('orElse and orElseAsync', async () => {
        expect(
            optionState(await absent().orElse(() => Some('x')))
        ).toStrictEqual(some('x'));
        expect(
            optionState(await absent().orElseAsync(() => thenable(Some('x'))))
        ).toStrictEqual(some('x'));
        expect(
            optionState(await present().orElse(() => Some('x')))
        ).toStrictEqual(some(2));
    });

    it('okOr, okOrElse and okOrElseAsync', async () => {
        expect(resultState(await present().okOr('e'))).toStrictEqual(ok(2));
        expect(resultState(await absent().okOr('e'))).toStrictEqual(err('e'));
        expect(resultState(await absent().okOrElse(() => 'e'))).toStrictEqual(
            err('e')
        );
        expect(
            resultState(await absent().okOrElseAsync(() => thenable('e')))
        ).toStrictEqual(err('e'));
        expect(
            resultState(await present().okOrElseAsync(async () => 'e'))
        ).toStrictEqual(ok(2));
    });
});

describe('AsyncOption queries and extraction', () => {
    it('isSome, isNone, isSomeAnd and isNoneOr resolve to booleans', async () => {
        expect(
            await Promise.all([present().isSome(), present().isNone()])
        ).toStrictEqual([true, false]);
        expect(
            await Promise.all([absent().isSome(), absent().isNone()])
        ).toStrictEqual([false, true]);
        expect(await present(4).isSomeAnd(isEven)).toBe(true);
        expect(await present(3).isSomeAnd(isEven)).toBe(false);
        expect(await absent().isSomeAnd(isEven)).toBe(false);
        expect(await present(3).isNoneOr(isEven)).toBe(false);
        expect(await absent().isNoneOr(isEven)).toBe(true);
    });

    it('fallback methods return promises of the value or the fallback', async () => {
        expect(present().unwrapOr(9)).toBeInstanceOf(Promise);
        expect(await present().unwrapOr(9)).toBe(2);
        expect(await absent().unwrapOr(9)).toBe(9);
        expect(await absent().unwrapOrElse(() => 9)).toBe(9);
        expect(await absent().unwrapOrElseAsync(() => thenable(9))).toBe(9);
        expect(await present().unwrapOrElseAsync(async () => 9)).toBe(2);
    });

    it('mapOr, mapOrElse, mapOrElseAsync and match pick one side', async () => {
        const show = (n: number): string => `some ${n}`;
        const fallback = (): string => 'none';
        expect(await present().mapOr('none', show)).toBe('some 2');
        expect(await absent().mapOr('none', show)).toBe('none');
        expect(await present().mapOrElse(fallback, show)).toBe('some 2');
        expect(await absent().mapOrElse(fallback, show)).toBe('none');
        expect(
            await present().mapOrElseAsync(
                async () => 'none',
                async (n) => show(n)
            )
        ).toBe('some 2');
        expect(
            await absent().mapOrElseAsync(
                () => thenable('none'),
                async (n) => show(n)
            )
        ).toBe('none');
        expect(await present().match({ Some: show, None: fallback })).toBe(
            'some 2'
        );
        expect(await absent().match({ Some: show, None: fallback })).toBe(
            'none'
        );
    });

    it('toString resolves to the string of the contained option', async () => {
        expect(await present().toString()).toBe(Some(2).toString());
        expect(await absent().toString()).toBe(None().toString());
    });
});
