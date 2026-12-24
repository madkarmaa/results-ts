import { describe, expect, expectTypeOf, it } from 'vitest';
import { Ok, Some } from '../src/index';
import type { AsyncOption, AsyncResult, Option, Result } from '../src/index';
import { liftOption, liftResult } from './support/lift';

const result = (): Result<number, string> => Ok(1);
const otherResult = (): Result<boolean, Error> => Ok(true);
const option = (): Option<number> => Some(1);
const otherOption = (): Option<boolean> => Some(true);

describe('ordinary receivers keep the documented types', () => {
    it('Result with a sync operand', () => {
        const anded = result().and(otherResult());
        const ored = result().or(otherResult());

        expectTypeOf(anded).toEqualTypeOf<Result<boolean, string | Error>>();
        expectTypeOf(ored).toEqualTypeOf<Result<number | boolean, Error>>();
        expect(anded.unwrap()).toBe(true);
        expect(ored.unwrap()).toBe(1);
    });

    it('Result with a promise operand', async () => {
        const anded = result().and(Promise.resolve(otherResult()));
        const ored = result().or(liftResult(otherResult()));

        expectTypeOf(anded).toEqualTypeOf<
            AsyncResult<boolean, string | Error>
        >();
        expectTypeOf(ored).toEqualTypeOf<
            AsyncResult<number | boolean, Error>
        >();
        expect(await anded.unwrap()).toBe(true);
        expect(await ored.unwrap()).toBe(1);
    });

    it('AsyncResult with sync and promise operands', async () => {
        const receiver = liftResult(result());
        const anded = receiver.and(otherResult());
        const ored = receiver.or(Promise.resolve(otherResult()));

        expectTypeOf(anded).toEqualTypeOf<
            AsyncResult<boolean, string | Error>
        >();
        expectTypeOf(ored).toEqualTypeOf<
            AsyncResult<number | boolean, Error>
        >();
        expect(await anded.unwrap()).toBe(true);
        expect(await ored.unwrap()).toBe(1);
    });

    it('Option with a sync operand', () => {
        const zipped = option().zip(otherOption());
        const anded = option().and(otherOption());
        const ored = option().or(otherOption());
        const xored = option().xor(otherOption());

        expectTypeOf(anded).toEqualTypeOf<Option<boolean>>();
        expectTypeOf(ored).toEqualTypeOf<Option<number | boolean>>();
        expectTypeOf(xored).toEqualTypeOf<Option<number | boolean>>();
        expectTypeOf(zipped).toEqualTypeOf<Option<[number, boolean]>>();
        expect(zipped.unwrap()).toStrictEqual([1, true]);
    });

    it('Option with a promise operand', async () => {
        const later = Promise.resolve(otherOption());
        const zipped = option().zip(later);
        const anded = option().and(later);
        const ored = option().or(later);
        const xored = option().xor(later);

        expectTypeOf(anded).toEqualTypeOf<AsyncOption<boolean>>();
        expectTypeOf(ored).toEqualTypeOf<AsyncOption<number | boolean>>();
        expectTypeOf(xored).toEqualTypeOf<AsyncOption<number | boolean>>();
        expectTypeOf(zipped).toEqualTypeOf<AsyncOption<[number, boolean]>>();
        expect(await zipped.unwrap()).toStrictEqual([1, true]);
    });

    it('AsyncOption with sync and promise operands', async () => {
        const receiver = liftOption(option());
        const zipped = receiver.zip(liftOption(otherOption()));
        const anded = receiver.and(otherOption());
        const ored = receiver.or(Promise.resolve(otherOption()));
        const xored = receiver.xor(otherOption());

        expectTypeOf(anded).toEqualTypeOf<AsyncOption<boolean>>();
        expectTypeOf(ored).toEqualTypeOf<AsyncOption<number | boolean>>();
        expectTypeOf(xored).toEqualTypeOf<AsyncOption<number | boolean>>();
        expectTypeOf(zipped).toEqualTypeOf<AsyncOption<[number, boolean]>>();
        expect(await zipped.unwrap()).toStrictEqual([1, true]);
    });
});
