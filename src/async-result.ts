import { AsyncContainer } from './async-container';
import { AsyncOptionImpl } from './async-option';
import {
    backing,
    isResultOperand,
    isAsyncResultOperand,
    combineConcurrently
} from './utils';
import type { AsyncOption, AsyncResult, Option, Result } from './types';

export { catchUnwindAsync } from './catch-unwind-async';
export type { AsyncResult } from './types';

export interface AsyncResultImpl<T, E> extends AsyncContainer<
    Result<T, E>,
    T
> {}

export class AsyncResultImpl<T, E> implements AsyncResult<T, E> {
    constructor(readonly promise: PromiseLike<Result<T, E>>) {}

    isOk(): Promise<boolean> {
        return this.then((res) => res.isOk());
    }

    isOkAnd(f: (val: T) => boolean): Promise<boolean> {
        return this.then((res) => res.isOkAnd(f));
    }

    isErr(): Promise<boolean> {
        return this.then((res) => res.isErr());
    }

    isErrAnd(f: (err: E) => boolean): Promise<boolean> {
        return this.then((res) => res.isErrAnd(f));
    }

    ok(): AsyncOption<T> {
        return new AsyncOptionImpl(this.then((res) => res.ok()));
    }

    err(): AsyncOption<E> {
        return new AsyncOptionImpl(this.then((res) => res.err()));
    }

    map<U>(f: (val: T) => U): AsyncResult<U, E> {
        return new AsyncResultImpl(this.then((res) => res.map(f)));
    }

    mapAsync<U>(f: (val: T) => PromiseLike<U>): AsyncResult<U, E> {
        return new AsyncResultImpl(
            this.then((res) => backing(res.mapAsync(f)))
        );
    }

    mapOr<U>(fallback: U, f: (val: T) => U): Promise<U> {
        return this.then((res) => res.mapOr(fallback, f));
    }

    mapOrElse<U>(fallbackFn: (err: E) => U, f: (val: T) => U): Promise<U> {
        return this.then((res) => res.mapOrElse(fallbackFn, f));
    }

    mapOrElseAsync<U>(
        fallbackFn: (err: E) => PromiseLike<U>,
        f: (val: T) => PromiseLike<U>
    ): Promise<U> {
        return this.then((res) => res.mapOrElseAsync(fallbackFn, f));
    }

    mapErr<F>(f: (err: E) => F): AsyncResult<T, F> {
        return new AsyncResultImpl(this.then((res) => res.mapErr(f)));
    }

    mapErrAsync<F>(f: (err: E) => PromiseLike<F>): AsyncResult<T, F> {
        return new AsyncResultImpl(
            this.then((res) => backing(res.mapErrAsync(f)))
        );
    }

    inspect(f: (val: T) => void): AsyncResult<T, E> {
        return new AsyncResultImpl(this.then((res) => res.inspect(f)));
    }

    inspectAsync(f: (val: T) => PromiseLike<void>): AsyncResult<T, E> {
        return new AsyncResultImpl(
            this.then((res) => backing(res.inspectAsync(f)))
        );
    }

    inspectErr(f: (err: E) => void): AsyncResult<T, E> {
        return new AsyncResultImpl(this.then((res) => res.inspectErr(f)));
    }

    inspectErrAsync(f: (err: E) => PromiseLike<void>): AsyncResult<T, E> {
        return new AsyncResultImpl(
            this.then((res) => backing(res.inspectErrAsync(f)))
        );
    }

    async *iter(): AsyncIterableIterator<Awaited<T>, undefined, unknown> {
        const res = await this.promise;
        if (res.isOk()) yield res.unwrap();
    }

    eq<T2, E2>(
        other: Result<T2, E2> | PromiseLike<Result<T2, E2>>,
        okEq?: (a: T, b: T2) => boolean,
        errEq?: (a: E, b: E2) => boolean
    ): Promise<boolean> {
        return combineConcurrently(this.promise, other, (left, right) =>
            left.eq(right, okEq, errEq)
        );
    }

    expect(msg: string): Promise<T> {
        return this.then((res) => res.expect(msg));
    }

    unwrap(): Promise<T> {
        return this.then((res) => res.unwrap());
    }

    expectErr(msg: string): Promise<E> {
        return this.then((res) => res.expectErr(msg));
    }

    unwrapErr(): Promise<E> {
        return this.then((res) => res.unwrapErr());
    }

    and<U, E2>(
        res: Result<U, E2> | PromiseLike<Result<U, E2>>
    ): AsyncResult<U, E | E2> {
        if (!isResultOperand(res))
            return this.#combineAsync(res, (left, right) => left.and(right));
        return new AsyncResultImpl(this.then((r) => r.and(res)));
    }

    andThen<U, F>(f: (val: T) => Result<U, F>): AsyncResult<U, E | F> {
        return new AsyncResultImpl(this.then((res) => res.andThen(f)));
    }

    andThenAsync<U, F>(
        f: (val: T) => PromiseLike<Result<U, F>>
    ): AsyncResult<U, E | F> {
        return new AsyncResultImpl(
            this.then((res) => backing(res.andThenAsync(f)))
        );
    }

    or<T2, F>(
        res: Result<T2, F> | PromiseLike<Result<T2, F>>
    ): AsyncResult<T | T2, F> {
        if (!isResultOperand(res))
            return this.#combineAsync(res, (left, right) => left.or(right));
        return new AsyncResultImpl(this.then((r) => r.or(res)));
    }

    #combineAsync<U, F, R, G>(
        other: PromiseLike<Result<U, F>>,
        combine: (left: Result<T, E>, right: Result<U, F>) => Result<R, G>
    ): AsyncResult<R, G> {
        return new AsyncResultImpl(
            combineConcurrently(
                this.promise,
                isAsyncResultOperand(other) ? other.promise : other,
                combine
            )
        );
    }

    orElse<T2, F>(f: (err: E) => Result<T2, F>): AsyncResult<T | T2, F> {
        return new AsyncResultImpl(this.then((res) => res.orElse(f)));
    }

    orElseAsync<T2, F>(
        f: (err: E) => PromiseLike<Result<T2, F>>
    ): AsyncResult<T | T2, F> {
        return new AsyncResultImpl(
            this.then((res) => backing(res.orElseAsync(f)))
        );
    }

    unwrapOr<T2>(fallback: T2): Promise<T | T2> {
        return this.then((res) => res.unwrapOr(fallback));
    }

    unwrapOrElse<T2>(f: (err: E) => T2): Promise<T | T2> {
        return this.then((res) => res.unwrapOrElse(f));
    }

    unwrapOrElseAsync<T2>(f: (err: E) => PromiseLike<T2>): Promise<T | T2> {
        return this.then((res) => res.unwrapOrElseAsync(f));
    }

    flatten<U, F>(
        this: AsyncResultImpl<Result<U, F>, E>
    ): AsyncResult<U, E | F> {
        return new AsyncResultImpl(this.then((res) => res.flatten()));
    }

    transpose<T, E>(
        this: AsyncResultImpl<Option<T>, E>
    ): AsyncOption<Result<T, E>> {
        return new AsyncOptionImpl(this.then((res) => res.transpose()));
    }

    match<U>(handlers: { Ok: (val: T) => U; Err: (err: E) => U }): Promise<U> {
        return this.then((res) => res.match(handlers));
    }
}

// As in option.ts and result.ts, `extends` would slow down construction in V8.
Object.setPrototypeOf(AsyncResultImpl.prototype, AsyncContainer.prototype);
