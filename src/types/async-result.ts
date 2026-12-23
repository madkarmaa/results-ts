import type { AndResult, NotAny, OrResult, ResultOperand } from './operands';
import type { AsyncOption } from './async-option';
import type { Option, Result } from '../companions';

/**
 * An awaitable wrapper around `Result<T, E>` with chainable methods.
 *
 * `and` and `or` accept sync or promise-like operands. Async operands resolve
 * concurrently with the receiver. Either rejection propagates.
 *
 * Methods that throw on `Result` reject on `AsyncResult`.
 * For example, `unwrap` rejects on `Err`, and `flatten` rejects a non-nested value.
 */
export interface AsyncResult<T, E> extends PromiseLike<Result<T, E>> {
    /**
     * Resolves to the contained result's string representation.
     * Call with `await result.toString()`; implicit string conversion does not await it.
     */
    toString(): Promise<string>;

    /**
     * Returns a `Promise` that resolves to `true` if the result is `Ok`.
     */
    isOk(): Promise<boolean>;

    /**
     * Returns a `Promise` that resolves to `true` if the result is `Ok` and its value matches the predicate.
     */
    isOkAnd(f: (val: T) => boolean): Promise<boolean>;

    /**
     * Returns a `Promise` that resolves to `true` if the result is `Err`.
     */
    isErr(): Promise<boolean>;

    /**
     * Returns a `Promise` that resolves to `true` if the result is `Err` and the error inside matches a predicate.
     */
    isErrAnd(f: (err: E) => boolean): Promise<boolean>;

    /**
     * Converts from `AsyncResult<T, E>` to `AsyncOption<T>`.
     *
     * Returns `Some` for `Ok` and `None` for `Err`.
     */
    ok(): AsyncOption<T>;

    /**
     * Converts from `AsyncResult<T, E>` to `AsyncOption<E>`.
     *
     * Returns `Some` for `Err` and `None` for `Ok`.
     */
    err(): AsyncOption<E>;

    /**
     * Maps an `AsyncResult<T, E>` to `AsyncResult<U, E>` by applying a function to a contained `Ok` value, leaving an `Err` value untouched.
     */
    map<U>(f: (val: T) => U): AsyncResult<U, E>;

    /**
     * Async version of `map`. Maps an `AsyncResult<T, E>` to `AsyncResult<U, E>` by applying an async function to a contained `Ok` value, leaving an `Err` value untouched.
     */
    mapAsync<U>(f: (val: T) => PromiseLike<U>): AsyncResult<U, E>;

    /**
     * Returns the fallback on `Err`, or calls `f` with the `Ok` value.
     *
     * JavaScript evaluates the fallback before the call. Use `mapOrElse` to compute it only on `Err`.
     */
    mapOr<U>(fallback: U, f: (val: T) => U): Promise<U>;

    /**
     * Maps an `AsyncResult<T, E>` to `U` by applying fallback function `fallbackFn` to a contained `Err` value, or function `f` to a contained `Ok` value.
     */
    mapOrElse<U>(fallbackFn: (err: E) => U, f: (val: T) => U): Promise<U>;

    /**
     * Async version of `mapOrElse`. Maps an `AsyncResult<T, E>` to `Promise<U>` by applying async fallback function `fallbackFn` to a contained `Err` value, or async function `f` to a contained `Ok` value.
     */
    mapOrElseAsync<U>(
        fallbackFn: (err: E) => PromiseLike<U>,
        f: (val: T) => PromiseLike<U>
    ): Promise<U>;

    /**
     * Maps an `AsyncResult<T, E>` to `AsyncResult<T, F>` by applying a function to a contained `Err` value, leaving an `Ok` value untouched.
     */
    mapErr<F>(f: (err: E) => F): AsyncResult<T, F>;

    /**
     * Async version of `mapErr`. Maps an `AsyncResult<T, E>` to `AsyncResult<T, F>` by applying an async function to a contained `Err` value, leaving an `Ok` value untouched.
     */
    mapErrAsync<F>(f: (err: E) => PromiseLike<F>): AsyncResult<T, F>;

    /**
     * Calls a function with a reference to the contained value if `Ok`.
     *
     * Returns the original result.
     */
    inspect(f: (val: T) => void): AsyncResult<T, E>;

    /**
     * Async version of `inspect`. Calls an async function with a reference to the contained value if `Ok`, then returns the original result.
     */
    inspectAsync(f: (val: T) => PromiseLike<void>): AsyncResult<T, E>;

    /**
     * Calls a function with a reference to the contained value if `Err`.
     *
     * Returns the original result.
     */
    inspectErr(f: (err: E) => void): AsyncResult<T, E>;

    /**
     * Async version of `inspectErr`. Calls an async function with a reference to the contained value if `Err`, then returns the original result.
     */
    inspectErrAsync(f: (err: E) => PromiseLike<void>): AsyncResult<T, E>;

    /**
     * Returns an async iterator that yields the `Ok` value once, or nothing for `Err`.
     * Promise-like payloads are awaited. Source and payload rejections propagate.
     */
    iter(): AsyncIterableIterator<Awaited<T>, undefined, unknown>;

    /**
     * Same as `iter`. Lets `for await...of` read the `Ok` value.
     */
    [Symbol.asyncIterator](): AsyncIterableIterator<
        Awaited<T>,
        undefined,
        unknown
    >;

    /**
     * Resolves to `true` if both results are `Ok` with equal values, or both are `Err` with equal errors.
     *
     * Values and errors are compared as in `Result.eq`.
     */
    eq<T2, E2>(
        other: Result<T2, E2> | PromiseLike<Result<T2, E2>>,
        okEq?: (a: T, b: T2) => boolean,
        errEq?: (a: E, b: E2) => boolean
    ): Promise<boolean>;

    /**
     * Returns the contained `Ok` value.
     *
     * @throws Rejects with `PanicError` with `msg` and the error value on `Err`.
     */
    expect(msg: string): Promise<T>;

    /**
     * Returns the contained `Ok` value.
     *
     * @throws Rejects with `PanicError` with the error value on `Err`.
     */
    unwrap(): Promise<T>;

    /**
     * Returns the contained `Err` value.
     *
     * @throws Rejects with `PanicError` with `msg` and the success value on `Ok`.
     */
    expectErr(msg: string): Promise<E>;

    /**
     * Returns the contained `Err` value.
     *
     * @throws Rejects with `PanicError` with the success value on `Ok`.
     */
    unwrapErr(): Promise<E>;

    /**
     * Returns `res` if the result is `Ok`, otherwise returns the `Err` value of `self`.
     *
     * JavaScript evaluates the operand before the call. Use `andThen` to compute it only on `Ok`.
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
     * Calls `f` if the result is `Ok`, otherwise returns the `Err` value of `self`.
     */
    andThen<U, F>(f: (val: T) => Result<U, F>): AsyncResult<U, E | F>;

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
     * Calls `f` if the result is `Err`, otherwise returns the `Ok` value of `self`.
     */
    orElse<T2, F>(f: (err: E) => Result<T2, F>): AsyncResult<T | T2, F>;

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
    unwrapOr<T2>(fallback: T2): Promise<T | T2>;

    /**
     * Returns the contained `Ok` value, or calls `f` with the error.
     */
    unwrapOrElse<T2>(f: (err: E) => T2): Promise<T | T2>;

    /**
     * Returns the `Ok` value, or awaits `f` with the error.
     */
    unwrapOrElseAsync<T2>(f: (err: E) => PromiseLike<T2>): Promise<T | T2>;

    /**
     * Converts from `AsyncResult<Result<T, E>, E>` to `AsyncResult<T, E>`.
     *
     * **Async note:** If the inner value is not a `Result`, this produces a rejected `Promise`
     * with `FlattenError` rather than a synchronous throw.
     */
    flatten<U, F>(this: AsyncResult<Result<U, F>, E>): AsyncResult<U, E | F>;

    /**
     * Transposes an `AsyncResult` of an `Option` into an `AsyncOption` of a `Result`.
     *
     * **Async note:** If the inner value is not an `Option`, this produces a rejected `Promise`
     * with `TransposeError` rather than a synchronous throw.
     */
    transpose<T, E>(this: AsyncResult<Option<T>, E>): AsyncOption<Result<T, E>>;

    /**
     * Matches the `Result` with two functions, one for each variant.
     */
    match<U>(handlers: { Ok: (val: T) => U; Err: (err: E) => U }): Promise<U>;
}
