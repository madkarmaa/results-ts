import { describe, expect, it } from 'vitest';
import { Err, None, Ok, Some } from '../src/index';
import type { AsyncOption, AsyncResult, Option, Result } from '../src/index';
import { liftOption, liftResult } from './support/lift';

type MaybeOption<T> = Option<T> | AsyncOption<T>;
type MaybeResult<T, E> = Result<T, E> | AsyncResult<T, E>;
type OptionLike = Option<string> | PromiseLike<Option<string>>;
type ResultLike = Result<string, Error> | PromiseLike<Result<string, Error>>;

const option = (): Option<number> => Some(1);
const missing = (): Option<number> => None();
const result = (): Result<number, string> => Ok(1);
const failed = (): Result<number, string> => Err('x');

const and = <X extends OptionLike>(x: X): MaybeOption<string> =>
    option().and(x);
const or = <X extends OptionLike>(x: X): MaybeOption<number | string> =>
    missing().or(x);
const xor = <X extends OptionLike>(x: X): MaybeOption<number | string> =>
    missing().xor(x);
const zip = <X extends OptionLike>(x: X): MaybeOption<[number, string]> =>
    option().zip(x);

const andResult = <X extends ResultLike>(
    x: X
): MaybeResult<string, string | Error> => result().and(x);
const orResult = <X extends ResultLike>(
    x: X
): MaybeResult<number | string, Error> => failed().or(x);

const andAsync = <X extends OptionLike>(x: X): AsyncOption<string> =>
    liftOption(option()).and(x);
const orAsync = <X extends OptionLike>(x: X): AsyncOption<number | string> =>
    liftOption(missing()).or(x);
const xorAsync = <X extends OptionLike>(x: X): AsyncOption<number | string> =>
    liftOption(missing()).xor(x);
const zipAsync = <X extends OptionLike>(x: X): AsyncOption<[number, string]> =>
    liftOption(option()).zip(x);
const andResultAsync = <X extends ResultLike>(
    x: X
): AsyncResult<string, string | Error> => liftResult(result()).and(x);
const orResultAsync = <X extends ResultLike>(
    x: X
): AsyncResult<number | string, Error> => liftResult(failed()).or(x);

describe.each([true, false])('a generic operand, sync %s', (sync) => {
    const some = sync ? Some('a') : Promise.resolve(Some('a'));
    const okay = sync ? Ok('a') : Promise.resolve(Ok('a'));

    it('works on Option', async () => {
        for (const combined of [and(some), or(some), xor(some)]) {
            expect('then' in combined).toBe(!sync);
            expect((await combined).unwrap()).toBe('a');
        }
        expect('then' in zip(some)).toBe(!sync);
        expect((await zip(some)).unwrap()).toStrictEqual([1, 'a']);
    });

    it('works on Result', async () => {
        for (const combined of [andResult(okay), orResult(okay)]) {
            expect('then' in combined).toBe(!sync);
            expect((await combined).unwrap()).toBe('a');
        }
    });

    it('works on AsyncOption', async () => {
        expect(await andAsync(some).unwrap()).toBe('a');
        expect(await orAsync(some).unwrap()).toBe('a');
        expect(await xorAsync(some).unwrap()).toBe('a');
        expect(await zipAsync(some).unwrap()).toStrictEqual([1, 'a']);
    });

    it('works on AsyncResult', async () => {
        expect(await andResultAsync(okay).unwrap()).toBe('a');
        expect(await orResultAsync(okay).unwrap()).toBe('a');
    });
});
