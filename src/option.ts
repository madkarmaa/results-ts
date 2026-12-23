import { PanicError } from './errors';
import { ASYNC_START, isOptionOperand, resolveOptionOperand } from './utils';
import { assertFunction } from './utils/guards';
import { AsyncOptionImpl } from './async-option';
import { OptionCore } from './option-core';
import type { AsyncOption, Option, OptionMethods } from './types';

export type { NoneOption, Option, SomeOption } from './types';

// Private identity keeps every user value, including undefined and symbols,
// distinct from absence without allocating a separate state object.
const noneValue = Symbol('None');
type NoneValue = typeof noneValue;

function isSomeValue<T>(value: T | NoneValue): value is T {
    return value !== noneValue;
}

// The receiver is a snapshot, so later mutations cannot change the outcome.
function combineAsync<T, U, R>(
    current: Option<T>,
    other: PromiseLike<Option<U>>,
    combine: (current: Option<T>, other: Option<U>) => Option<R>
): AsyncOption<R> {
    return new AsyncOptionImpl(
        resolveOptionOperand(other).then((other) => combine(current, other))
    );
}

interface OptionImpl<T> extends OptionCore<T> {}

class OptionImpl<T> implements OptionMethods<T> {
    #state: T | NoneValue;
    // Every mutation clears this, so a pending insertion always implies None.
    #pendingInsertion: Promise<T> | undefined;

    static name = 'Option';
    constructor(state: T | NoneValue) {
        this.#state = state;
    }

    #snapshot(): Option<T> {
        return new OptionImpl(this.#state);
    }

    #exchange(state: T | NoneValue): T | NoneValue {
        const previous = this.#state;
        this.#pendingInsertion = undefined;
        this.#state = state;
        return previous;
    }

    // Insert `value` unless a later mutation or insertion supplied one first.
    #settleInsertion(value: T, insertion: Promise<T>): T | Promise<T> {
        const state = this.#state;
        if (isSomeValue(state)) return state;

        const pending = this.#pendingInsertion;
        if (pending && pending !== insertion) {
            const settle = () => this.#settleInsertion(value, insertion);
            return pending.then(settle, settle);
        }

        this.#exchange(value);
        return value;
    }

    get _isSome(): boolean {
        return isSomeValue(this.#state);
    }

    unwrap(): T {
        const state = this.#state;
        if (!isSomeValue(state))
            throw new PanicError('called `Option.unwrap()` on a `None` value');
        return state;
    }

    map<U>(f: (val: T) => U): Option<U> {
        assertFunction(f);
        // Read the state once. This is the hottest method in long chains.
        const state = this.#state;
        if (isSomeValue(state)) return Some(f(state));

        // Options are mutable, so the result must not share this None.
        return None();
    }

    mapAsync<U>(f: (val: T) => PromiseLike<U>): AsyncOption<U> {
        assertFunction(f);
        if (!this._isSome) return new AsyncOptionImpl(Promise.resolve(None()));

        const value = this.unwrap();
        return new AsyncOptionImpl(ASYNC_START.then(() => f(value)).then(Some));
    }

    inspect(f: (val: T) => void): Option<T> {
        assertFunction(f);
        if (this._isSome) f(this.unwrap());
        return this;
    }

    inspectAsync(f: (val: T) => PromiseLike<void>): AsyncOption<T> {
        assertFunction(f);
        if (!this._isSome) return new AsyncOptionImpl(Promise.resolve(this));

        const value = this.unwrap();
        return new AsyncOptionImpl(
            ASYNC_START.then(() => f(value)).then(() => this)
        );
    }

    and<U>(optb: Option<U>): Option<U>;
    and<U>(optb: PromiseLike<Option<U>>): AsyncOption<U>;
    and<U>(
        optb: Option<U> | PromiseLike<Option<U>>
    ): Option<U> | AsyncOption<U>;
    and<U>(
        optb: Option<U> | PromiseLike<Option<U>>
    ): Option<U> | AsyncOption<U> {
        if (!isOptionOperand(optb))
            return combineAsync(this.#snapshot(), optb, (current, other) =>
                current.and(other)
            );

        if (this._isSome) return optb;

        // Options are mutable, so the result must not share this None.
        return None();
    }

    andThen<U>(f: (val: T) => Option<U>): Option<U> {
        assertFunction(f);
        if (this._isSome) return f(this.unwrap());

        // Options are mutable, so the result must not share this None.
        return None();
    }

    andThenAsync<U>(f: (val: T) => PromiseLike<Option<U>>): AsyncOption<U> {
        assertFunction(f);
        if (!this._isSome) return new AsyncOptionImpl(Promise.resolve(None()));

        const value = this.unwrap();
        return new AsyncOptionImpl(ASYNC_START.then(() => f(value)));
    }

    filter(predicate: (val: T) => boolean): Option<T> {
        assertFunction(predicate);
        if (!this._isSome) return None();

        const value = this.unwrap();
        return predicate(value) ? Some(value) : None();
    }

    filterAsync(predicate: (val: T) => PromiseLike<boolean>): AsyncOption<T> {
        assertFunction(predicate);
        if (!this._isSome) return new AsyncOptionImpl(Promise.resolve(None()));

        const value = this.unwrap();
        return new AsyncOptionImpl(
            ASYNC_START.then(() => predicate(value)).then((pass) =>
                pass ? Some(value) : None()
            )
        );
    }

    or<T2>(optb: Option<T2>): Option<T | T2>;
    or<T2>(optb: PromiseLike<Option<T2>>): AsyncOption<T | T2>;
    or<T2>(
        optb: Option<T2> | PromiseLike<Option<T2>>
    ): Option<T | T2> | AsyncOption<T | T2>;
    or<T2>(
        optb: Option<T2> | PromiseLike<Option<T2>>
    ): Option<T | T2> | AsyncOption<T | T2> {
        if (!isOptionOperand(optb))
            return combineAsync(this.#snapshot(), optb, (current, other) =>
                current.or(other)
            );

        return this._isSome ? this : optb;
    }

    orElse<T2>(f: () => Option<T2>): Option<T | T2> {
        assertFunction(f);

        return this._isSome ? this : f();
    }

    orElseAsync<T2>(f: () => PromiseLike<Option<T2>>): AsyncOption<T | T2> {
        assertFunction(f);

        return new AsyncOptionImpl(
            this._isSome ? Promise.resolve(this) : ASYNC_START.then(() => f())
        );
    }

    xor<T2>(optb: Option<T2>): Option<T | T2>;
    xor<T2>(optb: PromiseLike<Option<T2>>): AsyncOption<T | T2>;
    xor<T2>(
        optb: Option<T2> | PromiseLike<Option<T2>>
    ): Option<T | T2> | AsyncOption<T | T2>;
    xor<T2>(
        optb: Option<T2> | PromiseLike<Option<T2>>
    ): Option<T | T2> | AsyncOption<T | T2> {
        if (!isOptionOperand(optb))
            return combineAsync(this.#snapshot(), optb, (current, other) =>
                current.xor(other)
            );

        const thisIsSome = this._isSome;
        if (thisIsSome !== optb._isSome) return thisIsSome ? this : optb;

        // Matching variants yield None: reuse `this` when both are None,
        // or allocate a fresh None when both are Some.
        return thisIsSome ? None() : this;
    }

    insert(value: T): T {
        this.#exchange(value);
        return value;
    }

    async getOrInsertWithAsync(f: () => PromiseLike<T>): Promise<T> {
        assertFunction(f);
        if (this._isSome) return this.unwrap();
        if (this.#pendingInsertion) return this.#pendingInsertion;

        const insertion: Promise<T> = ASYNC_START.then(() => f()).then(
            (value) => this.#settleInsertion(value, insertion)
        );
        this.#pendingInsertion = insertion;

        const clearPending = () => {
            if (this.#pendingInsertion === insertion)
                this.#pendingInsertion = undefined;
        };
        void insertion.then(clearPending, clearPending);

        return insertion;
    }

    take(): Option<T> {
        return new OptionImpl(this.#exchange(noneValue));
    }

    replace(value: T): Option<T> {
        return new OptionImpl(this.#exchange(value));
    }

    zip<U>(other: Option<U>): Option<[T, U]>;
    zip<U>(other: PromiseLike<Option<U>>): AsyncOption<[T, U]>;
    zip<U>(
        other: Option<U> | PromiseLike<Option<U>>
    ): Option<[T, U]> | AsyncOption<[T, U]>;
    zip<U>(
        other: Option<U> | PromiseLike<Option<U>>
    ): Option<[T, U]> | AsyncOption<[T, U]> {
        if (!isOptionOperand(other))
            return combineAsync(this.#snapshot(), other, (current, other) =>
                current.zip(other)
            );

        return this._isSome && other._isSome
            ? Some<[T, U]>([this.unwrap(), other.unwrap()])
            : None();
    }
}

// Share the core methods without `extends`. V8 constructs derived classes
// measurably slower, and these constructors run on every chained call.
Object.setPrototypeOf(OptionImpl.prototype, OptionCore.prototype);

/**
 * Some value of type `T`.
 * @param value The value to be wrapped in a `Some`.
 * @returns An `Option` representing the presence of a value.
 */
export function Some<T>(value: T): Option<T> {
    return new OptionImpl<T>(value);
}

/**
 * No value.
 * @returns An `Option` representing the absence of a value.
 */
export function None<T = never>(): Option<T> {
    return new OptionImpl<T>(noneValue);
}
