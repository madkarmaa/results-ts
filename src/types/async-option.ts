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
 * An awaitable wrapper around `Option<T>` with chainable methods.
 *
 * `and`, `or`, `xor`, and `zip` accept sync or promise-like operands. Async
 * operands resolve concurrently with the receiver. Either rejection propagates.
 *
 * `AsyncOption` omits `insert`, `getOrInsert`, `getOrInsertWith`,
 * `getOrInsertWithAsync`, `take`, `takeIf`, and `replace`.
 * Await the wrapper to get an `Option`, then call its mutation methods.
 *
 * Methods that throw on `Option` reject on `AsyncOption`.
 * For example, `unwrap` rejects on `None`, and `flatten` rejects a non-nested value.
 */
export interface AsyncOption<T> extends PromiseLike<Option<T>> {
    /**
     * Resolves to the contained option's string representation.
     * Call with `await option.toString()`; implicit string conversion does not await it.
     */
    toString(): Promise<string>;

    /**
     * Returns a `Promise` that resolves to `true` if the option is a `Some` value.
     */
    isSome(): Promise<boolean>;

    /**
     * Returns a `Promise` that resolves to `true` if the option is a `Some` and its value matches the predicate.
     */
    isSomeAnd(f: (val: T) => boolean): Promise<boolean>;

    /**
     * Returns a `Promise` that resolves to `true` if the option is a `None` value.
     */
    isNone(): Promise<boolean>;

    /**
     * Returns a `Promise` that resolves to `true` if the option is a `None` or its value matches the predicate.
     */
    isNoneOr(f: (val: T) => boolean): Promise<boolean>;

    /**
     * Returns the contained `Some` value.
     *
     * @throws Rejects with `PanicError` if the value is a `None` with a custom panic message provided by `msg`.
     */
    expect(msg: string): Promise<T>;

    /**
     * Returns the contained `Some` value.
     *
     * @throws Rejects with `PanicError` if the self value equals `None`.
     */
    unwrap(): Promise<T>;

    /**
     * Returns the contained `Some` value or a provided default.
     */
    unwrapOr(defaultVal: T): Promise<T>;

    /**
     * Returns the contained `Some` value, or calls `f` on `None`.
     */
    unwrapOrElse(f: () => T): Promise<T>;

    /**
     * Returns the `Some` value, or awaits `f` on `None`.
     */
    unwrapOrElseAsync(f: () => PromiseLike<T>): Promise<T>;

    /**
     * Maps an `AsyncOption<T>` to `AsyncOption<U>` by applying a function to a contained value.
     */
    map<U>(f: (val: T) => U): AsyncOption<U>;

    /**
     * Async version of `map`. Maps an `AsyncOption<T>` to `AsyncOption<U>` by applying an async function to a contained value.
     */
    mapAsync<U>(f: (val: T) => PromiseLike<U>): AsyncOption<U>;

    /**
     * Calls `f` with the `Some` value and returns the original option.
     *
     * Returns the original option.
     */
    inspect(f: (val: T) => void): AsyncOption<T>;

    /**
     * Awaits `f` with the `Some` value and returns the original option.
     */
    inspectAsync(f: (val: T) => PromiseLike<void>): AsyncOption<T>;

    /**
     * Returns the fallback on `None`, or calls `f` with the `Some` value.
     */
    mapOr<U>(defaultVal: U, f: (val: T) => U): Promise<U>;

    /**
     * Calls `defaultF` on `None`, or calls `f` with the `Some` value.
     */
    mapOrElse<U>(defaultF: () => U, f: (val: T) => U): Promise<U>;

    /**
     * Awaits `defaultF` on `None`, or awaits `f` with the `Some` value.
     */
    mapOrElseAsync<U>(
        defaultF: () => PromiseLike<U>,
        f: (val: T) => PromiseLike<U>
    ): Promise<U>;

    /**
     * Transforms the `AsyncOption<T>` into an `AsyncResult<T, E>`, mapping `Some(v)` to `Ok(v)` and `None` to `Err(err)`.
     */
    okOr<E>(err: E): AsyncResult<T, E>;

    /**
     * Transforms the `AsyncOption<T>` into an `AsyncResult<T, E>`, mapping `Some(v)` to `Ok(v)` and `None` to `Err(err())`.
     */
    okOrElse<E>(errF: () => E): AsyncResult<T, E>;

    /**
     * Async version of `okOrElse`. Transforms the `AsyncOption<T>` into an `AsyncResult<T, E>`, mapping `Some(v)` to `Ok(v)` and `None` to `Err(await errF())`.
     */
    okOrElseAsync<E>(errF: () => PromiseLike<E>): AsyncResult<T, E>;

    /**
     * Returns an async iterator that yields the `Some` value once, or nothing for `None`.
     * Promise-like payloads are awaited. Source and payload rejections propagate.
     */
    iter(): AsyncIterableIterator<Awaited<T>, undefined, unknown>;

    /**
     * Same as `iter`. Lets `for await...of` read the contained value.
     */
    [Symbol.asyncIterator](): AsyncIterableIterator<
        Awaited<T>,
        undefined,
        unknown
    >;

    /**
     * Resolves to `true` if both options are `None`, or both are `Some` with equal values.
     *
     * Values are compared as in `Option.eq`.
     */
    eq<U>(
        other: Option<U> | PromiseLike<Option<U>>,
        someEq?: (a: T, b: U) => boolean
    ): Promise<boolean>;

    /**
     * Returns `None` if the option is `None`, otherwise returns `optb`.
     */
    and<U>(optb: Option<U>): AsyncOption<U>;
    and<U>(optb: PromiseLike<Option<U>>): AsyncOption<U>;
    and<Self extends OptionOperand, Other extends OptionOperand>(
        this: Self,
        optb: NotAny<Other>
    ): AndOption<Self, Other>;
    and<U>(optb: Option<U> | PromiseLike<Option<U>>): AsyncOption<U>;

    /**
     * Returns `None` if the option is `None`, otherwise calls `f` with the wrapped value and returns the result.
     */
    andThen<U>(f: (val: T) => Option<U>): AsyncOption<U>;

    /**
     * Async version of `andThen`. Returns `None` if the option is `None`, otherwise calls async `f` with the wrapped value and returns the result.
     */
    andThenAsync<U>(f: (val: T) => PromiseLike<Option<U>>): AsyncOption<U>;

    /**
     * Returns `None` if the option is `None`, otherwise calls `predicate` with the wrapped value and returns:
     * - `Some(t)` if `predicate` returns `true` (where `t` is the wrapped value), and
     * - `None` if `predicate` returns `false`.
     */
    filter(predicate: (val: T) => boolean): AsyncOption<T>;

    /**
     * Async version of `filter`. Returns `None` if the option is `None`, otherwise calls async `predicate` with the wrapped value and returns:
     * - `Some(t)` if `predicate` resolves to `true` (where `t` is the wrapped value), and
     * - `None` if `predicate` resolves to `false`.
     */
    filterAsync(predicate: (val: T) => PromiseLike<boolean>): AsyncOption<T>;

    /**
     * Returns the option if it contains a value, otherwise returns `optb`.
     */
    or<T2>(optb: Option<T2>): AsyncOption<T | T2>;
    or<T2>(optb: PromiseLike<Option<T2>>): AsyncOption<T | T2>;
    or<Self extends OptionOperand, Other extends OptionOperand>(
        this: Self,
        optb: NotAny<Other>
    ): OrOption<Self, Other>;
    or<T2>(optb: Option<T2> | PromiseLike<Option<T2>>): AsyncOption<T | T2>;

    /**
     * Returns the option if it contains a value, otherwise calls `f` and returns the result.
     */
    orElse<T2>(f: () => Option<T2>): AsyncOption<T | T2>;

    /**
     * Async version of `orElse`. Returns the option if it contains a value, otherwise calls async `f` and returns the result.
     */
    orElseAsync<T2>(f: () => PromiseLike<Option<T2>>): AsyncOption<T | T2>;

    /**
     * Returns `Some` if exactly one of `this`, `optb` is `Some`, otherwise returns `None`.
     */
    xor<T2>(optb: Option<T2>): AsyncOption<T | T2>;
    xor<T2>(optb: PromiseLike<Option<T2>>): AsyncOption<T | T2>;
    xor<Self extends OptionOperand, Other extends OptionOperand>(
        this: Self,
        optb: NotAny<Other>
    ): OrOption<Self, Other>;
    xor<T2>(optb: Option<T2> | PromiseLike<Option<T2>>): AsyncOption<T | T2>;

    /**
     * Converts from `AsyncOption<Option<T>>` to `AsyncOption<T>`.
     *
     * **Async note:** If the inner value is not an `Option`, this produces a rejected `Promise`
     * with `FlattenError` rather than a synchronous throw.
     */
    flatten<U>(this: AsyncOption<Option<U>>): AsyncOption<U>;

    /**
     * Transposes an `AsyncOption` of a `Result` into an `AsyncResult` of an `Option`.
     *
     * **Async note:** If the inner value is not a `Result`, this produces a rejected `Promise`
     * with `TransposeError` rather than a synchronous throw.
     */
    transpose<T, E>(this: AsyncOption<Result<T, E>>): AsyncResult<Option<T>, E>;

    /**
     * Combines the resolved option with another option into a tuple of their values.
     *
     * Resolves to `Some([a, b])` if both options are `Some`, otherwise resolves to `None`.
     */
    zip<U>(other: Option<U>): AsyncOption<[T, U]>;
    zip<U>(other: PromiseLike<Option<U>>): AsyncOption<[T, U]>;
    zip<Self extends OptionOperand, Other extends OptionOperand>(
        this: Self,
        other: NotAny<Other>
    ): ZipOption<Self, Other>;
    zip<U>(other: Option<U> | PromiseLike<Option<U>>): AsyncOption<[T, U]>;

    /**
     * Unzips an `AsyncOption` containing a tuple of two values.
     *
     * Returns two async options. They resolve to `Some(a)` and `Some(b)` for
     * `Some([a, b])`, or both resolve to `None` for `None`.
     */
    unzip<T, U>(this: AsyncOption<[T, U]>): [AsyncOption<T>, AsyncOption<U>];

    /**
     * Matches the `Option` with two functions, one for each variant.
     */
    match<U>(handlers: { Some: (val: T) => U; None: () => U }): Promise<U>;
}
