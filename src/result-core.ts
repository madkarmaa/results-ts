import { PanicError } from './errors';
import { ASYNC_START, EMPTY_ITERATOR, OneItemIterator } from './utils';
import {
    assertFunction,
    assertObject,
    assertString,
    describePayload,
    formatPayload
} from './utils/guards';
import type { ErrResult, Matched, OkResult } from './types';

// Methods that need only a `Result`'s public variant and payload.
export abstract class ResultCore<T, E> {
    abstract get _isOk(): boolean;
    abstract unwrap(): T;
    abstract unwrapErr(): E;

    get [Symbol.toStringTag]() {
        return this._isOk ? `Result Ok` : `Result Err`;
    }

    toString(): string {
        return this._isOk
            ? `Ok(${formatPayload(this.unwrap())})`
            : `Err(${formatPayload(this.unwrapErr())})`;
    }

    isOk(): this is OkResult<T, never> {
        return this._isOk;
    }

    isOkAnd<U extends T>(f: (val: T) => val is U): this is OkResult<U, E>;
    isOkAnd(f: (val: T) => boolean): this is OkResult<T, E> & Matched;
    isOkAnd(f: (val: T) => boolean): this is OkResult<T, E> & Matched {
        assertFunction(f);
        return this._isOk && f(this.unwrap());
    }

    isErr(): this is ErrResult<never, E> {
        return !this._isOk;
    }

    isErrAnd<F extends E>(f: (err: E) => err is F): this is ErrResult<T, F>;
    isErrAnd(f: (err: E) => boolean): this is ErrResult<T, E> & Matched;
    isErrAnd(f: (err: E) => boolean): this is ErrResult<T, E> & Matched {
        assertFunction(f);
        return !this._isOk && f(this.unwrapErr());
    }

    mapOr<U>(fallback: U, f: (val: T) => U): U {
        assertFunction(f, "Argument 'f'");
        return this._isOk ? f(this.unwrap()) : fallback;
    }

    mapOrElse<U>(fallbackFn: (err: E) => U, f: (val: T) => U): U {
        assertFunction(fallbackFn, "Argument 'fallbackFn'");
        assertFunction(f, "Argument 'f'");
        return this._isOk ? f(this.unwrap()) : fallbackFn(this.unwrapErr());
    }

    mapOrElseAsync<U>(
        fallbackFn: (err: E) => PromiseLike<U>,
        f: (val: T) => PromiseLike<U>
    ): Promise<U> {
        assertFunction(fallbackFn, "Argument 'fallbackFn'");
        assertFunction(f, "Argument 'f'");
        return ASYNC_START.then(() => this.mapOrElse(fallbackFn, f));
    }

    iter(): IterableIterator<T> {
        return this._isOk ? new OneItemIterator(this.unwrap()) : EMPTY_ITERATOR;
    }

    expect(msg: string): T {
        assertString(msg);
        if (!this._isOk) {
            const error = this.unwrapErr();
            throw new PanicError(`${msg}: ${describePayload(error)}`, {
                cause: error
            });
        }
        return this.unwrap();
    }

    expectErr(msg: string): E {
        assertString(msg);
        if (this._isOk) {
            const value = this.unwrap();
            throw new PanicError(`${msg}: ${describePayload(value)}`, {
                cause: value
            });
        }
        return this.unwrapErr();
    }

    unwrapOr<T2>(fallback: T2): T | T2 {
        return this._isOk ? this.unwrap() : fallback;
    }

    unwrapOrElse<T2>(f: (err: E) => T2): T | T2 {
        assertFunction(f);
        return this._isOk ? this.unwrap() : f(this.unwrapErr());
    }

    unwrapOrElseAsync<T2>(f: (err: E) => PromiseLike<T2>): Promise<T | T2> {
        assertFunction(f);
        return this._isOk
            ? Promise.resolve(this.unwrap())
            : ASYNC_START.then(() => f(this.unwrapErr()));
    }

    match<U>(handlers: { Ok: (val: T) => U; Err: (err: E) => U }): U {
        assertObject(handlers);

        const { Ok: okHandler, Err: errHandler } = handlers;
        assertFunction(okHandler, 'Handler for Ok');
        assertFunction(errHandler, 'Handler for Err');

        return this._isOk
            ? okHandler(this.unwrap())
            : errHandler(this.unwrapErr());
    }
}
