import { describe, expect, expectTypeOf, it } from 'vitest';
import { Err, None, Ok, Some } from '../src/index';
import type { AsyncOption, AsyncResult, Option, Result } from '../src/index';
import { rejectionOf } from './support/helpers';
import { legacy } from './support/legacy';
import { liftOption, liftResult } from './support/lift';

const option = (): Option<number> => Some(1);
const missing = (): Option<number> => None();
const result = (): Result<number, string> => Ok(1);
const failed = (): Result<number, string> => Err('x');

describe('an operand from an untyped function', () => {
    it('is accepted by Option', () => {
        const anded: Option<boolean> = option().and(legacy(Some(true)));
        const ored: Option<number> = missing().or(legacy(Some(2)));
        const xored: Option<number> = missing().xor(legacy(Some(3)));
        const zipped: Option<[number, boolean]> = option().zip(
            legacy(Some(true))
        );

        expect(anded.unwrap()).toBe(true);
        expect(ored.unwrap()).toBe(2);
        expect(xored.unwrap()).toBe(3);
        expect(zipped.unwrap()).toStrictEqual([1, true]);
    });

    it('is accepted by AsyncOption', async () => {
        const some = liftOption(option());
        const none = liftOption(missing());
        const anded: AsyncOption<boolean> = some.and(legacy(Some(true)));
        const ored: AsyncOption<number> = none.or(legacy(Some(2)));
        const xored: AsyncOption<number> = none.xor(
            legacy(Promise.resolve(Some(3)))
        );
        const zipped: AsyncOption<[number, boolean]> = some.zip(
            legacy(Some(true))
        );

        expect(await anded.unwrap()).toBe(true);
        expect(await ored.unwrap()).toBe(2);
        expect(await xored.unwrap()).toBe(3);
        expect(await zipped.unwrap()).toStrictEqual([1, true]);
    });

    it('is accepted by Result', () => {
        const anded: Result<boolean, string> = result().and(legacy(Ok(true)));
        const ored: Result<number, Error> = failed().or(legacy(Ok(2)));

        expect(anded.unwrap()).toBe(true);
        expect(ored.unwrap()).toBe(2);
    });

    it('is accepted by AsyncResult', async () => {
        const okay = liftResult(result());
        const failure = liftResult(failed());
        const anded: AsyncResult<boolean, string> = okay.and(legacy(Ok(true)));
        const ored: AsyncResult<number, Error> = failure.or(
            legacy(Promise.resolve(Ok(2)))
        );

        expect(await anded.unwrap()).toBe(true);
        expect(await ored.unwrap()).toBe(2);
    });

    it('does not make the result untyped', () => {
        const ored = option().or(legacy(Some(2)));
        const anded = result().and(legacy(Ok(true)));

        expectTypeOf(ored).not.toBeAny();
        expectTypeOf(anded).not.toBeAny();
        expect(ored.isSome()).toBe(true);
        expect(anded.isOk()).toBe(true);
    });

    it('is still checked at runtime', async () => {
        expect(() => option().or(legacy(1))).toThrow();
        expect(() => option().zip(legacy(Ok(1)))).toThrow();
        expect(() => result().and(legacy(null))).toThrow();
        expect(
            await rejectionOf(liftOption(option()).xor(legacy(1)))
        ).toBeInstanceOf(Error);
        expect(
            await rejectionOf(liftResult(result()).or(legacy(Some(1))))
        ).toBeInstanceOf(Error);
    });
});
