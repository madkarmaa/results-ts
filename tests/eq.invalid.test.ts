import { describe, expect, it } from 'vitest';
import { Err, None, Ok, Some } from '../src/index';
import type { Option, Result } from '../src/index';
import { untyped } from './support/helpers';

type Case = readonly [string, unknown];

const operands: readonly Case[] = [
    ['undefined', undefined],
    ['null', null],
    ['a number', 1],
    ['a string', 'text'],
    ['a plain object', {}],
    ['an array', [1]]
];

const comparators: readonly Case[] = [
    ['null', null],
    ['a number', 1],
    ['a string', 'text'],
    ['a plain object', {}]
];

type Comparator = () => boolean;

describe('Option.eq with invalid arguments', () => {
    it.each<Case>([
        ...operands,
        ['a Result', Ok(1)],
        ['a promise of an option', Promise.resolve(Some(1))]
    ])('throws for %s as the operand', (_label, operand) => {
        const other = untyped<Option<number>>(operand);

        expect(() => Some(1).eq(other)).toThrow();
        expect(() => None<number>().eq(other)).toThrow();
    });

    it.each(comparators)('throws for %s as eq', (_label, value) => {
        const eq = untyped<Comparator>(value);

        expect(() => Some(1).eq(Some(1), eq)).toThrow();
        expect(() => Some(1).eq(None(), eq)).toThrow();
        expect(() => None().eq(None(), eq)).toThrow();
    });

    it('is a type error for operands that are not options', () => {
        // @ts-expect-error a number is not an option
        expect(() => Some(1).eq(1)).toThrow();
        // @ts-expect-error a result is not an option
        expect(() => Some(1).eq(Ok(1))).toThrow();
        // @ts-expect-error a promise is not an option
        expect(() => Some(1).eq(Promise.resolve(Some(1)))).toThrow();
        // @ts-expect-error a string is not a comparison function
        expect(() => Some(1).eq(Some(1), 'eq')).toThrow();
    });
});

describe('Result.eq with invalid arguments', () => {
    it.each<Case>([
        ...operands,
        ['an Option', Some(1)],
        ['a promise of a result', Promise.resolve(Ok(1))]
    ])('throws for %s as the operand', (_label, operand) => {
        const other = untyped<Result<number, number>>(operand);

        expect(() => Ok(1).eq(other)).toThrow();
        expect(() => Err(1).eq(other)).toThrow();
    });

    it.each(comparators)('throws for %s as okEq or errEq', (_label, value) => {
        const eq = untyped<Comparator>(value);

        expect(() => Ok(1).eq(Ok(1), eq)).toThrow();
        expect(() => Err(1).eq(Err(1), undefined, eq)).toThrow();
        expect(() => Ok(1).eq(Err(1), eq)).toThrow();
        expect(() => Ok(1).eq(Ok(1), undefined, eq)).toThrow();
        expect(() => Err(1).eq(Err(1), eq)).toThrow();
    });

    it('is a type error for operands that are not results', () => {
        // @ts-expect-error a number is not a result
        expect(() => Ok(1).eq(1)).toThrow();
        // @ts-expect-error an option is not a result
        expect(() => Ok(1).eq(Some(1))).toThrow();
        // @ts-expect-error a promise is not a result
        expect(() => Ok(1).eq(Promise.resolve(Ok(1)))).toThrow();
        // @ts-expect-error a string is not a comparison function
        expect(() => Ok(1).eq(Ok(1), 'eq')).toThrow();
    });
});
