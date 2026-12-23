import type { AndResult, OrResult, ResultOperand } from './operands';
import type { Matched } from './matched';
import type { AsyncResult } from './async-result';
import type { Option } from './option';

/**
 * Represents a successful `Result` containing a value of type `T`.
 */
export type OkResult<T, E> = ResultMethods<T, E> & {
    readonly _isOk: true;
};

/**
 * Represents a failed `Result` containing an error of type `E`.
 */
export type ErrResult<T, E> = ResultMethods<T, E> & {
    readonly _isOk: false;
};

/**
 * `Result<T, E>` is either `Ok(value)` with a value of type `T`, or
 * `Err(error)` with an error of type `E`. Return it for recoverable failures.
 *
 * Invalid callbacks and operands throw errors. Callback exceptions propagate.
 *
 * `and` and `or` return an `AsyncResult` for promise-like operands. They resolve
 * the operand even when its value is unused. Operand rejections propagate.
 *
 * @template T - The success value type.
 * @template E - The error value type.
 */
export type Result<T, E> = OkResult<T, E> | ErrResult<T, E>;

export interface ResultMethods<T, E> {
    toString(): string;

    /**
     * Returns `true` if the result is `Ok`.
     */
    isOk(): this is OkResult<T, never>;

    /**
     * Returns `true` if the result is `Ok` and its value matches the predicate.
     */
    isOkAnd<U extends T>(f: (val: T) => val is U): this is OkResult<U, E>;
    isOkAnd(f: (val: T) => boolean): this is OkResult<T, E> & Matched;

    /**
     * Returns `true` if the result is `Err`.
     */
    isErr(): this is ErrResult<never, E>;

    /**
     * Returns `true` if the result is `Err` and its value matches the predicate.
     */
    isErrAnd<F extends E>(f: (err: E) => err is F): this is ErrResult<T, F>;
    isErrAnd(f: (err: E) => boolean): this is ErrResult<T, E> & Matched;

    /**
     * Converts from `Result<T, E>` to `Option<T>`.
     *
     * Returns `Some` for `Ok` and `None` for `Err`.
     */
    ok(): Option<T>;

    /**
     * Converts from `Result<T, E>` to `Option<E>`.
     *
     * Returns `Some` for `Err` and `None` for `Ok`.
     */
    err(): Option<E>;

    /**
     * Maps a `Result<T, E>` to `Result<U, E>` by applying a function to a contained `Ok` value, leaving an `Err` value untouched.
     */
    map<U>(f: (val: T) => U): Result<U, E>;

    /**
     * Async version of `map`. Maps a `Result<T, E>` to `AsyncResult<U, E>` by applying an async function to a contained `Ok` value, leaving an `Err` value untouched.
     */
    mapAsync<U>(f: (val: T) => PromiseLike<U>): AsyncResult<U, E>;

    /**
     * Returns the fallback on `Err`, or calls `f` with the `Ok` value.
     *
     * JavaScript evaluates the fallback before the call. Use `mapOrElse` to compute it only on `Err`.
     */
    mapOr<U>(fallback: U, f: (val: T) => U): U;

    /**
     * Maps a `Result<T, E>` to `U` by applying fallback function `fallbackFn` to a contained `Err` value, or function `f` to a contained `Ok` value.
     */
    mapOrElse<U>(fallbackFn: (err: E) => U, f: (val: T) => U): U;

    /**
     * Async version of `mapOrElse`. Maps a `Result<T, E>` to `Promise<U>` by applying async fallback function `fallbackFn` to a contained `Err` value, or async function `f` to a contained `Ok` value.
     */
    mapOrElseAsync<U>(
        fallbackFn: (err: E) => PromiseLike<U>,
        f: (val: T) => PromiseLike<U>
    ): Promise<U>;

    /**
     * Maps a `Result<T, E>` to `Result<T, F>` by applying a function to a contained `Err` value, leaving an `Ok` value untouched.
     */
    mapErr<F>(f: (err: E) => F): Result<T, F>;

    /**
     * Async version of `mapErr`. Maps a `Result<T, E>` to `AsyncResult<T, F>` by applying an async function to a contained `Err` value, leaving an `Ok` value untouched.
     */
    mapErrAsync<F>(f: (err: E) => PromiseLike<F>): AsyncResult<T, F>;

    /**
     * Calls a function with a reference to the contained value if `Ok`.
     *
     * Returns the original result.
     */
    inspect(f: (val: T) => void): Result<T, E>;

    /**
     * Async version of `inspect`. Calls an async function with a reference to the contained value if `Ok`, then returns the original result.
     */
    inspectAsync(f: (val: T) => PromiseLike<void>): AsyncResult<T, E>;

    /**
     * Calls a function with a reference to the contained value if `Err`.
     *
     * Returns the original result.
     */
    inspectErr(f: (err: E) => void): Result<T, E>;

    /**
     * Async version of `inspectErr`. Calls an async function with a reference to the contained value if `Err`, then returns the original result.
     */
    inspectErrAsync(f: (err: E) => PromiseLike<void>): AsyncResult<T, E>;

    /**
     * Returns an iterator over the contained value, or an empty iterator if absent.
     *
     * The iterator yields one value if the result is `Ok`, otherwise none.
     */
    iter(): IterableIterator<T>;

    /**
     * Same as `iter`. Lets `for...of` and spread read the `Ok` value.
     */
    [Symbol.iterator](): IterableIterator<T>;

    /**
     * Returns `true` if both results are `Ok` with equal values, or both are `Err` with equal errors.
     *
     * Values and errors are compared with `===`. Pass `okEq` or `errEq` to compare
     * them another way, for example when they are objects or nested results.
     */
    equals<T2, E2>(
        other: Result<T2, E2>,
        okEq?: (a: T, b: T2) => boolean,
        errEq?: (a: E, b: E2) => boolean
    ): boolean;

    /**
     * Returns the contained `Ok` value.
     *
     * @throws `PanicError` with `msg` and the error value on `Err`.
     */
    expect(msg: string): T;

    /**
     * Returns the contained `Ok` value.
     *
     * @throws `PanicError` with the error value on `Err`.
     */
    unwrap(): T;

    /**
     * Returns the contained `Err` value.
     *
     * @throws `PanicError` with `msg` and the success value on `Ok`.
     */
    expectErr(msg: string): E;

    /**
     * Returns the contained `Err` value.
     *
     * @throws `PanicError` with the success value on `Ok`.
     */
    unwrapErr(): E;

    /**
     * Returns `res` if the result is `Ok`, otherwise returns the `Err` value of `self`.
     *
     * JavaScript evaluates the operand before the call. Use `andThen` to compute it only on `Ok`.
     */
    and<U, E2>(res: Result<U, E2>): Result<U, E | E2>;
    and<U, E2>(res: PromiseLike<Result<U, E2>>): AsyncResult<U, E | E2>;
    and<Self extends ResultOperand, Other extends ResultOperand>(
        this: Self,
        res: Other
    ): AndResult<Self, Other>;
    and<U, E2>(
        res: Result<U, E2> | PromiseLike<Result<U, E2>>
    ): Result<U, E | E2> | AsyncResult<U, E | E2>;

    /**
     * Calls `f` if the result is `Ok`, otherwise returns the `Err` value of `self`.
     */
    andThen<U, F>(f: (val: T) => Result<U, F>): Result<U, E | F>;

    /**
     * Async version of `andThen`. Calls an async `f` if the result is `Ok`, otherwise returns the `Err` value of `self`.
     */
    andThenAsync<U, F>(
        f: (val: T) => PromiseLike<Result<U, F>>
    ): AsyncResult<U, E | F>;

    /**
     * Returns `res` if the result is `Err`, otherwise returns the `Ok` value of `self`.
     *
     * JavaScript evaluates the operand before the call. Use `orElse` to compute it only on `Err`.
     */
    or<T2, F>(res: Result<T2, F>): Result<T | T2, F>;
    or<T2, F>(res: PromiseLike<Result<T2, F>>): AsyncResult<T | T2, F>;
    or<Self extends ResultOperand, Other extends ResultOperand>(
        this: Self,
        res: Other
    ): OrResult<Self, Other>;
    or<T2, F>(
        res: Result<T2, F> | PromiseLike<Result<T2, F>>
    ): Result<T | T2, F> | AsyncResult<T | T2, F>;

    /**
     * Calls `f` if the result is `Err`, otherwise returns the `Ok` value of `self`.
     */
    orElse<T2, F>(f: (err: E) => Result<T2, F>): Result<T | T2, F>;

    /**
     * Async version of `orElse`. Calls an async `f` if the result is `Err`, otherwise returns the `Ok` value of `self`.
     */
    orElseAsync<T2, F>(
        f: (err: E) => PromiseLike<Result<T2, F>>
    ): AsyncResult<T | T2, F>;

    /**
     * Returns the contained `Ok` value or a provided default.
     *
     * JavaScript evaluates the fallback before the call. Use `unwrapOrElse` to compute it only on `Err`.
     */
    unwrapOr<T2>(fallback: T2): T | T2;

    /**
     * Returns the contained `Ok` value, or calls `f` with the error.
     */
    unwrapOrElse<T2>(f: (err: E) => T2): T | T2;

    /**
     * Returns the `Ok` value, or awaits `f` with the error.
     */
    unwrapOrElseAsync<T2>(f: (err: E) => PromiseLike<T2>): Promise<T | T2>;

    /**
     * Unwraps one nested `Result`. The return type includes both error types.
     *
     * @throws `FlattenError` if an `Ok` value is not a `Result`.
     */
    flatten<U, F>(this: Result<Result<U, F>, E>): Result<U, E | F>;

    /**
     * Transposes a `Result` of an `Option` into an `Option` of a `Result`.
     *
     * Converts `Ok(None)` to `None`, `Ok(Some(value))` to `Some(Ok(value))`,
     * and `Err(error)` to `Some(Err(error))`.
     *
     * @throws `TransposeError` if an `Ok` value is not an `Option`.
     */
    transpose<T, E>(this: Result<Option<T>, E>): Option<Result<T, E>>;

    /**
     * Matches the `Result` with two functions, one for each variant.
     */
    match<U>(handlers: { Ok: (val: T) => U; Err: (err: E) => U }): U;
}
