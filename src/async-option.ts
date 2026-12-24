import { AsyncContainer } from './async-container';
import { AsyncResultImpl } from './async-result';
import {
    backing,
    isOptionOperand,
    isAsyncOptionOperand,
    combineConcurrently
} from './utils';
import type { AsyncOption, AsyncResult, Option, Result } from './types';

export type { AsyncOption } from './types';

export interface AsyncOptionImpl<T> extends AsyncContainer<Option<T>, T> {}

export class AsyncOptionImpl<T> implements AsyncOption<T> {
    constructor(readonly promise: PromiseLike<Option<T>>) {}

    isSome(): Promise<boolean> {
        return this.then((opt) => opt.isSome());
    }

    isSomeAnd(f: (val: T) => boolean): Promise<boolean> {
        return this.then((opt) => opt.isSomeAnd(f));
    }

    isNone(): Promise<boolean> {
        return this.then((opt) => opt.isNone());
    }

    isNoneOr(f: (val: T) => boolean): Promise<boolean> {
        return this.then((opt) => opt.isNoneOr(f));
    }

    expect(msg: string): Promise<T> {
        return this.then((opt) => opt.expect(msg));
    }

    unwrap(): Promise<T> {
        return this.then((opt) => opt.unwrap());
    }

    unwrapOr(defaultVal: T): Promise<T> {
        return this.then((opt) => opt.unwrapOr(defaultVal));
    }

    unwrapOrElse(f: () => T): Promise<T> {
        return this.then((opt) => opt.unwrapOrElse(f));
    }

    unwrapOrElseAsync(f: () => PromiseLike<T>): Promise<T> {
        return this.then((opt) => opt.unwrapOrElseAsync(f));
    }

    map<U>(f: (val: T) => U): AsyncOption<U> {
        return new AsyncOptionImpl(this.then((opt) => opt.map(f)));
    }

    mapAsync<U>(f: (val: T) => PromiseLike<U>): AsyncOption<U> {
        return new AsyncOptionImpl(
            this.then((opt) => backing(opt.mapAsync(f)))
        );
    }

    inspect(f: (val: T) => void): AsyncOption<T> {
        return new AsyncOptionImpl(this.then((opt) => opt.inspect(f)));
    }

    inspectAsync(f: (val: T) => PromiseLike<void>): AsyncOption<T> {
        return new AsyncOptionImpl(
            this.then((opt) => backing(opt.inspectAsync(f)))
        );
    }

    mapOr<U>(defaultVal: U, f: (val: T) => U): Promise<U> {
        return this.then((opt) => opt.mapOr(defaultVal, f));
    }

    mapOrElse<U>(defaultF: () => U, f: (val: T) => U): Promise<U> {
        return this.then((opt) => opt.mapOrElse(defaultF, f));
    }

    mapOrElseAsync<U>(
        defaultF: () => PromiseLike<U>,
        f: (val: T) => PromiseLike<U>
    ): Promise<U> {
        return this.then((opt) => opt.mapOrElseAsync(defaultF, f));
    }

    okOr<E>(err: E): AsyncResult<T, E> {
        return new AsyncResultImpl(this.then((opt) => opt.okOr(err)));
    }

    okOrElse<E>(errF: () => E): AsyncResult<T, E> {
        return new AsyncResultImpl(this.then((opt) => opt.okOrElse(errF)));
    }

    okOrElseAsync<E>(errF: () => PromiseLike<E>): AsyncResult<T, E> {
        return new AsyncResultImpl(
            this.then((opt) => backing(opt.okOrElseAsync(errF)))
        );
    }

    async *iter(): AsyncIterableIterator<Awaited<T>, undefined, unknown> {
        const opt = await this.promise;
        if (opt.isSome()) yield opt.unwrap();
    }

    eq<U>(
        other: Option<U> | PromiseLike<Option<U>>,
        someEq?: (a: T, b: U) => boolean
    ): Promise<boolean> {
        return combineConcurrently(this.promise, other, (left, right) =>
            left.eq(right, someEq)
        );
    }

    and<U>(optb: Option<U> | PromiseLike<Option<U>>): AsyncOption<U> {
        if (!isOptionOperand(optb))
            return this.#combineAsync(optb, (left, right) => left.and(right));
        return new AsyncOptionImpl(this.then((opt) => opt.and(optb)));
    }

    andThen<U>(f: (val: T) => Option<U>): AsyncOption<U> {
        return new AsyncOptionImpl(this.then((opt) => opt.andThen(f)));
    }

    andThenAsync<U>(f: (val: T) => PromiseLike<Option<U>>): AsyncOption<U> {
        return new AsyncOptionImpl(
            this.then((opt) => backing(opt.andThenAsync(f)))
        );
    }

    filter(predicate: (val: T) => boolean): AsyncOption<T> {
        return new AsyncOptionImpl(this.then((opt) => opt.filter(predicate)));
    }

    filterAsync(predicate: (val: T) => PromiseLike<boolean>): AsyncOption<T> {
        return new AsyncOptionImpl(
            this.then((opt) => backing(opt.filterAsync(predicate)))
        );
    }

    or<T2>(optb: Option<T2> | PromiseLike<Option<T2>>): AsyncOption<T | T2> {
        if (!isOptionOperand(optb))
            return this.#combineAsync(optb, (left, right) => left.or(right));
        return new AsyncOptionImpl(this.then((opt) => opt.or(optb)));
    }

    orElse<T2>(f: () => Option<T2>): AsyncOption<T | T2> {
        return new AsyncOptionImpl(this.then((opt) => opt.orElse(f)));
    }

    orElseAsync<T2>(f: () => PromiseLike<Option<T2>>): AsyncOption<T | T2> {
        return new AsyncOptionImpl(
            this.then((opt) => backing(opt.orElseAsync(f)))
        );
    }

    xor<T2>(optb: Option<T2> | PromiseLike<Option<T2>>): AsyncOption<T | T2> {
        if (!isOptionOperand(optb))
            return this.#combineAsync(optb, (left, right) => left.xor(right));
        return new AsyncOptionImpl(this.then((opt) => opt.xor(optb)));
    }

    flatten<U>(this: AsyncOptionImpl<Option<U>>): AsyncOption<U> {
        return new AsyncOptionImpl(this.then((opt) => opt.flatten()));
    }

    transpose<T, E>(
        this: AsyncOptionImpl<Result<T, E>>
    ): AsyncResult<Option<T>, E> {
        return new AsyncResultImpl(this.then((opt) => opt.transpose()));
    }

    zip<U>(other: Option<U> | PromiseLike<Option<U>>): AsyncOption<[T, U]> {
        if (!isOptionOperand(other))
            return this.#combineAsync(other, (left, right) => left.zip(right));
        return new AsyncOptionImpl(this.then((opt) => opt.zip(other)));
    }

    #combineAsync<U, R>(
        other: PromiseLike<Option<U>>,
        combine: (left: Option<T>, right: Option<U>) => Option<R>
    ): AsyncOption<R> {
        return new AsyncOptionImpl(
            combineConcurrently(
                this.promise,
                isAsyncOptionOperand(other) ? other.promise : other,
                combine
            )
        );
    }

    unzip<T, U>(
        this: AsyncOptionImpl<[T, U]>
    ): [AsyncOption<T>, AsyncOption<U>] {
        const pair = this.then((opt) => opt.unzip());
        const second = pair.then(([, b]) => b);
        // The first half already reports a source rejection. Without this,
        // awaiting the halves in order leaves the second one unhandled.
        second.catch(() => undefined);
        return [
            new AsyncOptionImpl(pair.then(([a]) => a)),
            new AsyncOptionImpl(second)
        ];
    }

    match<U>(handlers: { Some: (val: T) => U; None: () => U }): Promise<U> {
        return this.then((opt) => opt.match(handlers));
    }
}

// As in option.ts and result.ts, `extends` would slow down construction in V8.
Object.setPrototypeOf(AsyncOptionImpl.prototype, AsyncContainer.prototype);
