import { FlattenError, PanicError, TransposeError } from './errors';
import {
    ASYNC_START,
    isOptionOperand,
    isResultOperand,
    resolveResultOperand
} from './utils';
import { assertFunction, describePayload } from './utils/guards';
import { AsyncResultImpl } from './async-result';
import { Some, None } from './option';
import { ResultCore } from './result-core';
import type { AsyncResult, Option, Result, ResultMethods } from './types';

export type { ErrResult, OkResult, Result } from './types';

function combineAsync<T, E, U, F, R, G>(
    current: Result<T, E>,
    other: PromiseLike<Result<U, F>>,
    combine: (current: Result<T, E>, other: Result<U, F>) => Result<R, G>
): AsyncResult<R, G> {
    return new AsyncResultImpl(
        resolveResultOperand(other).then((other) => combine(current, other))
    );
}

interface ResultImpl<T, E> extends ResultCore<T, E> {}

class ResultImpl<T, E> implements ResultMethods<T, E> {
    // `#ok` decides whether the payload is a `T` or an `E`. Storing them inline
    // avoids allocating a tagged object per Result.
    readonly #ok: boolean;
    readonly #state: T | E;

    static name = 'Result';
    constructor(ok: boolean, state: T | E) {
        this.#ok = ok;
        this.#state = state;
    }

    get _isOk(): boolean {
        return this.#ok;
    }

    unwrap(): T {
        const state = this.#state;
        if (this.#ok) return state as T;
        throw new PanicError(
            `called \`Result.unwrap()\` on an \`Err\` value: ${describePayload(state)}`,
            {
                cause: state
            }
        );
    }

    unwrapErr(): E {
        const state = this.#state;
        if (!this.#ok) return state as E;
        throw new PanicError(
            `called \`Result.unwrapErr()\` on an \`Ok\` value: ${describePayload(state)}`,
            { cause: state }
        );
    }

    ok(): Option<T> {
        return this.#ok ? Some(this.unwrap()) : None();
    }

    err(): Option<E> {
        return this.#ok ? None() : Some(this.unwrapErr());
    }

    map<U>(f: (val: T) => U): Result<U, E> {
        assertFunction(f);
        if (this.#ok) return Ok(f(this.unwrap()));

        // Reuse Err. It contains no success value of the old type.
        return this as unknown as ResultImpl<U, E>;
    }

    mapAsync<U>(f: (val: T) => PromiseLike<U>): AsyncResult<U, E> {
        assertFunction(f);
        if (!this.#ok)
            return new AsyncResultImpl(Promise.resolve(Err(this.unwrapErr())));

        const value = this.unwrap();
        return new AsyncResultImpl(ASYNC_START.then(() => f(value)).then(Ok));
    }

    mapErr<F>(f: (err: E) => F): Result<T, F> {
        assertFunction(f);
        if (!this.#ok) return Err(f(this.unwrapErr()));

        // Reuse Ok. It contains no error value of the old type.
        return this as unknown as ResultImpl<T, F>;
    }

    mapErrAsync<F>(f: (err: E) => PromiseLike<F>): AsyncResult<T, F> {
        assertFunction(f);
        if (this.#ok)
            return new AsyncResultImpl(Promise.resolve(Ok(this.unwrap())));

        const error = this.unwrapErr();
        return new AsyncResultImpl(ASYNC_START.then(() => f(error)).then(Err));
    }

    inspect(f: (val: T) => void): Result<T, E> {
        assertFunction(f);
        if (this.#ok) f(this.unwrap());
        return this;
    }

    inspectAsync(f: (val: T) => PromiseLike<void>): AsyncResult<T, E> {
        assertFunction(f);
        if (!this.#ok) return new AsyncResultImpl(Promise.resolve(this));

        const value = this.unwrap();
        return new AsyncResultImpl(
            ASYNC_START.then(() => f(value)).then(() => this)
        );
    }

    inspectErr(f: (err: E) => void): Result<T, E> {
        assertFunction(f);
        if (!this.#ok) f(this.unwrapErr());
        return this;
    }

    inspectErrAsync(f: (err: E) => PromiseLike<void>): AsyncResult<T, E> {
        assertFunction(f);
        if (this.#ok) return new AsyncResultImpl(Promise.resolve(this));

        const error = this.unwrapErr();
        return new AsyncResultImpl(
            ASYNC_START.then(() => f(error)).then(() => this)
        );
    }

    and<U, E2>(res: Result<U, E2>): Result<U, E | E2>;
    and<U, E2>(res: PromiseLike<Result<U, E2>>): AsyncResult<U, E | E2>;
    and<U, E2>(
        res: Result<U, E2> | PromiseLike<Result<U, E2>>
    ): Result<U, E | E2> | AsyncResult<U, E | E2>;
    and<U, E2>(
        res: Result<U, E2> | PromiseLike<Result<U, E2>>
    ): Result<U, E | E2> | AsyncResult<U, E | E2> {
        if (!isResultOperand(res))
            return combineAsync(this, res, (current, other) =>
                current.and(other)
            );

        return this.#ok ? res : (this as unknown as ResultImpl<U, E | E2>);
    }

    andThen<U, F>(f: (val: T) => Result<U, F>): Result<U, E | F> {
        assertFunction(f);
        if (this.#ok) return f(this.unwrap());

        // Reuse Err. It contains no success value of the old type.
        return this as unknown as ResultImpl<U, E | F>;
    }

    andThenAsync<U, F>(
        f: (val: T) => PromiseLike<Result<U, F>>
    ): AsyncResult<U, E | F> {
        assertFunction(f);
        if (!this.#ok)
            return new AsyncResultImpl(Promise.resolve(Err(this.unwrapErr())));

        const value = this.unwrap();
        return new AsyncResultImpl(ASYNC_START.then(() => f(value)));
    }

    or<T2, F>(res: Result<T2, F>): Result<T | T2, F>;
    or<T2, F>(res: PromiseLike<Result<T2, F>>): AsyncResult<T | T2, F>;
    or<T2, F>(
        res: Result<T2, F> | PromiseLike<Result<T2, F>>
    ): Result<T | T2, F> | AsyncResult<T | T2, F>;
    or<T2, F>(
        res: Result<T2, F> | PromiseLike<Result<T2, F>>
    ): Result<T | T2, F> | AsyncResult<T | T2, F> {
        if (!isResultOperand(res))
            return combineAsync(this, res, (current, other) =>
                current.or(other)
            );

        return this.#ok ? (this as unknown as ResultImpl<T | T2, F>) : res;
    }

    orElse<T2, F>(f: (err: E) => Result<T2, F>): Result<T | T2, F> {
        assertFunction(f);
        if (!this.#ok) return f(this.unwrapErr());

        // Reuse Ok. It contains no error value of the old type.
        return this as unknown as ResultImpl<T | T2, F>;
    }

    orElseAsync<T2, F>(
        f: (err: E) => PromiseLike<Result<T2, F>>
    ): AsyncResult<T | T2, F> {
        assertFunction(f);
        if (this.#ok)
            return new AsyncResultImpl(Promise.resolve(Ok(this.unwrap())));

        const error = this.unwrapErr();
        return new AsyncResultImpl(ASYNC_START.then(() => f(error)));
    }

    flatten<U, F>(this: ResultImpl<Result<U, F>, E>): Result<U, E | F> {
        if (!this.#ok) return Err(this.unwrapErr());

        const inner = this.unwrap();
        if (!isResultOperand(inner))
            throw new FlattenError(
                'flatten can only be called on Result<Result<T, E>, E>'
            );

        return inner;
    }

    transpose<T, E>(this: ResultImpl<Option<T>, E>): Option<Result<T, E>> {
        if (!this.#ok) return Some(Err(this.unwrapErr()));

        const inner = this.unwrap();
        if (!isOptionOperand(inner))
            throw new TransposeError(
                'transpose can only be called on Result<Option<T>, E>'
            );

        return inner.isSome() ? Some(Ok(inner.unwrap())) : None();
    }
}

// Share the core methods without `extends`. V8 constructs derived classes
// measurably slower, and these constructors run on every chained call.
Object.setPrototypeOf(ResultImpl.prototype, ResultCore.prototype);

/**
 * Contains the success value.
 *
 * @param value - The value to wrap in a successful result.
 * @returns A `Result` representing a successful outcome.
 */
export function Ok<T>(value: T): Result<T, never> {
    return new ResultImpl<T, never>(true, value);
}

/**
 * Contains the error value.
 *
 * @param error - The error to wrap in a failed result.
 * @returns A `Result` representing a failed outcome.
 */
export function Err<E>(error: E): Result<never, E> {
    return new ResultImpl<never, E>(false, error);
}

/**
 * Wraps `fn` so a return value becomes `Ok(value)` and a thrown value becomes `Err(thrown)`.
 * Use this to adapt functions that throw. Functions with expected failures should return `Result`.
 *
 * Without `onThrow`, the error type is `unknown`. With `onThrow`, its return value
 * becomes the error. The handler receives the thrown value and the original arguments.
 * Exceptions from `onThrow` propagate to the caller.
 *
 * @param fn - The throwing function to wrap.
 * @param onThrow - Optional handler invoked when `fn` throws; its return value becomes the `Err` payload.
 * @returns A function that captures exceptions from `fn` in a `Result`.
 */
export function catchUnwind<T, Args extends unknown[]>(
    fn: (...args: Args) => T,
    onThrow?: undefined
): (...args: Args) => Result<T, unknown>;
export function catchUnwind<T, Args extends unknown[], E>(
    fn: (...args: Args) => T,
    onThrow: (thrown: unknown, ...args: Args) => E
): (...args: Args) => Result<T, E>;
export function catchUnwind<T, Args extends unknown[], E>(
    fn: (...args: Args) => T,
    onThrow?: (thrown: unknown, ...args: Args) => E
): (...args: Args) => Result<T, unknown> {
    assertFunction(fn, "'fn'");

    if (onThrow !== undefined) assertFunction(onThrow, "'onThrow'");

    return function (this: unknown, ...args: Args): Result<T, unknown> {
        try {
            return Ok(fn.apply(this, args));
        } catch (thrown) {
            const error =
                onThrow === undefined
                    ? thrown
                    : onThrow.call(this, thrown, ...args);
            return Err(error);
        }
    };
}
