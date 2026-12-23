import { AsyncResultImpl } from './async-result';
import { Err, Ok } from './result';
import { ASYNC_START } from './utils';
import { assertFunction } from './utils/guards';
import type { AsyncResult } from './types';

/**
 * Wraps `fn` so a resolved value becomes `Ok(value)` and a throw or rejection
 * becomes `Err(cause)`. Functions with expected failures should return
 * `AsyncResult` instead.
 *
 * `onThrow` receives the cause and the original arguments. Its return value
 * becomes the error, and its exceptions reject the wrapper. Without it, the error
 * type is `unknown`.
 */
export function catchUnwindAsync<T, Args extends unknown[]>(
    fn: (...args: Args) => PromiseLike<T> | T,
    onThrow?: undefined
): (...args: Args) => AsyncResult<T, unknown>;
export function catchUnwindAsync<T, Args extends unknown[], E>(
    fn: (...args: Args) => PromiseLike<T> | T,
    onThrow: (thrown: unknown, ...args: Args) => E
): (...args: Args) => AsyncResult<T, E>;
export function catchUnwindAsync<T, Args extends unknown[], E>(
    fn: (...args: Args) => PromiseLike<T> | T,
    onThrow?: (thrown: unknown, ...args: Args) => E
): (...args: Args) => AsyncResult<T, unknown> {
    assertFunction(fn, "'fn'");

    if (onThrow !== undefined) assertFunction(onThrow, "'onThrow'");

    return function (this: unknown, ...args: Args): AsyncResult<T, unknown> {
        const handleThrown =
            onThrow === undefined
                ? Err
                : (thrown: unknown) => Err(onThrow.call(this, thrown, ...args));

        const result = ASYNC_START.then(() => fn.apply(this, args)).then(
            Ok,
            handleThrown
        );

        return new AsyncResultImpl(result);
    };
}
