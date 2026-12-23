import type { Option, Result } from '../companions';
import type {
    AndOption,
    NotAny,
    OptionOperand,
    OrOption,
    ZipOption
} from './operands';
import type { Matched } from './matched';
import type { AsyncOption } from './async-option';
import type { AsyncResult } from './async-result';

/**
 * An `Option` with a value.
 */
export type SomeOption<T> = OptionMethods<T> & { readonly _isSome: true };

/**
 * An `Option` without a value.
 */
export type NoneOption<T> = OptionMethods<T> & { readonly _isSome: false };

export interface OptionMethods<T> {
    toString(): string;

    /**
     * Returns `true` if the option is `Some`.
     */
    isSome(): this is SomeOption<T>;

    /**
     * Returns `true` if the option is `Some` and `f` returns `true` for its value.
     */
    isSomeAnd<U extends T>(f: (val: T) => val is U): this is SomeOption<U>;
    isSomeAnd(f: (val: T) => boolean): this is SomeOption<T> & Matched;

    /**
     * Returns `true` if the option is `None`.
     */
    isNone(): this is NoneOption<T>;

    /**
     * Returns `true` if the option is `None` or `f` returns `true` for its value.
     */
    isNoneOr(f: (val: T) => boolean): boolean;

    /**
     * Returns the `Some` value.
     *
     * @throws `PanicError` with `msg` on `None`.
     */
    expect(msg: string): T;

    /**
     * Returns the `Some` value.
     *
     * @throws `PanicError` on `None`.
     */
    unwrap(): T;

    /**
     * Returns the `Some` value, or `defaultVal` on `None`.
     */
    unwrapOr(defaultVal: T): T;

    /**
     * Returns the `Some` value, or calls `f` on `None`.
     */
    unwrapOrElse(f: () => T): T;

    /**
     * Async version of `unwrapOrElse`.
     */
    unwrapOrElseAsync(f: () => PromiseLike<T>): Promise<T>;

    /**
     * Applies `f` to the `Some` value.
     */
    map<U>(f: (val: T) => U): Option<U>;

    /**
     * Async version of `map`.
     */
    mapAsync<U>(f: (val: T) => PromiseLike<U>): AsyncOption<U>;

    /**
     * Calls `f` with the `Some` value and returns the original option.
     */
    inspect(f: (val: T) => void): Option<T>;

    /**
     * Async version of `inspect`.
     */
    inspectAsync(f: (val: T) => PromiseLike<void>): AsyncOption<T>;

    /**
     * Calls `f` with the `Some` value, or returns `defaultVal` on `None`.
     */
    mapOr<U>(defaultVal: U, f: (val: T) => U): U;

    /**
     * Calls `f` with the `Some` value, or calls `defaultF` on `None`.
     */
    mapOrElse<U>(defaultF: () => U, f: (val: T) => U): U;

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
    okOr<E>(err: E): Result<T, E>;

    /**
     * Converts `Some(value)` to `Ok(value)` and `None` to `Err(errF())`.
     */
    okOrElse<E>(errF: () => E): Result<T, E>;

    /**
     * Async version of `okOrElse`.
     */
    okOrElseAsync<E>(errF: () => PromiseLike<E>): AsyncResult<T, E>;

    /**
     * Returns an iterator that yields the `Some` value once, or nothing for `None`.
     */
    iter(): IterableIterator<T>;

    /**
     * Same as `iter`, for `for...of` and spread.
     */
    [Symbol.iterator](): IterableIterator<T>;

    /**
     * Returns `true` if both options are `None`, or both are `Some` with equal values.
     *
     * Nested options and results use their own `eq`. Other values use `===`.
     * Pass `someEq` to compare the values another way.
     */
    eq<U>(other: Option<U>, someEq?: (a: T, b: U) => boolean): boolean;

    /**
     * Returns `optb` if the option is `Some`, otherwise `None`.
     */
    and<U>(optb: Option<U>): Option<U>;
    and<U>(optb: PromiseLike<Option<U>>): AsyncOption<U>;
    and<Self extends OptionOperand, Other extends OptionOperand>(
        this: Self,
        optb: NotAny<Other>
    ): AndOption<Self, Other>;
    and<U>(
        optb: Option<U> | PromiseLike<Option<U>>
    ): Option<U> | AsyncOption<U>;

    /**
     * Calls `f` with the `Some` value, or returns `None`.
     */
    andThen<U>(f: (val: T) => Option<U>): Option<U>;

    /**
     * Async version of `andThen`.
     */
    andThenAsync<U>(f: (val: T) => PromiseLike<Option<U>>): AsyncOption<U>;

    /**
     * Returns `Some(value)` if `predicate(value)` is `true`, otherwise `None`.
     */
    filter(predicate: (val: T) => boolean): Option<T>;

    /**
     * Async version of `filter`.
     */
    filterAsync(predicate: (val: T) => PromiseLike<boolean>): AsyncOption<T>;

    /**
     * Returns the option if it is `Some`, otherwise `optb`.
     */
    or<T2>(optb: Option<T2>): Option<T | T2>;
    or<T2>(optb: PromiseLike<Option<T2>>): AsyncOption<T | T2>;
    or<Self extends OptionOperand, Other extends OptionOperand>(
        this: Self,
        optb: NotAny<Other>
    ): OrOption<Self, Other>;
    or<T2>(
        optb: Option<T2> | PromiseLike<Option<T2>>
    ): Option<T | T2> | AsyncOption<T | T2>;

    /**
     * Returns the option if it is `Some`, otherwise calls `f`.
     */
    orElse<T2>(f: () => Option<T2>): Option<T | T2>;

    /**
     * Async version of `orElse`.
     */
    orElseAsync<T2>(f: () => PromiseLike<Option<T2>>): AsyncOption<T | T2>;

    /**
     * Returns the `Some` option if the other one is `None`, otherwise `None`.
     */
    xor<T2>(optb: Option<T2>): Option<T | T2>;
    xor<T2>(optb: PromiseLike<Option<T2>>): AsyncOption<T | T2>;
    xor<Self extends OptionOperand, Other extends OptionOperand>(
        this: Self,
        optb: NotAny<Other>
    ): OrOption<Self, Other>;
    xor<T2>(
        optb: Option<T2> | PromiseLike<Option<T2>>
    ): Option<T | T2> | AsyncOption<T | T2>;

    /**
     * Sets the option to `Some(value)` and returns `value`.
     */
    insert(value: T): T;

    /**
     * Inserts `value` into the option if it is `None`, then returns the contained value.
     */
    getOrInsert(value: T): T;

    /**
     * Inserts the result of `f` into the option if it is `None`, then returns the contained value.
     */
    getOrInsertWith(f: () => T): T;

    /**
     * Async version of `getOrInsertWith`.
     */
    getOrInsertWithAsync(f: () => PromiseLike<T>): Promise<T>;

    /**
     * Sets the option to `None` and returns its previous state.
     */
    take(): Option<T>;

    /**
     * Same as `take` if `predicate` returns `true` for the value. Otherwise returns `None`.
     */
    takeIf(predicate: (val: T) => boolean): Option<T>;

    /**
     * Sets the option to `Some(value)` and returns its previous state.
     */
    replace(value: T): Option<T>;

    /**
     * Removes one level of nesting.
     *
     * @throws `FlattenError` if a `Some` value is not an `Option`.
     */
    flatten<U>(this: Option<Option<U>>): Option<U>;

    /**
     * Converts `Some(Ok(value))` to `Ok(Some(value))`, `Some(Err(error))` to
     * `Err(error)`, and `None` to `Ok(None)`.
     *
     * @throws `TransposeError` if a `Some` value is not a `Result`.
     */
    transpose<T, E>(this: Option<Result<T, E>>): Result<Option<T>, E>;

    /**
     * Returns `Some([a, b])` if both options are `Some`, otherwise `None`.
     */
    zip<U>(other: Option<U>): Option<[T, U]>;
    zip<U>(other: PromiseLike<Option<U>>): AsyncOption<[T, U]>;
    zip<Self extends OptionOperand, Other extends OptionOperand>(
        this: Self,
        other: NotAny<Other>
    ): ZipOption<Self, Other>;
    zip<U>(
        other: Option<U> | PromiseLike<Option<U>>
    ): Option<[T, U]> | AsyncOption<[T, U]>;

    /**
     * Converts `Some([a, b])` to `[Some(a), Some(b)]`, and `None` to `[None, None]`.
     */
    unzip<T, U>(this: Option<[T, U]>): [Option<T>, Option<U>];

    /**
     * Calls the handler for the current variant.
     */
    match<U>(handlers: { Some: (val: T) => U; None: () => U }): U;
}
