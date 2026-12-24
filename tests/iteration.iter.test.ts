import { describe, expect, expectTypeOf, it } from 'vitest';
import { Err, None, Ok, Some } from '../src/index';
import type { Option, Result } from '../src/index';

const containers: ReadonlyArray<
    readonly [string, Option<number> | Result<number, string>]
> = [
    ['Some', Some(1)],
    ['None', None<number>()],
    ['Ok', Ok(1)],
    ['Err', Err('a')]
];

describe('iter and the iterator method', () => {
    it.each(containers)('agree for %s', (_label, container) => {
        expect([...container]).toStrictEqual([...container.iter()]);
        expect([...container[Symbol.iterator]()]).toStrictEqual([
            ...container.iter()
        ]);
    });

    it.each([
        ['Some', Some(1)],
        ['Ok', Ok(1)]
    ])('%s ends after one value and stays ended', (_label, container) => {
        for (const iterator of [
            container.iter(),
            container[Symbol.iterator]()
        ]) {
            expect(iterator.next()).toMatchObject({ value: 1 });
            expect(iterator.next()).toMatchObject({ done: true });
            expect(iterator.next()).toMatchObject({ done: true });
        }
    });

    it.each([
        ['None', None<number>()],
        ['Err', Err('a')]
    ])('%s is ended from the start', (_label, container) => {
        expect(container.iter().next().done).toBe(true);
        expect(container[Symbol.iterator]().next().done).toBe(true);
    });

    it('return independent iterators', () => {
        const option = Some(1);
        const first = option[Symbol.iterator]();
        const second = option[Symbol.iterator]();

        expect([...first]).toStrictEqual([1]);
        expect([...first]).toStrictEqual([]);
        expect([...second]).toStrictEqual([1]);
    });

    it('have the same type', () => {
        const some = Some(1);
        const okay = Ok('a');

        expectTypeOf(some.iter()).toEqualTypeOf<IterableIterator<number>>();
        expectTypeOf(some[Symbol.iterator]()).toEqualTypeOf<
            IterableIterator<number>
        >();
        expectTypeOf(okay.iter()).toEqualTypeOf<IterableIterator<string>>();
        expectTypeOf(okay[Symbol.iterator]()).toEqualTypeOf<
            IterableIterator<string>
        >();
        expect([...some.iter()]).toStrictEqual([1]);
    });
});
