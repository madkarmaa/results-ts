import type { AndResult, NotAny, OrResult, ResultOperand } from './operands';
import type { AsyncOption } from './async-option';
import type { Option, Result } from '../companions';

/**
 * An awaitable `Result<T, E>` with chainable methods.
 *
 * `and` and `or` accept sync or promise-like operands. Async operands resolve
 * concurrently with the receiver. Either rejection propagates.
 *
 * Methods that throw on `Result` reject on `AsyncResult`.
 */
export interface AsyncResult<T, E> extends PromiseLike<Result<T, E>> {
    /**
     * Returns the result's string form. Implicit conversion does not await it, so
     * call `await result.toString()`.
     */
    toString(): Promise<string>;

    /**
     * Returns `true` if the result is `Ok`.
     */
    isOk(): Promise<boolean>;

    /**
     * Returns `true` if the result is `Ok` and `f` returns `true` for its value.
     */
    isOkAnd(f: (val: T) => boolean): Promise<boolean>;

    /**
     * Returns `true` if the result is `Err`.
     */
    isErr(): Promise<boolean>;

    /**
     * Returns `true` if the result is `Err` and `f` returns `true` for its error.
     */
    isErrAnd(f: (err: E) => boolean): Promise<boolean>;

    /**
     * Converts `Ok(value)` to `Some(value)` and `Err` to `None`.
     */
    ok(): AsyncOption<T>;

    /**
     * Converts `Err(error)` to `Some(error)` and `Ok` to `None`.
     */
    err(): AsyncOption<E>;

    /**
     * Applies `f` to the `Ok` value.
     */
    map<U>(f: (val: T) => U): AsyncResult<U, E>;

    /**
     * Async version of `map`.
     */
    mapAsync<U>(f: (val: T) => PromiseLike<U>): AsyncResult<U, E>;

    /**
     * Calls `f` with the `Ok` value, or returns `fallback` on `Err`.
     *
     * Use `mapOrElse` to compute the fallback only on `Err`.
     */
    mapOr<U>(fallback: U, f: (val: T) => U): Promise<U>;

    /**
     * Calls `f` with the `Ok` value, or `fallbackFn` with the error.
     */
    mapOrElse<U>(fallbackFn: (err: E) => U, f: (val: T) => U): Promise<U>;

    /**
     * Async version of `mapOrElse`.
     */
    mapOrElseAsync<U>(
        fallbackFn: (err: E) => PromiseLike<U>,
        f: (val: T) => PromiseLike<U>
    ): Promise<U>;

    /**
     * Applies `f` to the error.
     */
    mapErr<F>(f: (err: E) => F): AsyncResult<T, F>;

    /**
     * Async version of `mapErr`.
     */
    mapErrAsync<F>(f: (err: E) => PromiseLike<F>): AsyncResult<T, F>;

    /**
     * Calls `f` with the `Ok` value and returns the original result.
     */
    inspect(f: (val: T) => void): AsyncResult<T, E>;

    /**
     * Async version of `inspect`.
     */
    inspectAsync(f: (val: T) => PromiseLike<void>): AsyncResult<T, E>;

    /**
     * Calls `f` with the error and returns the original result.
     */
    inspectErr(f: (err: E) => void): AsyncResult<T, E>;

    /**
     * Async version of `inspectErr`.
     */
    inspectErrAsync(f: (err: E) => PromiseLike<void>): AsyncResult<T, E>;

    /**
     * Returns an async iterator that yields the `Ok` value once, or nothing for `Err`.
     * It awaits a promise-like payload. Source and payload rejections propagate.
     */
    iter(): AsyncIterableIterator<Awaited<T>, undefined, unknown>;

    /**
     * Same as `iter`, for `for await...of`.
     */
    [Symbol.asyncIterator](): AsyncIterableIterator<
        Awaited<T>,
        undefined,
        unknown
    >;

    /**
     * Returns `true` if both results are `Ok` with equal values, or both are `Err` with equal errors.
     *
     * Compares values and errors as `Result.eq` does.
     */
    eq<T2, E2>(
        other: Result<T2, E2> | PromiseLike<Result<T2, E2>>,
        okEq?: (a: T, b: T2) => boolean,
        errEq?: (a: E, b: E2) => boolean
    ): Promise<boolean>;

    /**
     * Returns the `Ok` value.
     *
     * @throws `PanicError` with `msg` and the error value on `Err`.
     */
    expect(msg: string): Promise<T>;

    /**
     * Returns the `Ok` value.
     *
     * @throws `PanicError` with the error value on `Err`.
     */
    unwrap(): Promise<T>;

    /**
     * Returns the error.
     *
     * @throws `PanicError` with `msg` and the success value on `Ok`.
     */
    expectErr(msg: string): Promise<E>;

    /**
     * Returns the error.
     *
     * @throws `PanicError` with the success value on `Ok`.
     */
    unwrapErr(): Promise<E>;

    /**
     * Returns `res` if the result is `Ok`, otherwise the original `Err`.
     *
     * Use `andThen` to compute `res` only on `Ok`.
     */
    and<U, E2>(res: Result<U, E2>): AsyncResult<U, E | E2>;
    and<U, E2>(res: PromiseLike<Result<U, E2>>): AsyncResult<U, E | E2>;
    and<Self extends ResultOperand, Other extends ResultOperand>(
        this: Self,
        res: NotAny<Other>
    ): AndResult<Self, Other>;
    and<U, E2>(
        res: Result<U, E2> | PromiseLike<Result<U, E2>>
    ): AsyncResult<U, E | E2>;

    /**
     * Calls `f` with the `Ok` value, or returns the original `Err`.
     */
    andThen<U, F>(f: (val: T) => Result<U, F>): AsyncResult<U, E | F>;

    /**
     * Async version of `andThen`.
     */
    andThenAsync<U, F>(
        f: (val: T) => PromiseLike<Result<U, F>>
    ): AsyncResult<U, E | F>;

    /**
     * Returns the result if it is `Ok`, otherwise `res`.
     *
     * Use `orElse` to compute `res` only on `Err`.
     */
    or<T2, F>(res: Result<T2, F>): AsyncResult<T | T2, F>;
    or<T2, F>(res: PromiseLike<Result<T2, F>>): AsyncResult<T | T2, F>;
    or<Self extends ResultOperand, Other extends ResultOperand>(
        this: Self,
        res: NotAny<Other>
    ): OrResult<Self, Other>;
    or<T2, F>(
        res: Result<T2, F> | PromiseLike<Result<T2, F>>
    ): AsyncResult<T | T2, F>;

    /**
     * Returns the result if it is `Ok`, otherwise calls `f` with the error.
     */
    orElse<T2, F>(f: (err: E) => Result<T2, F>): AsyncResult<T | T2, F>;

    /**
     * Async version of `orElse`.
     */
    orElseAsync<T2, F>(
        f: (err: E) => PromiseLike<Result<T2, F>>
    ): AsyncResult<T | T2, F>;

    /**
     * Returns the `Ok` value, or `fallback` on `Err`.
     *
     * Use `unwrapOrElse` to compute the fallback only on `Err`.
     */
    unwrapOr<T2>(fallback: T2): Promise<T | T2>;

    /**
     * Returns the `Ok` value, or calls `f` with the error.
     */
    unwrapOrElse<T2>(f: (err: E) => T2): Promise<T | T2>;

    /**
     * Async version of `unwrapOrElse`.
     */
    unwrapOrElseAsync<T2>(f: (err: E) => PromiseLike<T2>): Promise<T | T2>;

    /**
     * Removes one level of nesting. The error type includes both error types.
     *
     * @throws `FlattenError` if an `Ok` value is not a `Result`.
     */
    flatten<U, F>(this: AsyncResult<Result<U, F>, E>): AsyncResult<U, E | F>;

    /**
     * Converts `Ok(Some(value))` to `Some(Ok(value))`, `Ok(None)` to `None`,
     * and `Err(error)` to `Some(Err(error))`.
     *
     * @throws `TransposeError` if an `Ok` value is not an `Option`.
     */
    transpose<T, E>(this: AsyncResult<Option<T>, E>): AsyncOption<Result<T, E>>;

    /**
     * Calls the handler for the current variant.
     */
    match<U>(handlers: { Ok: (val: T) => U; Err: (err: E) => U }): Promise<U>;
}
