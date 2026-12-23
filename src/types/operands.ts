import type { AsyncOption } from './async-option';
import type { AsyncResult } from './async-result';
import type { Option, Result } from '../companions';

// TypeScript can call an overload on a union of receivers only if it is the same
// for each of them. These types read both sides from `this` and the operand, so
// `Result<number, never> | Result<never, string>` can use `and` and `or`.
// Overloads for plain operands come before it, because they also infer literals
// from the expected type.
/** @internal */
export type ResultOperand =
    Result<unknown, unknown> | PromiseLike<Result<unknown, unknown>>;
/** @internal */
export type OptionOperand = Option<unknown> | PromiseLike<Option<unknown>>;

/** `never` for `any`, which would match this overload before the plain ones. @internal */
export type NotAny<T> = 0 extends 1 & T ? never : T;

/** @internal */
type Settled<C> = C extends PromiseLike<infer Inner> ? Inner : C;
/** @internal */
export type OkOf<R> = Settled<R> extends Result<infer T, unknown> ? T : never;
/** @internal */
export type ErrOf<R> = Settled<R> extends Result<unknown, infer E> ? E : never;
/** @internal */
export type SomeOf<O> = Settled<O> extends Option<infer T> ? T : never;

/** `Async` if either side is promise-like, otherwise `Sync`. @internal */
type Lifted<Self, Other, Sync, Async> =
    Self extends PromiseLike<unknown>
        ? Async
        : Other extends PromiseLike<unknown>
          ? Async
          : Sync;
/** @internal */
type LiftedResult<Self, Other, T, E> = Lifted<
    Self,
    Other,
    Result<T, E>,
    AsyncResult<T, E>
>;
/** @internal */
type LiftedOption<Self, Other, T> = Lifted<
    Self,
    Other,
    Option<T>,
    AsyncOption<T>
>;

/** @internal */
export type AndResult<Self, Other> = LiftedResult<
    Self,
    Other,
    OkOf<Other>,
    ErrOf<Self> | ErrOf<Other>
>;
/** @internal */
export type OrResult<Self, Other> = LiftedResult<
    Self,
    Other,
    OkOf<Self> | OkOf<Other>,
    ErrOf<Other>
>;
/** @internal */
export type AndOption<Self, Other> = LiftedOption<Self, Other, SomeOf<Other>>;
/** @internal */
export type OrOption<Self, Other> = LiftedOption<
    Self,
    Other,
    SomeOf<Self> | SomeOf<Other>
>;
/** @internal */
export type ZipOption<Self, Other> = LiftedOption<
    Self,
    Other,
    [SomeOf<Self>, SomeOf<Other>]
>;
