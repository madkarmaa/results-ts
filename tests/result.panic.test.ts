import { Err, Ok, type Result } from '../src/index';
import { describe, expect, it } from 'vitest';
import { errorFrom } from './support/helpers';
import { hostilePayloads } from './support/payloads';

const okOf = (value: number): Result<number, string> => Ok(value);
const errOf = (error: string): Result<number, string> => Err(error);

describe('Result panics', () => {
    it('unwrap returns the value on Ok', () => {
        expect(okOf(2).unwrap()).toBe(2);
        expect(okOf(2).expect('Testing expect')).toBe(2);
    });

    it('unwrapErr returns the error on Err', () => {
        expect(errOf('emergency failure').unwrapErr()).toBe(
            'emergency failure'
        );
        expect(errOf('emergency failure').expectErr('Testing')).toBe(
            'emergency failure'
        );
    });

    it('unwrap on Err throws PanicError with the documented message and the error value', () => {
        const error = errorFrom(() => errOf('emergency failure').unwrap());
        expect(error.name).toBe('PanicError');
        expect(error.message).toBe(
            'called `Result.unwrap()` on an `Err` value: "emergency failure"'
        );
    });

    it('expect on Err throws PanicError with the message followed by the error value', () => {
        const error = errorFrom(() =>
            errOf('emergency failure').expect('Testing expect')
        );
        expect(error.name).toBe('PanicError');
        expect(error.message).toMatch(/^Testing expect: .*emergency failure/);
    });

    it('unwrapErr on Ok throws PanicError with the success value', () => {
        const error = errorFrom(() => okOf(2).unwrapErr());
        expect(error.name).toBe('PanicError');
        expect(error.message).toContain('2');
    });

    it('expectErr on Ok throws PanicError exactly as in the Rust example', () => {
        const error = errorFrom(() => okOf(10).expectErr('Testing expect_err'));
        expect(error.name).toBe('PanicError');
        expect(error.message).toBe('Testing expect_err: 10');
    });

    describe.each(hostilePayloads)('with %s', (_name, payload) => {
        it('unwrap and expect on Err still throw PanicError', () => {
            const failed: Result<unknown, unknown> = Err(payload);
            expect(errorFrom(() => failed.unwrap()).name).toBe('PanicError');
            const expected = errorFrom(() => failed.expect('context'));
            expect(expected.name).toBe('PanicError');
            expect(expected.message).toContain('context');
        });

        it('unwrapErr on Ok still throws PanicError', () => {
            expect(errorFrom(() => Ok(payload).unwrapErr()).name).toBe(
                'PanicError'
            );
        });

        it('expectErr on Ok still throws PanicError', () => {
            const error = errorFrom(() => Ok(payload).expectErr('context'));
            expect(error.name).toBe('PanicError');
            expect(error.message).toContain('context');
        });
    });
});
