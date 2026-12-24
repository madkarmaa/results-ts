import type { Option, Result } from '../companions';
import type { AndResult, NotAny, OrResult, ResultOperand } from './operands';
import type { Matched } from './matched';
import type { AsyncResult } from './async-result';

/**
 * A successful `Result`.
 */
export type OkResult<T, E> = ResultMethods<T, E> & {
    readonly _isOk: true;
};

/**
 * A failed `Result`.
 */
export type ErrResult<T, E> = ResultMethods<T, E> & {
    readonly _isOk: false;
};

export interface ResultMethods<T, E> {
    toString(): string;

    /**
     * Returns `true` if the result is `Ok`.
     */
    isOk(): this is OkResult<T, never>;

    /**
     * Returns `true` if the result is `Ok` and `f` returns `true` for its value.
     */
    isOkAnd<U extends T>(f: (val: T) => val is U): this is OkResult<U, E>;
    isOkAnd(f: (val: T) => boolean): this is OkResult<T, E> & Matched;

    /**
     * Returns `true` if the result is `Err`.
     */
    isErr(): this is ErrResult<never, E>;

    /**
     * Returns `true` if the result is `Err` and `f` returns `true` for its error.
     */
    isErrAnd<F extends E>(f: (err: E) => err is F): this is ErrResult<T, F>;
    isErrAnd(f: (err: E) => boolean): this is ErrResult<T, E> & Matched;

    /**
     * Converts `Ok(value)` to `Some(value)` and `Err` to `None`.
     */
    ok(): Option<T>;

    /**
     * Converts `Err(error)` to `Some(error)` and `Ok` to `None`.
     */
    err(): Option<E>;

    /**
     * Applies `f` to the `Ok` value.
     */
    map<U>(f: (val: T) => U): Result<U, E>;

    /**
     * Async version of `map`.
     */
    mapAsync<U>(f: (val: T) => PromiseLike<U>): AsyncResult<U, E>;

    /**
     * Calls `f` with the `Ok` value, or returns `fallback` on `Err`.
     *
     * Use `mapOrElse` to compute the fallback only on `Err`.
     */
    mapOr<U>(fallback: U, f: (val: T) => U): U;

    /**
     * Calls `f` with the `Ok` value, or `fallbackFn` with the error.
     */
    mapOrElse<U>(fallbackFn: (err: E) => U, f: (val: T) => U): U;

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
    mapErr<F>(f: (err: E) => F): Result<T, F>;

    /**
     * Async version of `mapErr`.
     */
    mapErrAsync<F>(f: (err: E) => PromiseLike<F>): AsyncResult<T, F>;

    /**
     * Calls `f` with the `Ok` value and returns the original result.
     */
    inspect(f: (val: T) => void): Result<T, E>;

    /**
     * Async version of `inspect`.
     */
    inspectAsync(f: (val: T) => PromiseLike<void>): AsyncResult<T, E>;

    /**
     * Calls `f` with the error and returns the original result.
     */
    inspectErr(f: (err: E) => void): Result<T, E>;

    /**
     * Async version of `inspectErr`.
     */
    inspectErrAsync(f: (err: E) => PromiseLike<void>): AsyncResult<T, E>;

    /**
     * Returns an iterator that yields the `Ok` value once, or nothing for `Err`.
     */
    iter(): IterableIterator<T>;

    /**
     * Same as `iter`, for `for...of` and spread.
     */
    [Symbol.iterator](): IterableIterator<T>;

    /**
     * Returns `true` if both results are `Ok` with equal values, or both are `Err` with equal errors.
     *
     * Nested options and results use their own `eq`. Other payloads use `===`.
     * Pass `okEq` or `errEq` to compare them another way.
     */
    eq<T2, E2>(
        other: Result<T2, E2>,
        okEq?: (a: T, b: T2) => boolean,
        errEq?: (a: E, b: E2) => boolean
    ): boolean;

    /**
     * Returns the `Ok` value.
     *
     * @throws `PanicError` with `msg` and the error value on `Err`.
     */
    expect(msg: string): T;

    /**
     * Returns the `Ok` value.
     *
     * @throws `PanicError` with the error value on `Err`.
     */
    unwrap(): T;

    /**
     * Returns the error.
     *
     * @throws `PanicError` with `msg` and the success value on `Ok`.
     */
    expectErr(msg: string): E;

    /**
     * Returns the error.
     *
     * @throws `PanicError` with the success value on `Ok`.
     */
    unwrapErr(): E;

    /**
     * Returns `res` if the result is `Ok`, otherwise the original `Err`.
     *
     * Use `andThen` to compute `res` only on `Ok`.
     */
    and<U, E2>(res: Result<U, E2>): Result<U, E | E2>;
    and<U, E2>(res: PromiseLike<Result<U, E2>>): AsyncResult<U, E | E2>;
    and<Self extends ResultOperand, Other extends ResultOperand>(
        this: Self,
        res: NotAny<Other>
    ): AndResult<Self, Other>;
    and<U, E2>(
        res: Result<U, E2> | PromiseLike<Result<U, E2>>
    ): Result<U, E | E2> | AsyncResult<U, E | E2>;

    /**
     * Calls `f` with the `Ok` value, or returns the original `Err`.
     */
    andThen<U, F>(f: (val: T) => Result<U, F>): Result<U, E | F>;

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
    or<T2, F>(res: Result<T2, F>): Result<T | T2, F>;
    or<T2, F>(res: PromiseLike<Result<T2, F>>): AsyncResult<T | T2, F>;
    or<Self extends ResultOperand, Other extends ResultOperand>(
        this: Self,
        res: NotAny<Other>
    ): OrResult<Self, Other>;
    or<T2, F>(
        res: Result<T2, F> | PromiseLike<Result<T2, F>>
    ): Result<T | T2, F> | AsyncResult<T | T2, F>;

    /**
     * Returns the result if it is `Ok`, otherwise calls `f` with the error.
     */
    orElse<T2, F>(f: (err: E) => Result<T2, F>): Result<T | T2, F>;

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
    unwrapOr<T2>(fallback: T2): T | T2;

    /**
     * Returns the `Ok` value, or calls `f` with the error.
     */
    unwrapOrElse<T2>(f: (err: E) => T2): T | T2;

    /**
     * Async version of `unwrapOrElse`.
     */
    unwrapOrElseAsync<T2>(f: (err: E) => PromiseLike<T2>): Promise<T | T2>;

    /**
     * Removes one level of nesting. The error type includes both error types.
     *
     * @throws `FlattenError` if an `Ok` value is not a `Result`.
     */
    flatten<U, F>(this: Result<Result<U, F>, E>): Result<U, E | F>;

    /**
     * Converts `Ok(Some(value))` to `Some(Ok(value))`, `Ok(None)` to `None`,
     * and `Err(error)` to `Some(Err(error))`.
     *
     * @throws `TransposeError` if an `Ok` value is not an `Option`.
     */
    transpose<T, E>(this: Result<Option<T>, E>): Option<Result<T, E>>;

    /**
     * Calls the handler for the current variant.
     */
    match<U>(handlers: { Ok: (val: T) => U; Err: (err: E) => U }): U;
}
