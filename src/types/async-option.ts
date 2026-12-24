import type {
    AndOption,
    NotAny,
    OptionOperand,
    OrOption,
    ZipOption
} from './operands';
import type { AsyncResult } from './async-result';
import type { Option, Result } from '../companions';

/**
 * An awaitable `Option<T>` with chainable methods.
 *
 * `and`, `or`, `xor`, and `zip` accept sync or promise-like operands. Async
 * operands resolve concurrently with the receiver. Either rejection propagates.
 *
 * Methods that throw on `Option` reject on `AsyncOption`.
 *
 * Await the wrapper to use the methods that mutate an `Option`: `insert`,
 * `getOrInsert`, `getOrInsertWith`, `getOrInsertWithAsync`, `take`, `takeIf`,
 * and `replace`.
 */
export interface AsyncOption<T> extends PromiseLike<Option<T>> {
    /**
     * Returns the option's string form. Implicit conversion does not await it, so
     * call `await option.toString()`.
     */
    toString(): Promise<string>;

    /**
     * Returns `true` if the option is `Some`.
     */
    isSome(): Promise<boolean>;

    /**
     * Returns `true` if the option is `Some` and `f` returns `true` for its value.
     */
    isSomeAnd(f: (val: T) => boolean): Promise<boolean>;

    /**
     * Returns `true` if the option is `None`.
     */
    isNone(): Promise<boolean>;

    /**
     * Returns `true` if the option is `None` or `f` returns `true` for its value.
     */
    isNoneOr(f: (val: T) => boolean): Promise<boolean>;

    /**
     * Returns the `Some` value.
     *
     * @throws `PanicError` with `msg` on `None`.
     */
    expect(msg: string): Promise<T>;

    /**
     * Returns the `Some` value.
     *
     * @throws `PanicError` on `None`.
     */
    unwrap(): Promise<T>;

    /**
     * Returns the `Some` value, or `defaultVal` on `None`.
     */
    unwrapOr(defaultVal: T): Promise<T>;

    /**
     * Returns the `Some` value, or calls `f` on `None`.
     */
    unwrapOrElse(f: () => T): Promise<T>;

    /**
     * Async version of `unwrapOrElse`.
     */
    unwrapOrElseAsync(f: () => PromiseLike<T>): Promise<T>;

    /**
     * Applies `f` to the `Some` value.
     */
    map<U>(f: (val: T) => U): AsyncOption<U>;

    /**
     * Async version of `map`.
     */
    mapAsync<U>(f: (val: T) => PromiseLike<U>): AsyncOption<U>;

    /**
     * Calls `f` with the `Some` value and returns the original option.
     */
    inspect(f: (val: T) => void): AsyncOption<T>;

    /**
     * Async version of `inspect`.
     */
    inspectAsync(f: (val: T) => PromiseLike<void>): AsyncOption<T>;

    /**
     * Calls `f` with the `Some` value, or returns `defaultVal` on `None`.
     */
    mapOr<U>(defaultVal: U, f: (val: T) => U): Promise<U>;

    /**
     * Calls `f` with the `Some` value, or calls `defaultF` on `None`.
     */
    mapOrElse<U>(defaultF: () => U, f: (val: T) => U): Promise<U>;

    /**
     * Async version of `mapOrElse`.
     */
    mapOrElseAsync<U>(
        defaultF: () => PromiseLike<U>,
        f: (val: T) => PromiseLike<U>
    ): Promise<U>;

    /**
     * Converts `Some(value)` to `Ok(value)` and `None` to `Err(err)`.
     */
    okOr<E>(err: E): AsyncResult<T, E>;

    /**
     * Converts `Some(value)` to `Ok(value)` and `None` to `Err(errF())`.
     */
    okOrElse<E>(errF: () => E): AsyncResult<T, E>;

    /**
     * Async version of `okOrElse`.
     */
    okOrElseAsync<E>(errF: () => PromiseLike<E>): AsyncResult<T, E>;

    /**
     * Returns an async iterator that yields the `Some` value once, or nothing for `None`.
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
     * Returns `true` if both options are `None`, or both are `Some` with equal values.
     *
     * Compares values as `Option.eq` does.
     */
    eq<U>(
        other: Option<U> | PromiseLike<Option<U>>,
        someEq?: (a: T, b: U) => boolean
    ): Promise<boolean>;

    /**
     * Returns `optb` if the option is `Some`, otherwise `None`.
     */
    and<U>(optb: Option<U>): AsyncOption<U>;
    and<U>(optb: PromiseLike<Option<U>>): AsyncOption<U>;
    and<Self extends OptionOperand, Other extends OptionOperand>(
        this: Self,
        optb: NotAny<Other>
    ): AndOption<Self, Other>;
    and<U>(optb: Option<U> | PromiseLike<Option<U>>): AsyncOption<U>;

    /**
     * Calls `f` with the `Some` value, or returns `None`.
     */
    andThen<U>(f: (val: T) => Option<U>): AsyncOption<U>;

    /**
     * Async version of `andThen`.
     */
    andThenAsync<U>(f: (val: T) => PromiseLike<Option<U>>): AsyncOption<U>;

    /**
     * Returns `Some(value)` if `predicate(value)` is `true`, otherwise `None`.
     */
    filter(predicate: (val: T) => boolean): AsyncOption<T>;

    /**
     * Async version of `filter`.
     */
    filterAsync(predicate: (val: T) => PromiseLike<boolean>): AsyncOption<T>;

    /**
     * Returns the option if it is `Some`, otherwise `optb`.
     */
    or<T2>(optb: Option<T2>): AsyncOption<T | T2>;
    or<T2>(optb: PromiseLike<Option<T2>>): AsyncOption<T | T2>;
    or<Self extends OptionOperand, Other extends OptionOperand>(
        this: Self,
        optb: NotAny<Other>
    ): OrOption<Self, Other>;
    or<T2>(optb: Option<T2> | PromiseLike<Option<T2>>): AsyncOption<T | T2>;

    /**
     * Returns the option if it is `Some`, otherwise calls `f`.
     */
    orElse<T2>(f: () => Option<T2>): AsyncOption<T | T2>;

    /**
     * Async version of `orElse`.
     */
    orElseAsync<T2>(f: () => PromiseLike<Option<T2>>): AsyncOption<T | T2>;

    /**
     * Returns the `Some` option if the other one is `None`, otherwise `None`.
     */
    xor<T2>(optb: Option<T2>): AsyncOption<T | T2>;
    xor<T2>(optb: PromiseLike<Option<T2>>): AsyncOption<T | T2>;
    xor<Self extends OptionOperand, Other extends OptionOperand>(
        this: Self,
        optb: NotAny<Other>
    ): OrOption<Self, Other>;
    xor<T2>(optb: Option<T2> | PromiseLike<Option<T2>>): AsyncOption<T | T2>;

    /**
     * Removes one level of nesting.
     *
     * @throws `FlattenError` if a `Some` value is not an `Option`.
     */
    flatten<U>(this: AsyncOption<Option<U>>): AsyncOption<U>;

    /**
     * Converts `Some(Ok(value))` to `Ok(Some(value))`, `Some(Err(error))` to
     * `Err(error)`, and `None` to `Ok(None)`.
     *
     * @throws `TransposeError` if a `Some` value is not a `Result`.
     */
    transpose<T, E>(this: AsyncOption<Result<T, E>>): AsyncResult<Option<T>, E>;

    /**
     * Returns `Some([a, b])` if both options are `Some`, otherwise `None`.
     */
    zip<U>(other: Option<U>): AsyncOption<[T, U]>;
    zip<U>(other: PromiseLike<Option<U>>): AsyncOption<[T, U]>;
    zip<Self extends OptionOperand, Other extends OptionOperand>(
        this: Self,
        other: NotAny<Other>
    ): ZipOption<Self, Other>;
    zip<U>(other: Option<U> | PromiseLike<Option<U>>): AsyncOption<[T, U]>;

    /**
     * Converts `Some([a, b])` to `[Some(a), Some(b)]`, and `None` to `[None, None]`.
     */
    unzip<T, U>(this: AsyncOption<[T, U]>): [AsyncOption<T>, AsyncOption<U>];

    /**
     * Calls the handler for the current variant.
     */
    match<U>(handlers: { Some: (val: T) => U; None: () => U }): Promise<U>;
}
