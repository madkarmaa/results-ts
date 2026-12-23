import {
    Err,
    None,
    Ok,
    Some,
    type AsyncOption,
    type AsyncResult,
    type Option,
    type Result
} from '../src/index';
import { describe, expectTypeOf, it } from 'vitest';

const option = Some(1).mapAsync(async (n) => n);
const result = Ok(1)
    .andThen((n): Result<number, string> => (n > 0 ? Ok(n) : Err('bad')))
    .mapAsync(async (n) => n);

describe('AsyncOption types', () => {
    it('await to an Option and stay async when chained', () => {
        expectTypeOf(option).toEqualTypeOf<AsyncOption<number>>();
        expectTypeOf<Awaited<typeof option>>().toEqualTypeOf<Option<number>>();
        expectTypeOf(option.map(String)).toEqualTypeOf<AsyncOption<string>>();
        expectTypeOf(option.or(None<string>())).toEqualTypeOf<
            AsyncOption<number | string>
        >();
        expectTypeOf(option.zip(Promise.resolve(Some('x')))).toEqualTypeOf<
            AsyncOption<[number, string]>
        >();
        expectTypeOf(option.okOr('e')).toEqualTypeOf<
            AsyncResult<number, string>
        >();
    });

    it('resolve queries and extraction through promises', () => {
        expectTypeOf(option.isSome()).toEqualTypeOf<Promise<boolean>>();
        expectTypeOf(option.unwrap()).toEqualTypeOf<Promise<number>>();
        expectTypeOf(option.toString()).toEqualTypeOf<Promise<string>>();
        expectTypeOf(option.map(async (n) => n).iter()).toEqualTypeOf<
            AsyncIterableIterator<number, undefined, unknown>
        >();
    });

    it('unzip to a pair of async options', () => {
        const pair = Some<[number, string]>([1, 'x']).inspectAsync(
            async () => undefined
        );
        expectTypeOf(pair.unzip()).toEqualTypeOf<
            [AsyncOption<number>, AsyncOption<string>]
        >();
    });

    it('omit the mutation methods', () => {
        expectTypeOf<AsyncOption<number>>().not.toHaveProperty('insert');
        expectTypeOf<AsyncOption<number>>().not.toHaveProperty('getOrInsert');
        expectTypeOf<AsyncOption<number>>().not.toHaveProperty(
            'getOrInsertWith'
        );
        expectTypeOf<AsyncOption<number>>().not.toHaveProperty(
            'getOrInsertWithAsync'
        );
        expectTypeOf<AsyncOption<number>>().not.toHaveProperty('take');
        expectTypeOf<AsyncOption<number>>().not.toHaveProperty('takeIf');
        expectTypeOf<AsyncOption<number>>().not.toHaveProperty('replace');
    });
});

describe('AsyncResult types', () => {
    it('infer the type shown in the async guide', () => {
        expectTypeOf(Ok(1).mapAsync(async (n) => n + 1)).toEqualTypeOf<
            AsyncResult<number, never>
        >();
    });

    it('await to a Result and accumulate error types', () => {
        const wide = Ok(1).andThen((): Result<Date, boolean> => Err(false));
        expectTypeOf<Awaited<typeof result>>().toEqualTypeOf<
            Result<number, string>
        >();
        expectTypeOf(result.and(wide)).toEqualTypeOf<
            AsyncResult<Date, string | boolean>
        >();
        expectTypeOf(result.andThen(() => wide)).toEqualTypeOf<
            AsyncResult<Date, string | boolean>
        >();
        expectTypeOf(result.or(wide)).toEqualTypeOf<
            AsyncResult<number | Date, boolean>
        >();
        expectTypeOf(result.mapErr((e) => e.length)).toEqualTypeOf<
            AsyncResult<number, number>
        >();
        expectTypeOf(result.ok()).toEqualTypeOf<AsyncOption<number>>();
        expectTypeOf(result.err()).toEqualTypeOf<AsyncOption<string>>();
    });

    it('resolve extraction through promises', () => {
        expectTypeOf(result.unwrapOr(null)).toEqualTypeOf<
            Promise<number | null>
        >();
        expectTypeOf(result.unwrapErr).returns.toEqualTypeOf<Promise<string>>();
        expectTypeOf(result.isOkAnd(() => true)).toEqualTypeOf<
            Promise<boolean>
        >();
        expectTypeOf(result.iter()).toEqualTypeOf<
            AsyncIterableIterator<number, undefined, unknown>
        >();
    });
});
