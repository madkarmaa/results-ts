import { None, Some, type Option } from '../src/index';
import { describe, expect, it, vi } from 'vitest';
import { plainPayloads } from './support/payloads';

describe('constructing an Option', () => {
    it('exposes the documented _isSome discriminant', () => {
        expect(Some(1)._isSome).toBe(true);
        expect(None()._isSome).toBe(false);
    });

    it('nests an Option instead of collapsing it', () => {
        const inner = None<number>();
        const outer = Some(inner);
        expect(outer.isSome()).toBe(true);
        expect(outer.unwrap()).toBe(inner);
    });

    describe.each(plainPayloads)('Some holding %s', (_name, payload) => {
        it('is Some and unwraps to the identical value', () => {
            expect(Some(payload).isSome()).toBe(true);
            expect(Some(payload).isNone()).toBe(false);
            expect(Some(payload).unwrap()).toBe(payload);
            expect(Some(payload).expect('present')).toBe(payload);
        });

        it('has a string representation', () => {
            expect(Some(payload).toString()).toBeTypeOf('string');
        });

        it('never falls back', () => {
            const fallback = vi.fn((): unknown => 'fallback');
            expect(Some(payload).unwrapOr('fallback')).toBe(payload);
            expect(Some(payload).unwrapOrElse(fallback)).toBe(payload);
            expect(Some(payload).or(Some('fallback')).unwrap()).toBe(payload);
            expect(fallback).not.toHaveBeenCalled();
        });

        it('survives map(id), filter(true), inspect, zip and okOr', () => {
            const option = Some(payload);
            expect(option.map((value) => value).unwrap()).toBe(payload);
            expect(option.filter(() => true).unwrap()).toBe(payload);
            expect(option.inspect(() => undefined).unwrap()).toBe(payload);
            expect(option.zip(Some(1)).unwrap()[0]).toBe(payload);
            expect(option.okOr('missing').unwrap()).toBe(payload);
        });

        it('is yielded once by iter', () => {
            const values = [...Some(payload).iter()];
            expect(values).toHaveLength(1);
            expect(values[0]).toBe(payload);
        });

        it('can be inserted, replaced and taken', () => {
            const option = None<unknown>();
            expect(option.insert(payload)).toBe(payload);
            expect(option.isSome()).toBe(true);
            expect(option.getOrInsert('other')).toBe(payload);
            expect(option.replace('next').unwrap()).toBe(payload);
            expect(option.replace(payload).unwrap()).toBe('next');
            expect(option.take().unwrap()).toBe(payload);
            expect(option.isNone()).toBe(true);
        });
    });
});

describe('Option.match', () => {
    it('calls only the Some handler, once, with the value', () => {
        const onSome = vi.fn((value: number) => `some ${value}`);
        const onNone = vi.fn(() => 'none');
        expect(Some(2).match({ Some: onSome, None: onNone })).toBe('some 2');
        expect(onSome).toHaveBeenCalledExactlyOnceWith(2);
        expect(onNone).not.toHaveBeenCalled();
    });

    it('calls only the None handler, once, without arguments', () => {
        const onSome = vi.fn((value: number) => `some ${value}`);
        const onNone = vi.fn(() => 'none');
        expect(None<number>().match({ Some: onSome, None: onNone })).toBe(
            'none'
        );
        expect(onNone).toHaveBeenCalledExactlyOnceWith();
        expect(onSome).not.toHaveBeenCalled();
    });

    it('returns undefined when the handler returns undefined', () => {
        const option: Option<number> = Some(1);
        expect(
            option.match({ Some: () => undefined, None: () => undefined })
        ).toBeUndefined();
    });
});

describe('Option.iter', () => {
    it('ports the Rust examples', () => {
        expect(Some(4).iter().next().value).toBe(4);
        expect(None<number>().iter().next().done).toBe(true);
    });

    it('chains into other iterables, as in the Rust module docs', () => {
        const collect = (option: Option<number>): number[] => [
            0,
            1,
            ...option.iter(),
            4,
            5
        ];
        expect(collect(Some(42))).toStrictEqual([0, 1, 42, 4, 5]);
        expect(collect(None())).toStrictEqual([0, 1, 4, 5]);
    });

    it('is exhausted after one value while a new iterator starts over', () => {
        const option = Some('a');
        const iterator = option.iter();
        expect(iterator.next()).toMatchObject({ value: 'a', done: false });
        expect(iterator.next().done).toBe(true);
        expect(iterator.next().done).toBe(true);
        expect([...option.iter()]).toStrictEqual(['a']);
    });

    it('yields an array payload as one item', () => {
        expect([...Some([1, 2]).iter()]).toStrictEqual([[1, 2]]);
    });

    it('does not consume the option', () => {
        const option = Some(1);
        expect([...option.iter(), ...option.iter()]).toStrictEqual([1, 1]);
        expect(option.isSome()).toBe(true);
    });
});
