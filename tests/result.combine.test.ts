import { Err, Ok, type Result } from '../src/index';
import { describe, expect, it, vi } from 'vitest';
import { err, ok, resultState } from './support/helpers';

type R = Result<number, string>;
const okOf = (value: number): R => Ok(value);
const errOf = (error: string): R => Err(error);

describe('Result.and and Result.or', () => {
    it('and ports the Rust examples', () => {
        expect(resultState(okOf(2).and(Err('late error')))).toStrictEqual(
            err('late error')
        );
        expect(resultState(errOf('early error').and(Ok('foo')))).toStrictEqual(
            err('early error')
        );
        expect(
            resultState(errOf('not a 2').and(Err('late error')))
        ).toStrictEqual(err('not a 2'));
        expect(resultState(okOf(2).and(Ok('different')))).toStrictEqual(
            ok('different')
        );
    });

    it('or ports the Rust examples', () => {
        expect(resultState(okOf(2).or(Err('late error')))).toStrictEqual(ok(2));
        expect(resultState(errOf('early error').or(Ok(2)))).toStrictEqual(
            ok(2)
        );
        expect(
            resultState(errOf('not a 2').or(Err('late error')))
        ).toStrictEqual(err('late error'));
        expect(resultState(okOf(2).or(Ok(100)))).toStrictEqual(ok(2));
    });

    it('return the operand itself when it is selected', () => {
        const operand = okOf(5);
        expect(okOf(1).and(operand)).toBe(operand);
        expect(errOf('bad').or(operand)).toBe(operand);
    });
});

describe('Result.andThen and Result.orElse', () => {
    it('andThen ports the Rust examples', () => {
        const squareToString = (x: number): Result<string, string> =>
            x * x > 4_294_967_295 ? Err('overflowed') : Ok(String(x * x));
        expect(resultState(okOf(2).andThen(squareToString))).toStrictEqual(
            ok('4')
        );
        expect(
            resultState(okOf(1_000_000).andThen(squareToString))
        ).toStrictEqual(err('overflowed'));
        expect(
            resultState(errOf('not a number').andThen(squareToString))
        ).toStrictEqual(err('not a number'));
    });

    it('orElse ports the Rust examples', () => {
        const sq = (x: number): Result<number, number> => Ok(x * x);
        const fail = (x: number): Result<number, number> => Err(x);
        const two: Result<number, number> = Ok(2);
        const three: Result<number, number> = Err(3);
        expect(resultState(two.orElse(sq).orElse(sq))).toStrictEqual(ok(2));
        expect(resultState(two.orElse(fail).orElse(sq))).toStrictEqual(ok(2));
        expect(resultState(three.orElse(sq).orElse(fail))).toStrictEqual(ok(9));
        expect(resultState(three.orElse(fail).orElse(fail))).toStrictEqual(
            err(3)
        );
    });

    it('call their function once with the payload on the matching variant only', () => {
        const next = vi.fn((value: number): R => Ok(value + 1));
        const recover = vi.fn((error: string): R => Ok(error.length));
        expect(
            resultState(okOf(1).andThen(next).orElse(recover))
        ).toStrictEqual(ok(2));
        expect(next).toHaveBeenCalledExactlyOnceWith(1);
        expect(recover).not.toHaveBeenCalled();
        next.mockClear();
        expect(
            resultState(errOf('bad').andThen(next).orElse(recover))
        ).toStrictEqual(ok(3));
        expect(next).not.toHaveBeenCalled();
        expect(recover).toHaveBeenCalledExactlyOnceWith('bad');
    });
});
