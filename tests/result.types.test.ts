import {
    Err,
    None,
    Ok,
    type AsyncOption,
    type AsyncResult,
    type ErrResult,
    type OkResult,
    type Option,
    type Result
} from '../src/index';
import { describe, expectTypeOf, it } from 'vitest';

const make = (value: number): Result<number, string> =>
    value > 0 ? Ok(value) : Err('bad');
const result = make(1);

describe('Result types', () => {
    it('types the constructors', () => {
        expectTypeOf(Ok(1)).toEqualTypeOf<Result<number, never>>();
        expectTypeOf(Err('e')).toEqualTypeOf<Result<never, string>>();
        expectTypeOf<Result<number, string>>().toEqualTypeOf<
            OkResult<number, string> | ErrResult<number, string>
        >();
    });

    it('types the transformations', () => {
        const wide: Result<Date, boolean> = Ok(new Date(0));
        expectTypeOf(result.map(String)).toEqualTypeOf<
            Result<string, string>
        >();
        expectTypeOf(result.mapErr((e) => e.length)).toEqualTypeOf<
            Result<number, number>
        >();
        expectTypeOf(result.andThen(() => wide)).toEqualTypeOf<
            Result<Date, string | boolean>
        >();
        expectTypeOf(result.orElse(() => wide)).toEqualTypeOf<
            Result<number | Date, boolean>
        >();
        expectTypeOf(result.ok()).toEqualTypeOf<Option<number>>();
        expectTypeOf(result.err()).toEqualTypeOf<Option<string>>();
        expectTypeOf(result.unwrapOr(null)).toEqualTypeOf<number | null>();
        expectTypeOf(result.unwrapOrElse(() => null)).toEqualTypeOf<
            number | null
        >();
        expectTypeOf(result.unwrapOrElseAsync(async () => null)).toEqualTypeOf<
            Promise<number | null>
        >();
        expectTypeOf(result.iter()).toEqualTypeOf<IterableIterator<number>>();
    });

    it('types the async transformations', () => {
        expectTypeOf(result.mapAsync(async (n) => n > 1)).toEqualTypeOf<
            AsyncResult<boolean, string>
        >();
        expectTypeOf(result.mapErrAsync(async (e) => e.length)).toEqualTypeOf<
            AsyncResult<number, number>
        >();
        expectTypeOf(result.mapAsync(async (n) => n).ok()).toEqualTypeOf<
            AsyncOption<number>
        >();
    });

    it('picks the overload from the operand', () => {
        const operand: Result<Date, boolean> = Ok(new Date(0));
        const wide = operand.map((date) => date);
        const pending = Promise.resolve(wide);
        expectTypeOf(result.and(wide)).toEqualTypeOf<
            Result<Date, string | boolean>
        >();
        expectTypeOf(result.and(pending)).toEqualTypeOf<
            AsyncResult<Date, string | boolean>
        >();
        expectTypeOf(result.or(wide)).toEqualTypeOf<
            Result<number | Date, boolean>
        >();
        expectTypeOf(result.or(pending)).toEqualTypeOf<
            AsyncResult<number | Date, boolean>
        >();
    });

    it('types nested values', () => {
        const nested = Ok(make(1)).mapErr((): boolean => false);
        expectTypeOf(nested.flatten()).toEqualTypeOf<
            Result<number, string | boolean>
        >();
        const fallible = result.map((n) =>
            n > 1 ? None<number>() : None<number>()
        );
        expectTypeOf(fallible.transpose()).toEqualTypeOf<
            Option<Result<number, string>>
        >();
    });
});
