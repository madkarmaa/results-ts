import { describe, expect, it } from 'vitest';
import { None, Ok, Option, Result, Some } from '../src/index';
import { untyped } from './support/helpers';
import { liftOption, liftResult } from './support/lift';

type Case = readonly [string, unknown];

const neither: readonly Case[] = [
    ['a number', 1],
    ['a string', 'text'],
    ['null', null],
    ['undefined', undefined],
    ['a plain object', {}],
    ['an array', []],
    ['a function', () => Some(1)]
];

const sources: readonly Case[] = [
    ['undefined', undefined],
    ['null', null],
    ['a number', 1],
    ['a plain object', {}]
];

describe('Option.fromIter with invalid input', () => {
    it.each<Case>([
        ...neither,
        ['a Result', Ok(1)],
        ['a promise of an option', Promise.resolve(Some(1))],
        ['an AsyncOption', liftOption(Some(1))]
    ])('throws for %s as an item', (_label, item) => {
        const items = [Some(1), untyped<Option<number>>(item)];

        expect(() => Option.fromIter(items)).toThrow();
    });

    it.each(sources)('throws for %s as the iterable', (_label, source) => {
        expect(() =>
            Option.fromIter(untyped<Iterable<Option<number>>>(source))
        ).toThrow();
    });

    it('is a type error for items that are not options', () => {
        // @ts-expect-error numbers are not options
        expect(() => Option.fromIter([1])).toThrow();
        // @ts-expect-error results are not options
        expect(() => Option.fromIter([Ok(1)])).toThrow();
        // @ts-expect-error promises must be awaited first
        expect(() => Option.fromIter([Promise.resolve(None())])).toThrow();
    });
});

describe('Result.fromIter with invalid input', () => {
    it.each<Case>([
        ...neither,
        ['an Option', Some(1)],
        ['a promise of a result', Promise.resolve(Ok(1))],
        ['an AsyncResult', liftResult(Ok(1))]
    ])('throws for %s as an item', (_label, item) => {
        const items = [Ok(1), untyped<Result<number, never>>(item)];

        expect(() => Result.fromIter(items)).toThrow();
    });

    it.each(sources)('throws for %s as the iterable', (_label, source) => {
        expect(() =>
            Result.fromIter(untyped<Iterable<Result<number, string>>>(source))
        ).toThrow();
    });

    it('is a type error for items that are not results', () => {
        // @ts-expect-error numbers are not results
        expect(() => Result.fromIter([1])).toThrow();
        // @ts-expect-error options are not results
        expect(() => Result.fromIter([Some(1)])).toThrow();
        // @ts-expect-error promises must be awaited first
        expect(() => Result.fromIter([Promise.resolve(Ok(1))])).toThrow();
    });
});
