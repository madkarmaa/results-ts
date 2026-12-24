import {
    Err,
    Ok,
    type ErrResult,
    type OkResult,
    type Result
} from '../src/index';
import { describe, expectTypeOf, it } from 'vitest';

const make = (value: number): Result<number, string> =>
    value > 0 ? Ok(value) : Err('bad');

describe('Result narrowing', () => {
    // `this is OkResult<T, never>` and `this is ErrResult<never, E>` type the absent
    // payload as never, so a failed check cannot exclude the wider union member.
    it('narrows on a successful isOk and keeps both variants otherwise', () => {
        const value = make(1);
        if (value.isOk()) {
            expectTypeOf(value._isOk).toEqualTypeOf<true>();
            expectTypeOf(value.unwrap).returns.toEqualTypeOf<number>();
            expectTypeOf(value.unwrapErr).returns.toEqualTypeOf<never>();
        } else {
            expectTypeOf(value._isOk).toEqualTypeOf<boolean>();
            expectTypeOf(value.unwrapErr).returns.toEqualTypeOf<string>();
        }
    });

    it('narrows on a successful isErr and keeps both variants otherwise', () => {
        const value = make(1);
        if (value.isErr()) {
            expectTypeOf(value._isOk).toEqualTypeOf<false>();
            expectTypeOf(value.unwrap).returns.toEqualTypeOf<never>();
            expectTypeOf(value.unwrapErr).returns.toEqualTypeOf<string>();
        } else {
            expectTypeOf(value._isOk).toEqualTypeOf<boolean>();
            expectTypeOf(value.unwrap).returns.toEqualTypeOf<number>();
        }
    });

    it('narrows both branches of the _isOk discriminant', () => {
        const value = make(1);
        if (value._isOk)
            expectTypeOf(value).toEqualTypeOf<OkResult<number, string>>();
        else expectTypeOf(value).toEqualTypeOf<ErrResult<number, string>>();
    });

    it('narrows the payload through a type guard', () => {
        const isText = (value: string | number): value is string =>
            typeof value === 'string';
        const value: Result<string | number, string | number> = Ok<
            string | number
        >('x');
        if (value.isOkAnd(isText))
            expectTypeOf(value.unwrap()).toEqualTypeOf<string>();
        const other = make(0).mapErr((e): string | number => e);
        if (other.isErrAnd(isText))
            expectTypeOf(other.unwrapErr()).toEqualTypeOf<string>();
    });

    // A false isOkAnd or isErrAnd is possible on either variant, so neither may be excluded.
    it('does not exclude a variant when isOkAnd is false', () => {
        const value = make(1);
        if (value.isOkAnd((n) => n > 1))
            expectTypeOf(value._isOk).toEqualTypeOf<true>();
        else expectTypeOf(value._isOk).toEqualTypeOf<boolean>();
    });

    it('does not exclude a variant when isErrAnd is false', () => {
        const value = make(1);
        if (value.isErrAnd((e) => e.length > 1))
            expectTypeOf(value._isOk).toEqualTypeOf<false>();
        else expectTypeOf(value._isOk).toEqualTypeOf<boolean>();
    });
});
