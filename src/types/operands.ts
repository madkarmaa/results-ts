import type { AsyncOption } from './async-option';
import type { AsyncResult } from './async-result';
import type { Option } from './option';
import type { Result } from './result';

// TypeScript can call an overload on a union of receivers only if it is the same
// for each of them. These types read both sides from `this` and the operand, so
// `Result<number, never> | Result<never, string>` can use `and` and `or`.
export type ResultOperand =
    Result<unknown, unknown> | PromiseLike<Result<unknown, unknown>>;
export type OptionOperand = Option<unknown> | PromiseLike<Option<unknown>>;

type Settled<C> = C extends PromiseLike<infer Inner> ? Inner : C;
type OkOf<R> = Settled<R> extends Result<infer T, unknown> ? T : never;
type ErrOf<R> = Settled<R> extends Result<unknown, infer E> ? E : never;
type SomeOf<O> = Settled<O> extends Option<infer T> ? T : never;

/** `Async` if either side is promise-like, otherwise `Sync`. */
type Lifted<Self, Other, Sync, Async> =
    Self extends PromiseLike<unknown>
        ? Async
        : Other extends PromiseLike<unknown>
          ? Async
          : Sync;
type LiftedResult<Self, Other, T, E> = Lifted<
    Self,
    Other,
    Result<T, E>,
    AsyncResult<T, E>
>;
type LiftedOption<Self, Other, T> = Lifted<
    Self,
    Other,
    Option<T>,
    AsyncOption<T>
>;

export type AndResult<Self, Other> = LiftedResult<
    Self,
    Other,
    OkOf<Other>,
    ErrOf<Self> | ErrOf<Other>
>;
export type OrResult<Self, Other> = LiftedResult<
    Self,
    Other,
    OkOf<Self> | OkOf<Other>,
    ErrOf<Other>
>;
export type AndOption<Self, Other> = LiftedOption<Self, Other, SomeOf<Other>>;
export type OrOption<Self, Other> = LiftedOption<
    Self,
    Other,
    SomeOf<Self> | SomeOf<Other>
>;
export type ZipOption<Self, Other> = LiftedOption<
    Self,
    Other,
    [SomeOf<Self>, SomeOf<Other>]
>;
