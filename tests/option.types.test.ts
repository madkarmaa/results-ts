import {
    None,
    Some,
    type AsyncOption,
    type AsyncResult,
    type NoneOption,
    type Option,
    type Result,
    type SomeOption
} from '../src/index';
import { describe, expectTypeOf, it } from 'vitest';

const option: Option<number> = Some(1);

describe('Option types', () => {
    it('types the constructors', () => {
        expectTypeOf(Some(1)).toEqualTypeOf<Option<number>>();
        expectTypeOf(None()).toEqualTypeOf<Option<never>>();
        expectTypeOf(None<string>()).toEqualTypeOf<Option<string>>();
        expectTypeOf<Option<number>>().toEqualTypeOf<
            SomeOption<number> | NoneOption<number>
        >();
    });

    it('types the transformations', () => {
        expectTypeOf(option.map(String)).toEqualTypeOf<Option<string>>();
        expectTypeOf(option.mapAsync(async (n) => `${n}`)).toEqualTypeOf<
            AsyncOption<string>
        >();
        expectTypeOf(option.okOr('e')).toEqualTypeOf<Result<number, string>>();
        expectTypeOf(option.okOrElseAsync(async () => 'e')).toEqualTypeOf<
            AsyncResult<number, string>
        >();
        expectTypeOf(option.orElse(() => Some('x'))).toEqualTypeOf<
            Option<number | string>
        >();
        expectTypeOf(
            option.mapOrElseAsync(
                async () => 0,
                async (n) => n
            )
        ).toEqualTypeOf<Promise<number>>();
        expectTypeOf(option.iter()).toEqualTypeOf<IterableIterator<number>>();
    });

    it('picks the overload from the operand', () => {
        const operand = Some('x');
        const pending = Promise.resolve(operand);
        const either: Option<string> | PromiseLike<Option<string>> =
            Date.now() > 0 ? operand : pending;
        expectTypeOf(option.and(operand)).toEqualTypeOf<Option<string>>();
        expectTypeOf(option.and(pending)).toEqualTypeOf<AsyncOption<string>>();
        expectTypeOf(option.or(pending)).toEqualTypeOf<
            AsyncOption<number | string>
        >();
        expectTypeOf(option.xor(operand)).toEqualTypeOf<
            Option<number | string>
        >();
        expectTypeOf(option.zip(operand)).toEqualTypeOf<
            Option<[number, string]>
        >();
        expectTypeOf(option.zip(pending)).toEqualTypeOf<
            AsyncOption<[number, string]>
        >();
        expectTypeOf(option.and<string>).toBeCallableWith(either);
    });

    it('types nested values', () => {
        expectTypeOf(Some(Some(1)).flatten()).toEqualTypeOf<Option<number>>();
        expectTypeOf(Some<[number, string]>([1, 'a']).unzip()).toEqualTypeOf<
            [Option<number>, Option<string>]
        >();
        expectTypeOf(None<Result<number, string>>().transpose()).toEqualTypeOf<
            Result<Option<number>, string>
        >();
    });

    it('rejects calls that need a nested value', () => {
        expectTypeOf(option.flatten).thisParameter.toEqualTypeOf<
            Option<Option<unknown>>
        >();
        expectTypeOf(option.unwrapOr).parameter(0).toEqualTypeOf<number>();
    });
});

describe('Option narrowing', () => {
    it('narrows both branches of isSome', () => {
        const value: Option<number> = Some(1).map((n) => n);
        if (value.isSome()) expectTypeOf(value._isSome).toEqualTypeOf<true>();
        else expectTypeOf(value._isSome).toEqualTypeOf<false>();
    });

    it('narrows both branches of isNone', () => {
        const value: Option<number> = Some(1).map((n) => n);
        if (value.isNone()) expectTypeOf(value._isSome).toEqualTypeOf<false>();
        else expectTypeOf(value._isSome).toEqualTypeOf<true>();
    });

    it('narrows the payload through a type guard passed to isSomeAnd', () => {
        const isText = (value: string | number): value is string =>
            typeof value === 'string';
        const value: Option<string | number> = Some<string | number>('x');
        if (value.isSomeAnd(isText))
            expectTypeOf(value.unwrap()).toEqualTypeOf<string>();
    });

    // A false isSomeAnd also happens on Some, so the else branch must keep both variants.
    it('does not claim None when isSomeAnd is false', () => {
        const value: Option<number> = Some(0).map((n) => n);
        if (value.isSomeAnd((n) => n > 1))
            expectTypeOf(value._isSome).toEqualTypeOf<true>();
        else expectTypeOf(value._isSome).toEqualTypeOf<boolean>();
    });

    it('keeps isNoneOr a plain boolean', () => {
        expectTypeOf(option.isNoneOr(() => true)).toEqualTypeOf<boolean>();
    });
});
