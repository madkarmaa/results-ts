import { describe, expect, expectTypeOf, it } from 'vitest';
import { None, Option, Some } from '../src/index';
import { none, optionState, some } from './support/helpers';
import { plainPayloads } from './support/payloads';

describe('Option.fromIter', () => {
    it('returns Some with the values in order', () => {
        const collected = Option.fromIter([Some(3), Some(1), Some(2)]);

        expectTypeOf(collected).toEqualTypeOf<Option<number[]>>();
        expect(optionState(collected)).toStrictEqual(some([3, 1, 2]));
    });

    it('returns Some of an empty array for an empty iterable', () => {
        const empty: Option<number>[] = [];

        expect(optionState(Option.fromIter(empty))).toStrictEqual(some([]));
        expect(optionState(Option.fromIter(new Set(empty)))).toStrictEqual(
            some([])
        );
    });

    it.each([
        ['first', [None<number>(), Some(1), Some(2)]],
        ['in the middle', [Some(1), None<number>(), Some(2)]],
        ['last', [Some(1), Some(2), None<number>()]],
        ['the only item', [None<number>()]]
    ])('returns None when a None is %s', (_position, options) => {
        expect(optionState(Option.fromIter(options))).toStrictEqual(none);
    });

    it('accepts a Set, a generator, and an option of an option', () => {
        function* generate(): Generator<Option<number>> {
            yield Some(1);
            yield Some(2);
        }
        const set = new Set([Some('a'), Some('b')]);

        expect(optionState(Option.fromIter(set))).toStrictEqual(
            some(['a', 'b'])
        );
        expect(optionState(Option.fromIter(generate()))).toStrictEqual(
            some([1, 2])
        );
        expect(optionState(Option.fromIter(Some(Some(1))))).toStrictEqual(
            some([1])
        );
    });

    it('infers a union for mixed element types', () => {
        const collected = Option.fromIter([Some(1), Some('a'), Some(true)]);

        expectTypeOf(collected).toEqualTypeOf<
            Option<(number | string | boolean)[]>
        >();
        expect(optionState(collected)).toStrictEqual(some([1, 'a', true]));
    });

    it('adds nothing to the element type for None', () => {
        const collected = Option.fromIter([Some(1), None()]);

        expectTypeOf(collected).toEqualTypeOf<Option<number[]>>();
        expect(optionState(collected)).toStrictEqual(none);
    });

    it.each(plainPayloads)('keeps %s as a payload', (_label, payload) => {
        const values = Option.fromIter([Some(payload), Some(1)]).unwrap();

        expect(values).toHaveLength(2);
        expect(Object.is(values[0], payload)).toBe(true);
        expect(values[1]).toBe(1);
    });

    it('returns a None that is independent of the source None', () => {
        const source = None<number>();
        const collected = Option.fromIter([source]);
        const other = Option.fromIter([source]);

        collected.insert([1]);

        expect(optionState(source)).toStrictEqual(none);
        expect(optionState(other)).toStrictEqual(none);
        expect(optionState(None())).toStrictEqual(none);
        expect(optionState(Option.fromIter([source]))).toStrictEqual(none);
    });

    it('keeps its outcome when the sources change later', () => {
        const absent = None<number>();
        const present = Some(1);
        const collectedNone = Option.fromIter([absent]);
        const collectedSome = Option.fromIter([present]);

        absent.insert(5);
        present.take();

        expect(optionState(collectedNone)).toStrictEqual(none);
        expect(optionState(collectedSome)).toStrictEqual(some([1]));
    });
});
