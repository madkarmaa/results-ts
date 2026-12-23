import { InvalidArgumentError } from '../errors';
import type { Option, Result } from '../companions';

// Share the resolved promise. Each .then call still queues its own reaction.
export const ASYNC_START: Promise<void> = Promise.resolve();

export function isOptionOperand<T>(
    value: Option<T> | PromiseLike<Option<T>>
): value is Option<T>;
export function isOptionOperand(value: unknown): value is Option<unknown>;
export function isOptionOperand(value: unknown): value is Option<unknown> {
    const operand = value as Partial<Option<unknown>> | null | undefined;
    return (
        typeof operand?._isSome === 'boolean' &&
        typeof operand.unwrap === 'function'
    );
}

export function isResultOperand<T, E>(
    value: Result<T, E> | PromiseLike<Result<T, E>>
): value is Result<T, E>;
export function isResultOperand(
    value: unknown
): value is Result<unknown, unknown>;
export function isResultOperand(
    value: unknown
): value is Result<unknown, unknown> {
    const operand = value as
        Partial<Result<unknown, unknown>> | null | undefined;
    return (
        typeof operand?._isOk === 'boolean' &&
        typeof operand.unwrap === 'function'
    );
}

// Nested containers compare by value, like Rust's PartialEq. Other payloads have
// no equality of their own beyond `===`.
export function payloadEq(a: unknown, b: unknown): boolean {
    if (isOptionOperand(a) && isOptionOperand(b)) return a.eq(b);
    if (isResultOperand(a) && isResultOperand(b)) return a.eq(b);
    return a === b;
}

// Recognize native promises and structural thenables, including async wrappers.
export function isPromiseLike<T>(
    value: T | PromiseLike<T>
): value is PromiseLike<T> {
    return (
        ((typeof value === 'object' && value !== null) ||
            typeof value === 'function') &&
        'then' in value &&
        typeof value.then === 'function'
    );
}

type BackedAsyncOperand<T> = PromiseLike<T> & {
    readonly promise: PromiseLike<T>;
};

// Recognize the async wrapper layout across realms and duplicate installs.
export function isAsyncOptionOperand<T>(
    value: PromiseLike<Option<T>>
): value is BackedAsyncOperand<Option<T>> {
    return (
        isPromiseLike(value) &&
        'isSome' in value &&
        typeof value.isSome === 'function' &&
        'isNone' in value &&
        typeof value.isNone === 'function' &&
        'promise' in value &&
        isPromiseLike(value.promise)
    );
}

export function isAsyncResultOperand<T, E>(
    value: PromiseLike<Result<T, E>>
): value is BackedAsyncOperand<Result<T, E>> {
    return (
        isPromiseLike(value) &&
        'isOk' in value &&
        typeof value.isOk === 'function' &&
        'isErr' in value &&
        typeof value.isErr === 'function' &&
        'promise' in value &&
        isPromiseLike(value.promise)
    );
}

// Chained callbacks return the native promise inside a wrapper, so the engine
// adopts it directly instead of calling the wrapper's own then method.
export function backing<T>(
    value: PromiseLike<T> & { readonly promise?: PromiseLike<T> }
): PromiseLike<T> {
    return value.promise ?? value;
}

export function resolveOptionOperand<T>(
    value: PromiseLike<Option<T>>
): PromiseLike<Option<T>> {
    if (!isPromiseLike(value))
        throw new InvalidArgumentError('Argument must be an Option');
    return isAsyncOptionOperand(value) ? value : Promise.resolve(value);
}

export function resolveResultOperand<T, E>(
    value: PromiseLike<Result<T, E>>
): PromiseLike<Result<T, E>> {
    if (!isPromiseLike(value))
        throw new InvalidArgumentError('Argument must be a Result');
    return isAsyncResultOperand(value) ? value : Promise.resolve(value);
}

// Resolve both sides concurrently, then combine them.
export function combineConcurrently<L, R, C>(
    left: PromiseLike<L>,
    right: R | PromiseLike<R>,
    combine: (left: L, right: R) => C
): Promise<C> {
    return Promise.all([left, right]).then(([left, right]) =>
        combine(left, right)
    );
}

// Err and None share this stateless iterator to avoid per-call allocations.
// IterableIterator<never> is assignable to IterableIterator<T> without a cast.
export const EMPTY_ITERATOR: IterableIterator<never> = {
    next(): IteratorResult<never, undefined> {
        return { value: undefined, done: true };
    },

    [Symbol.iterator](): IterableIterator<never> {
        return EMPTY_ITERATOR;
    }
};

// Ok and Some use a one-item iterator instead of allocating a generator.
export class OneItemIterator<T> implements IterableIterator<T> {
    #done = false;

    constructor(private readonly value: T) {}

    next(): IteratorResult<T, undefined> {
        if (this.#done) return { value: undefined, done: true };
        this.#done = true;
        return { value: this.value, done: false };
    }

    [Symbol.iterator](): IterableIterator<T> {
        return this;
    }
}
