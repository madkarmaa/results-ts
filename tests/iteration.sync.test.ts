import { describe, expect, expectTypeOf, it } from 'vitest';
import { Err, None, Ok, Some } from '../src/index';
import type { Option, Result } from '../src/index';
import { optionState, some } from './support/helpers';
import { plainPayloads } from './support/payloads';

const present: ReadonlyArray<readonly [string, Iterable<number>]> = [
    ['Some', Some(1)],
    ['Ok', Ok(1)]
];

const absent: ReadonlyArray<readonly [string, Iterable<number>]> = [
    ['None', None<number>()],
    ['Err', Err('a')]
];

const visit = <T>(source: Iterable<T>): readonly T[] => {
    const seen: T[] = [];
    for (const value of source) seen.push(value);
    return seen;
};

describe('iterating over containers', () => {
    it.each(present)('%s yields its value once', (_label, container) => {
        expect(visit(container)).toStrictEqual([1]);
        expect([...container]).toStrictEqual([1]);
        expect(Array.from(container)).toStrictEqual([1]);
        expect(Array.from(container, (n) => n + 1)).toStrictEqual([2]);
        expect(new Set(container)).toStrictEqual(new Set([1]));
    });

    it.each(absent)('%s yields nothing', (_label, container) => {
        expect(visit(container)).toStrictEqual([]);
        expect([...container]).toStrictEqual([]);
        expect(Array.from(container)).toStrictEqual([]);
    });

    it('supports array destructuring', () => {
        const [value, extra] = Some(1);
        const [okay] = Ok('a');
        const [missing] = None<number>();
        const [fallback = 0] = None<number>();
        const [failed = 'default'] = Err<string>('a');

        expect([value, extra, okay]).toStrictEqual([1, undefined, 'a']);
        expect(missing).toBeUndefined();
        expect(fallback).toBe(0);
        expect(failed).toBe('default');
    });

    it('joins several containers with spread', () => {
        const values = [...Some(1), ...None<number>(), ...Err('a'), ...Ok(2)];

        expectTypeOf(values).toEqualTypeOf<number[]>();
        expect(values).toStrictEqual([1, 2]);
    });

    it('delegates with yield*', () => {
        function* join(): Generator<number> {
            yield* Some(1);
            yield* None<number>();
            yield* Ok(2);
        }

        expect([...join()]).toStrictEqual([1, 2]);
    });

    it('types the values as the payload type', () => {
        const parse = (text: string): Result<number, string> =>
            text === '' ? Err('empty') : Ok(Number(text));
        const find = (text: string): Option<string> =>
            text === '' ? None() : Some(text);

        for (const value of parse('1')) {
            expectTypeOf(value).toEqualTypeOf<number>();
            expect(value).toBe(1);
        }
        expectTypeOf([...find('a')]).toEqualTypeOf<string[]>();
        expect([...find('a')]).toStrictEqual(['a']);
        expect([...find('')]).toStrictEqual([]);
    });

    it.each(plainPayloads)('yields %s unchanged', (_label, payload) => {
        for (const container of [Some(payload), Ok(payload)]) {
            const values = [...container];
            expect(values).toHaveLength(1);
            expect(Object.is(values[0], payload)).toBe(true);
        }
    });

    it('does not spread an iterable payload', () => {
        expect([...Some([1, 2])]).toStrictEqual([[1, 2]]);
        expect([...Ok('text')]).toStrictEqual(['text']);
    });
});

describe('repeated and partial iteration', () => {
    it.each(present)('%s can be iterated again', (_label, container) => {
        expect([...container]).toStrictEqual([1]);
        expect([...container]).toStrictEqual([1]);
        expect([...container, ...container]).toStrictEqual([1, 1]);
    });

    it.each(present)('%s keeps its value after break', (_label, container) => {
        const seen: number[] = [];
        for (const value of container) {
            seen.push(value);
            break;
        }

        expect(seen).toStrictEqual([1]);
        expect([...container]).toStrictEqual([1]);
    });

    it('does not take the value out of an option', () => {
        const option = Some(1);
        visit(option);

        expect(optionState(option)).toStrictEqual(some(1));
    });

    it('reads the current state of a mutated option', () => {
        const option = None<number>();
        expect([...option]).toStrictEqual([]);

        option.insert(1);
        expect([...option]).toStrictEqual([1]);

        option.take();
        expect([...option]).toStrictEqual([]);
    });
});
