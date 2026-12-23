import type { AndOption, OptionOperand, OrOption, ZipOption } from './operands';
import type { Matched } from './matched';
import type { AsyncOption } from './async-option';
import type { AsyncResult } from './async-result';
import type { Result } from './result';

/**
 * Represents some value of type `T`.
 */
export type SomeOption<T> = OptionMethods<T> & { readonly _isSome: true };

/**
 * Represents the absence of a value of type `T`.
 */
export type NoneOption<T> = OptionMethods<T> & { readonly _isSome: false };

/**
 * `Option<T>` is either `Some(value)` with a value of type `T`, or `None`.
 * Use `match` to handle both variants.
 *
 * Invalid callbacks and operands throw errors. Callback exceptions propagate.
 *
 * `and`, `or`, `xor`, and `zip` return an `AsyncOption` for promise-like operands.
 * They capture the receiver's state at invocation and resolve the operand even
 * when its value is unused. Operand rejections propagate.
 *
 * @template T The contained value type.
 */
export type Option<T> = SomeOption<T> | NoneOption<T>;

export interface OptionMethods<T> {
    toString(): string;

    /**
     * Returns `true` if the option is a `Some` value.
     */
    isSome(): this is SomeOption<T>;

    /**
     * Returns `true` if the option is a `Some` and its value matches the predicate.
     */
    isSomeAnd<U extends T>(f: (val: T) => val is U): this is SomeOption<U>;
    isSomeAnd(f: (val: T) => boolean): this is SomeOption<T> & Matched;

    /**
     * Returns `true` if the option is a `None` value.
     */
    isNone(): this is NoneOption<T>;

    /**
     * Returns `true` if the option is a `None` or its value matches the predicate.
     */
    isNoneOr(f: (val: T) => boolean): boolean;

    /**
     * Returns the contained `Some` value.
     *
     * @throws `PanicError` with `msg` on `None`.
     */
    expect(msg: string): T;

    /**
     * Returns the contained `Some` value.
     *
     * @throws `PanicError` on `None`.
     */
    unwrap(): T;

    /**
     * Returns the contained `Some` value or a provided default.
     */
    unwrapOr(defaultVal: T): T;

    /**
     * Returns the contained `Some` value, or calls `f` on `None`.
     */
    unwrapOrElse(f: () => T): T;

    /**
     * Returns the `Some` value, or awaits `f` on `None`.
     */
    unwrapOrElseAsync(f: () => PromiseLike<T>): Promise<T>;

    /**
     * Maps an `Option<T>` to `Option<U>` by applying a function to a contained value.
     */
    map<U>(f: (val: T) => U): Option<U>;

    /**
     * Async version of `map`. Maps an `Option<T>` to `AsyncOption<U>` by applying an async function to a contained value.
     */
    mapAsync<U>(f: (val: T) => PromiseLike<U>): AsyncOption<U>;

    /**
     * Calls `f` with the `Some` value and returns the original option.
     */
    inspect(f: (val: T) => void): Option<T>;

    /**
     * Awaits `f` with the `Some` value and returns the original option.
     */
    inspectAsync(f: (val: T) => PromiseLike<void>): AsyncOption<T>;

    /**
     * Returns the fallback on `None`, or calls `f` with the `Some` value.
     */
    mapOr<U>(defaultVal: U, f: (val: T) => U): U;

    /**
     * Calls `defaultF` on `None`, or calls `f` with the `Some` value.
     */
    mapOrElse<U>(defaultF: () => U, f: (val: T) => U): U;

    /**
     * Awaits `defaultF` on `None`, or awaits `f` with the `Some` value.
     */
    mapOrElseAsync<U>(
        defaultF: () => PromiseLike<U>,
        f: (val: T) => PromiseLike<U>
    ): Promise<U>;

    /**
     * Transforms the `Option<T>` into a `Result<T, E>`, mapping `Some(v)` to `Ok(v)` and `None` to `Err(err)`.
     */
    okOr<E>(err: E): Result<T, E>;

    /**
     * Transforms the `Option<T>` into a `Result<T, E>`, mapping `Some(v)` to `Ok(v)` and `None` to `Err(err())`.
     */
    okOrElse<E>(errF: () => E): Result<T, E>;

    /**
     * Async version of `okOrElse`. Converts the `Option<T>` to an `AsyncResult<T, E>`, mapping `Some(v)` to `Ok(v)` and `None` to `Err(await errF())`.
     */
    okOrElseAsync<E>(errF: () => PromiseLike<E>): AsyncResult<T, E>;

    /**
     * Returns an iterator over the contained value, or an empty iterator if absent.
     */
    iter(): IterableIterator<T>;

    /**
     * Same as `iter`. Lets `for...of` and spread read the contained value.
     */
    [Symbol.iterator](): IterableIterator<T>;

    /**
     * Returns `true` if both options are `None`, or both are `Some` with equal values.
     *
     * Values are compared with `===`. Pass `eq` to compare them another way,
     * for example when they are objects or nested options.
     */
    equals<U>(other: Option<U>, eq?: (a: T, b: U) => boolean): boolean;

    /**
     * Returns `None` if the option is `None`, otherwise returns `optb`.
     */
    and<U>(optb: Option<U>): Option<U>;
    and<U>(optb: PromiseLike<Option<U>>): AsyncOption<U>;
    and<Self extends OptionOperand, Other extends OptionOperand>(
        this: Self,
        optb: Other
    ): AndOption<Self, Other>;
    and<U>(
        optb: Option<U> | PromiseLike<Option<U>>
    ): Option<U> | AsyncOption<U>;

    /**
     * Returns `None` if the option is `None`, otherwise calls `f` with the wrapped value and returns the result.
     */
    andThen<U>(f: (val: T) => Option<U>): Option<U>;

    /**
     * Async version of `andThen`. Returns `None` if the option is `None`, otherwise calls async `f` with the wrapped value and returns the result.
     */
    andThenAsync<U>(f: (val: T) => PromiseLike<Option<U>>): AsyncOption<U>;

    /**
     * Returns `None` if the option is `None`, otherwise calls `predicate` with the wrapped value and returns:
     * - `Some(t)` if `predicate` returns `true` (where `t` is the wrapped value), and
     * - `None` if `predicate` returns `false`.
     */
    filter(predicate: (val: T) => boolean): Option<T>;

    /**
     * Async version of `filter`. Returns `None` if the option is `None`, otherwise calls async `predicate` with the wrapped value and returns:
     * - `Some(t)` if `predicate` resolves to `true` (where `t` is the wrapped value), and
     * - `None` if `predicate` resolves to `false`.
     */
    filterAsync(predicate: (val: T) => PromiseLike<boolean>): AsyncOption<T>;

    /**
     * Returns the option if it contains a value, otherwise returns `optb`.
     */
    or<T2>(optb: Option<T2>): Option<T | T2>;
    or<T2>(optb: PromiseLike<Option<T2>>): AsyncOption<T | T2>;
    or<Self extends OptionOperand, Other extends OptionOperand>(
        this: Self,
        optb: Other
    ): OrOption<Self, Other>;
    or<T2>(
        optb: Option<T2> | PromiseLike<Option<T2>>
    ): Option<T | T2> | AsyncOption<T | T2>;

    /**
     * Returns the option if it contains a value, otherwise calls `f` and returns the result.
     */
    orElse<T2>(f: () => Option<T2>): Option<T | T2>;

    /**
     * Async version of `orElse`. Returns the option if it contains a value, otherwise calls async `f` and returns the result.
     */
    orElseAsync<T2>(f: () => PromiseLike<Option<T2>>): AsyncOption<T | T2>;

    /**
     * Returns `Some` if exactly one of `this`, `optb` is `Some`, otherwise returns `None`.
     */
    xor<T2>(optb: Option<T2>): Option<T | T2>;
    xor<T2>(optb: PromiseLike<Option<T2>>): AsyncOption<T | T2>;
    xor<Self extends OptionOperand, Other extends OptionOperand>(
        this: Self,
        optb: Other
    ): OrOption<Self, Other>;
    xor<T2>(
        optb: Option<T2> | PromiseLike<Option<T2>>
    ): Option<T | T2> | AsyncOption<T | T2>;

    /**
     * Inserts `value` into the option, then returns a reference to it.
     */
    insert(value: T): T;

    /**
     * Inserts `value` into the option if it is `None`, then returns a reference to the contained value.
     */
    getOrInsert(value: T): T;

    /**
     * Inserts a value computed from `f` into the option if it is `None`, then returns a reference to the contained value.
     */
    getOrInsertWith(f: () => T): T;

    /**
     * Async version of `getOrInsertWith`. Inserts a value computed from async `f` into the option if it is `None`, then returns a reference to the contained value.
     */
    getOrInsertWithAsync(f: () => PromiseLike<T>): Promise<T>;

    /**
     * Takes the value out of the option, leaving a `None` in its place.
     */
    take(): Option<T>;

    /**
     * Takes the value out of the option, but only if the predicate evaluates to `true` on the value.
     */
    takeIf(predicate: (val: T) => boolean): Option<T>;

    /**
     * Sets the option to `Some(value)` and returns its previous state as an `Option`.
     */
    replace(value: T): Option<T>;

    /**
     * Converts from `Option<Option<T>>` to `Option<T>`.
     *
     * @throws `FlattenError` if a `Some` value is not an `Option`.
     */
    flatten<U>(this: Option<Option<U>>): Option<U>;

    /**
     * Transposes an `Option` of a `Result` into a `Result` of an `Option`.
     *
     * Converts `Some(Ok(value))` to `Ok(Some(value))`, `Some(Err(error))` to
     * `Err(error)`, and `None` to `Ok(None)`.
     *
     * @throws `TransposeError` if a `Some` value is not a `Result`.
     */
    transpose<T, E>(this: Option<Result<T, E>>): Result<Option<T>, E>;

    /**
     * Combines two options into an option containing a tuple of their values.
     *
     * Returns `Some([a, b])` if both options are `Some`, otherwise returns `None`.
     */
    zip<U>(other: Option<U>): Option<[T, U]>;
    zip<U>(other: PromiseLike<Option<U>>): AsyncOption<[T, U]>;
    zip<Self extends OptionOperand, Other extends OptionOperand>(
        this: Self,
        other: Other
    ): ZipOption<Self, Other>;
    zip<U>(
        other: Option<U> | PromiseLike<Option<U>>
    ): Option<[T, U]> | AsyncOption<[T, U]>;

    /**
     * Unzips an `Option` containing a tuple of two values.
     *
     * Returns `[Some(a), Some(b)]` for `Some([a, b])`, or `[None, None]` for `None`.
     */
    unzip<T, U>(this: Option<[T, U]>): [Option<T>, Option<U>];

    /**
     * Matches the `Option` with two functions, one for each variant.
     */
    match<U>(handlers: { Some: (val: T) => U; None: () => U }): U;
}
