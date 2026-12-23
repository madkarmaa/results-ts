import {
    FlattenError,
    InvalidArgumentError,
    PanicError,
    TransposeError
} from './errors';
import { AsyncResultImpl } from './async-result';
import { None, Some } from './option';
import { Err, Ok } from './result';
import {
    ASYNC_START,
    EMPTY_ITERATOR,
    OneItemIterator,
    isOptionOperand,
    isResultOperand,
    payloadEq
} from './utils';
import {
    assertFunction,
    assertObject,
    assertString,
    formatPayload
} from './utils/guards';
import { INSPECT, type Inspect, inspectVariant } from './utils/inspect';
import type {
    Matched,
    AsyncResult,
    NoneOption,
    Option,
    Result,
    SomeOption
} from './types';

// Methods that need only an `Option`'s public variant and payload. Import this
// module through `option.ts`, which must finish loading its base class first.
export abstract class OptionCore<T> {
    abstract get _isSome(): boolean;
    abstract unwrap(): T;
    abstract insert(value: T): T;
    abstract take(): Option<T>;

    get [Symbol.toStringTag]() {
        return this._isSome ? `Option Some` : `Option None`;
    }

    toString(): string {
        return this._isSome ? `Some(${formatPayload(this.unwrap())})` : `None`;
    }

    [INSPECT](depth: number | null, options: object, inspect: Inspect): string {
        return this._isSome
            ? inspectVariant(
                  this,
                  'Some',
                  this.unwrap(),
                  depth,
                  options,
                  inspect
              )
            : 'None';
    }

    [Symbol.iterator](): IterableIterator<T> {
        return this.iter();
    }

    eq<U>(
        other: Option<U>,
        someEq: (a: T, b: U) => boolean = payloadEq
    ): boolean {
        assertFunction(someEq, "Argument 'someEq'");
        if (!isOptionOperand(other))
            throw new InvalidArgumentError('Argument must be an Option');

        if (this._isSome !== other._isSome) return false;
        return !this._isSome || someEq(this.unwrap(), other.unwrap());
    }

    isSome(): this is SomeOption<T> {
        return this._isSome;
    }

    isSomeAnd<U extends T>(f: (val: T) => val is U): this is SomeOption<U>;
    isSomeAnd(f: (val: T) => boolean): this is SomeOption<T> & Matched;
    isSomeAnd(f: (val: T) => boolean): this is SomeOption<T> & Matched {
        assertFunction(f);
        return this._isSome && f(this.unwrap());
    }

    isNone(): this is NoneOption<T> {
        return !this._isSome;
    }

    isNoneOr(f: (val: T) => boolean): boolean {
        assertFunction(f);
        return !this._isSome || f(this.unwrap());
    }

    expect(msg: string): T {
        assertString(msg);
        if (!this._isSome) throw new PanicError(msg);
        return this.unwrap();
    }

    unwrapOr(defaultVal: T): T {
        return this._isSome ? this.unwrap() : defaultVal;
    }

    unwrapOrElse(f: () => T): T {
        assertFunction(f);
        return this._isSome ? this.unwrap() : f();
    }

    unwrapOrElseAsync(f: () => PromiseLike<T>): Promise<T> {
        assertFunction(f);
        return this._isSome
            ? Promise.resolve(this.unwrap())
            : ASYNC_START.then(() => f());
    }

    mapOr<U>(defaultVal: U, f: (val: T) => U): U {
        assertFunction(f);
        return this._isSome ? f(this.unwrap()) : defaultVal;
    }

    mapOrElse<U>(defaultF: () => U, f: (val: T) => U): U {
        assertFunction(defaultF, "Argument 'defaultF'");
        assertFunction(f, "Argument 'f'");
        return this._isSome ? f(this.unwrap()) : defaultF();
    }

    mapOrElseAsync<U>(
        defaultF: () => PromiseLike<U>,
        f: (val: T) => PromiseLike<U>
    ): Promise<U> {
        assertFunction(defaultF, "Argument 'defaultF'");
        assertFunction(f, "Argument 'f'");
        if (!this._isSome) return ASYNC_START.then(() => defaultF());

        const value = this.unwrap();
        return ASYNC_START.then(() => f(value));
    }

    okOr<E>(err: E): Result<T, E> {
        return this._isSome ? Ok(this.unwrap()) : Err(err);
    }

    okOrElse<E>(errF: () => E): Result<T, E> {
        assertFunction(errF);
        return this._isSome ? Ok(this.unwrap()) : Err(errF());
    }

    okOrElseAsync<E>(errF: () => PromiseLike<E>): AsyncResult<T, E> {
        assertFunction(errF);
        return new AsyncResultImpl(
            this._isSome
                ? Promise.resolve(Ok(this.unwrap()))
                : ASYNC_START.then(() => errF()).then(Err)
        );
    }

    getOrInsert(value: T): T {
        return this._isSome ? this.unwrap() : this.insert(value);
    }

    getOrInsertWith(f: () => T): T {
        assertFunction(f);
        return this._isSome ? this.unwrap() : this.insert(f());
    }

    takeIf(predicate: (val: T) => boolean): Option<T> {
        assertFunction(predicate);
        if (!this._isSome) return None();

        const value = this.unwrap();
        if (!predicate(value)) return None();

        this.take();
        return Some(value);
    }

    flatten<U>(this: Option<Option<U>>): Option<U> {
        if (!this._isSome) return None();

        const inner = this.unwrap();
        if (!isOptionOperand(inner))
            throw new FlattenError(
                'flatten can only be called on Option<Option<T>>'
            );

        return inner;
    }

    transpose<T, E>(this: Option<Result<T, E>>): Result<Option<T>, E> {
        if (!this._isSome) return Ok(None());

        const inner = this.unwrap();
        if (!isResultOperand(inner))
            throw new TransposeError(
                'transpose can only be called on Option<Result<T, E>>'
            );

        return inner._isOk ? Ok(Some(inner.unwrap())) : Err(inner.unwrapErr());
    }

    unzip<T, U>(this: Option<[T, U]>): [Option<T>, Option<U>] {
        if (!this._isSome) return [None(), None()];

        const [a, b] = this.unwrap();
        return [Some(a), Some(b)];
    }

    iter(): IterableIterator<T> {
        return this._isSome
            ? new OneItemIterator(this.unwrap())
            : EMPTY_ITERATOR;
    }

    match<U>(handlers: { Some: (val: T) => U; None: () => U }): U {
        assertObject(handlers);

        const { Some: someHandler, None: noneHandler } = handlers;
        assertFunction(someHandler, 'Handler for Some');
        assertFunction(noneHandler, 'Handler for None');

        return this._isSome ? someHandler(this.unwrap()) : noneHandler();
    }
}
