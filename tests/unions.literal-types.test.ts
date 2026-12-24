import { describe, expect, it } from 'vitest';
import { Err, None, Ok, Some } from '../src/index';
import type { AsyncOption, AsyncResult, Option, Result } from '../src/index';
import { liftOption, liftResult } from './support/lift';

type Letter = 'a' | 'b';

const result = (): Result<number, string> => Ok(1);
const failed = (): Result<number, string> => Err('x');
const option = (): Option<number> => Some(1);
const missing = (): Option<number> => None();

describe('literal types inferred from the target type', () => {
    it('for Result', () => {
        const anded: Result<Letter, string> = result().and(Ok('a'));
        const ored: Result<number | Letter, never> = failed().or(Ok('b'));
        const error: Result<number, Letter> = failed().or(Err('a'));

        expect(anded.unwrap()).toBe('a');
        expect(ored.unwrap()).toBe('b');
        expect(error.unwrapErr()).toBe('a');
    });

    it('for Option', () => {
        const anded: Option<Letter> = option().and(Some('a'));
        const ored: Option<number | Letter> = missing().or(Some('b'));
        const xored: Option<number | Letter> = missing().xor(Some('b'));
        const zipped: Option<[number, Letter]> = option().zip(Some('a'));

        expect(anded.unwrap()).toBe('a');
        expect(ored.unwrap()).toBe('b');
        expect(xored.unwrap()).toBe('b');
        expect(zipped.unwrap()).toStrictEqual([1, 'a']);
    });

    it('for AsyncResult', async () => {
        const receiver = liftResult(result());
        const failure = liftResult(failed());
        const anded: AsyncResult<Letter, string> = receiver.and(Ok('a'));
        const ored: AsyncResult<number | Letter, never> = failure.or(Ok('b'));

        expect(await anded.unwrap()).toBe('a');
        expect(await ored.unwrap()).toBe('b');
    });

    it('for AsyncOption', async () => {
        const some = liftOption(option());
        const none = liftOption(missing());
        const anded: AsyncOption<Letter> = some.and(Some('a'));
        const ored: AsyncOption<number | Letter> = none.or(Some('b'));
        const xored: AsyncOption<number | Letter> = none.xor(Some('b'));
        const zipped: AsyncOption<[number, Letter]> = some.zip(Some('a'));

        expect(await anded.unwrap()).toBe('a');
        expect(await ored.unwrap()).toBe('b');
        expect(await xored.unwrap()).toBe('b');
        expect(await zipped.unwrap()).toStrictEqual([1, 'a']);
    });
});
