import { describe, expect, it } from 'vitest';
import { Err, None, Ok, Some } from '../src/index';
import type { Option, Result } from '../src/index';
import { rejectionOf } from './support/helpers';
import { liftOption, liftResult } from './support/lift';

const result = (okay: boolean): Result<number, string> =>
    okay ? Ok(1) : Err('x');
const resultUnion = (okay: boolean) => (okay ? Ok(1) : Err('x'));
const option = (present: boolean): Option<number> =>
    present ? Some(1) : None();
const optionUnion = (first: boolean) => (first ? Some(1) : Some('a'));

describe('invalid operands are type errors and throw', () => {
    it.each([true, false])('on Result when Ok is %s', (okay) => {
        // @ts-expect-error a number is not a result
        expect(() => result(okay).and(1)).toThrow();
        // @ts-expect-error a number is not a result
        expect(() => result(okay).or(1)).toThrow();
        // @ts-expect-error an option is not a result
        expect(() => result(okay).and(Some(1))).toThrow();
        // @ts-expect-error an operand is required
        expect(() => result(okay).or()).toThrow();
    });

    it.each([true, false])('on a union of results: %s', (okay) => {
        // @ts-expect-error a number is not a result
        expect(() => resultUnion(okay).and(1)).toThrow();
        // @ts-expect-error a string is not a result
        expect(() => resultUnion(okay).or('x')).toThrow();
        // @ts-expect-error an option is not a result
        expect(() => resultUnion(okay).and(Some(1))).toThrow();
    });

    it.each([true, false])('on Option when Some is %s', (present) => {
        // @ts-expect-error a number is not an option
        expect(() => option(present).and(1)).toThrow();
        // @ts-expect-error null is not an option
        expect(() => option(present).or(null)).toThrow();
        // @ts-expect-error a result is not an option
        expect(() => option(present).xor(Ok(1))).toThrow();
        // @ts-expect-error an array is not an option
        expect(() => option(present).zip([1])).toThrow();
    });

    it.each([true, false])('on a union of options: %s', (first) => {
        // @ts-expect-error a number is not an option
        expect(() => optionUnion(first).and(1)).toThrow();
        // @ts-expect-error a result is not an option
        expect(() => optionUnion(first).or(Ok(1))).toThrow();
        // @ts-expect-error undefined is not an option
        expect(() => optionUnion(first).xor(undefined)).toThrow();
        // @ts-expect-error an object is not an option
        expect(() => optionUnion(first).zip({})).toThrow();
    });
});

describe('invalid operands are type errors and reject', () => {
    it('on AsyncResult', async () => {
        const receiver = liftResult(result(true));
        const rejections = [
            // @ts-expect-error a number is not a result
            await rejectionOf(receiver.and(1)),
            // @ts-expect-error an option is not a result
            await rejectionOf(receiver.or(Some(1))),
            // @ts-expect-error the promise must resolve to a result
            await rejectionOf(receiver.and(Promise.resolve(1)))
        ];

        for (const reason of rejections) expect(reason).toBeInstanceOf(Error);
    });

    it('on AsyncOption', async () => {
        const receiver = liftOption(option(true));
        const rejections = [
            // @ts-expect-error a number is not an option
            await rejectionOf(receiver.and(1)),
            // @ts-expect-error a result is not an option
            await rejectionOf(receiver.or(Ok(1))),
            // @ts-expect-error null is not an option
            await rejectionOf(receiver.xor(null)),
            // @ts-expect-error the promise must resolve to an option
            await rejectionOf(receiver.zip(Promise.resolve(1)))
        ];

        for (const reason of rejections) expect(reason).toBeInstanceOf(Error);
    });

    it('when a promise resolves to something else', async () => {
        // @ts-expect-error the promise must resolve to a result
        const anded = result(true).and(Promise.resolve(1));
        // @ts-expect-error the promise must resolve to an option
        const zipped = option(true).zip(Promise.resolve(1));

        expect(await rejectionOf(Promise.resolve(anded))).toBeInstanceOf(Error);
        expect(await rejectionOf(Promise.resolve(zipped))).toBeInstanceOf(
            Error
        );
    });
});
