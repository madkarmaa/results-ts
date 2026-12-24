import { Err, None, Ok, Some, type Option, type Result } from '../src/index';
import { describe, expect, it, vi } from 'vitest';
import {
    err,
    errorFrom,
    ok,
    optionState,
    resultState,
    some,
    untyped
} from './support/helpers';

const failure = new Error('callback failed');
const fail = (): never => {
    throw failure;
};
const okOf = (value: number): Result<number, string> => Ok(value);
const errOf = (error: string): Result<number, string> => Err(error);

describe('Result.map and Result.mapErr', () => {
    it('map ports the Rust example', () => {
        const parse = (text: string): Result<number, string> =>
            /^\d+$/.test(text) ? Ok(Number(text)) : Err(`bad ${text}`);
        const doubled = ['1', '2', 'x'].map((text) =>
            resultState(parse(text).map((i) => i * 2))
        );
        expect(doubled).toStrictEqual([ok(2), ok(4), err('bad x')]);
    });

    it('mapErr ports the Rust examples', () => {
        const stringify = (code: number): string => `error code: ${code}`;
        const good: Result<number, number> = Ok(2);
        const bad: Result<number, number> = Err(13);
        expect(resultState(good.mapErr(stringify))).toStrictEqual(ok(2));
        expect(resultState(bad.mapErr(stringify))).toStrictEqual(
            err('error code: 13')
        );
    });

    it('call their function once with the payload on the matching variant only', () => {
        const onValue = vi.fn((value: number) => value + 1);
        const onError = vi.fn((error: string) => error.length);
        okOf(1).map(onValue).mapErr(onError);
        expect(onValue).toHaveBeenCalledExactlyOnceWith(1);
        expect(onError).not.toHaveBeenCalled();
        onValue.mockClear();
        errOf('bad').map(onValue).mapErr(onError);
        expect(onValue).not.toHaveBeenCalled();
        expect(onError).toHaveBeenCalledExactlyOnceWith('bad');
    });

    it('do not turn an exception into Err', () => {
        expect(() => okOf(1).map(fail)).toThrow(failure);
        expect(() => errOf('bad').mapErr(fail)).toThrow(failure);
    });
});

describe('Result.inspect and Result.inspectErr', () => {
    it('ports the Rust inspect example', () => {
        const seen: number[] = [];
        const cubed = okOf(4)
            .inspect((x) => void seen.push(x))
            .map((x) => x ** 3);
        expect(cubed.expect('4 should parse')).toBe(64);
        expect(seen).toStrictEqual([4]);
    });

    it('call their function on the matching variant and return the original result', () => {
        const onValue = vi.fn((_value: number) => undefined);
        const onError = vi.fn((_error: string) => undefined);
        const good = okOf(1);
        const bad = errOf('bad');
        expect(good.inspect(onValue)).toBe(good);
        expect(good.inspectErr(onError)).toBe(good);
        expect(onError).not.toHaveBeenCalled();
        expect(bad.inspect(onValue)).toBe(bad);
        expect(bad.inspectErr(onError)).toBe(bad);
        expect(onValue).toHaveBeenCalledExactlyOnceWith(1);
        expect(onError).toHaveBeenCalledExactlyOnceWith('bad');
    });

    it('propagate callback exceptions', () => {
        expect(() => okOf(1).inspect(fail)).toThrow(failure);
        expect(() => errOf('bad').inspectErr(fail)).toThrow(failure);
    });
});

describe('Result.flatten', () => {
    type Nested = Result<Result<string, number>, number>;

    it('ports the Rust examples', () => {
        const cases: ReadonlyArray<readonly [Nested, unknown]> = [
            [Ok(Ok('hello')), ok('hello')],
            [Ok(Err(6)), err(6)],
            [Err(6), err(6)]
        ];
        for (const [nested, expected] of cases)
            expect(resultState(nested.flatten())).toStrictEqual(expected);
        const once = Ok(Ok(Ok('hello'))).flatten();
        expect(resultState(once.unwrap())).toStrictEqual(ok('hello'));
        expect(resultState(once.flatten())).toStrictEqual(ok('hello'));
    });

    it.each([
        ['a number', 1],
        ['undefined', undefined],
        ['null', null],
        ['an Option', Some(1)],
        ['a look-alike object', { _isOk: true }]
    ])('throws FlattenError for Ok holding %s', (_name, payload) => {
        const result = untyped<Nested>(Ok(payload));
        expect(errorFrom(() => result.flatten()).name).toBe('FlattenError');
    });
});

describe('Result.transpose', () => {
    type Fallible = Result<Option<number>, string>;

    it('ports the Rust example and the documented mappings', () => {
        const present: Fallible = Ok(Some(5));
        const absent: Fallible = Ok(None());
        const failed: Fallible = Err('bad');
        expect(resultState(present.transpose().unwrap())).toStrictEqual(ok(5));
        expect(absent.transpose().isNone()).toBe(true);
        expect(resultState(failed.transpose().unwrap())).toStrictEqual(
            err('bad')
        );
        expect(
            optionState(present.transpose().transpose().unwrap())
        ).toStrictEqual(some(5));
    });

    it.each([
        ['a number', 1],
        ['undefined', undefined],
        ['null', null],
        ['a Result', Ok(1)],
        ['a look-alike object', { _isSome: true }]
    ])('throws TransposeError for Ok holding %s', (_name, payload) => {
        const result = untyped<Fallible>(Ok(payload));
        expect(errorFrom(() => result.transpose()).name).toBe('TransposeError');
    });
});
