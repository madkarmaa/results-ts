import { describe, expect, expectTypeOf, it } from 'vitest';
import { Err, Ok } from '../src/index';
import type { AsyncResult, Result } from '../src/index';
import { err, ok, resultState } from './support/helpers';

const load = (found: boolean) => (found ? Ok(1) : Err('x'));

const parseUserId = (id: string) => {
    const parsed = parseInt(id, 10);
    if (isNaN(parsed)) return Err({ code: 'INVALID_INPUT' } as const);
    if (parsed <= 0) return Err({ code: 'INVALID_ID', id: parsed } as const);
    return Ok(parsed);
};

type ParseError =
    | { readonly code: 'INVALID_INPUT' }
    | { readonly code: 'INVALID_ID'; readonly id: number };

describe('and on an unannotated union of results', () => {
    it('returns the operand on Ok and the error on Err', () => {
        const combined = load(true).and(Ok('next'));

        expectTypeOf(combined).toExtend<Result<string, string>>();
        expectTypeOf(combined.unwrap()).toEqualTypeOf<string>();
        expect(resultState(combined)).toStrictEqual(ok('next'));
        expect(resultState(load(false).and(Ok('next')))).toStrictEqual(
            err('x')
        );
    });

    it('unites the error types of both sides', () => {
        const combined = load(true).and(Err(404));

        expectTypeOf(combined).toExtend<Result<never, string | number>>();
        expect(combined.unwrapErr()).toBe(404);
        expect(load(false).and(Err(404)).unwrapErr()).toBe('x');
    });

    it('accepts a function that returns several Err types', () => {
        const combined = parseUserId('0').and(Ok(true));

        expectTypeOf(combined).toExtend<Result<boolean, ParseError>>();
        expectTypeOf(combined.unwrapErr().code).toEqualTypeOf<
            'INVALID_INPUT' | 'INVALID_ID'
        >();
        expect(combined.unwrapErr()).toStrictEqual({
            code: 'INVALID_ID',
            id: 0
        });
        expect(parseUserId('a').and(Ok(true)).unwrapErr()).toStrictEqual({
            code: 'INVALID_INPUT'
        });
        expect(parseUserId('7').and(Ok(true)).unwrap()).toBe(true);
    });

    it('accepts a union as the operand', () => {
        const combined = load(true).and(parseUserId('7'));

        expectTypeOf(combined).toExtend<Result<number, string | ParseError>>();
        expectTypeOf(combined.unwrap()).toEqualTypeOf<number>();
        expect(combined.unwrap()).toBe(7);
        expect(load(false).and(parseUserId('7')).unwrapErr()).toBe('x');
        expect(Ok(1).and(load(false)).unwrapErr()).toBe('x');
    });

    it('accepts a promise as the operand', async () => {
        const combined = load(true).and(Promise.resolve(Ok('next')));

        expectTypeOf(combined).toExtend<AsyncResult<string, string>>();
        expect(resultState(await combined)).toStrictEqual(ok('next'));
        expect(
            resultState(await load(false).and(Promise.resolve(Ok('next'))))
        ).toStrictEqual(err('x'));
    });
});

describe('or on an unannotated union of results', () => {
    it('returns the value on Ok and the operand on Err', () => {
        const combined = load(true).or(Ok(true));

        expectTypeOf(combined).toExtend<Result<number | boolean, never>>();
        expectTypeOf(combined.unwrap()).toEqualTypeOf<number | boolean>();
        expect(combined.unwrap()).toBe(1);
        expect(load(false).or(Ok(true)).unwrap()).toBe(true);
    });

    it('replaces the error type with that of the operand', () => {
        const combined = load(false).or(Err(404));

        expectTypeOf(combined).toExtend<Result<number, number>>();
        expectTypeOf(combined.unwrapErr()).toEqualTypeOf<number>();
        expect(resultState(combined)).toStrictEqual(err(404));
        expect(resultState(load(true).or(Err(404)))).toStrictEqual(ok(1));
    });

    it('accepts a function that returns several Err types', () => {
        const combined = parseUserId('a').or(Ok('guest'));

        expectTypeOf(combined).toExtend<Result<number | string, never>>();
        expect(combined.unwrap()).toBe('guest');
        expect(parseUserId('7').or(Ok('guest')).unwrap()).toBe(7);
    });

    it('accepts a union or a promise as the operand', async () => {
        const combined = load(false).or(parseUserId('0'));

        expectTypeOf(combined).toExtend<Result<number, ParseError>>();
        expect(combined.unwrapErr().code).toBe('INVALID_ID');

        const later = load(false).or(Promise.resolve(Ok(2)));
        expectTypeOf(later).toExtend<AsyncResult<number, never>>();
        expect(resultState(await later)).toStrictEqual(ok(2));
    });
});
