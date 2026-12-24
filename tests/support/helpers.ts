import type { Option, Result } from '../../src/index';

export type OptionState<T> =
    { readonly kind: 'Some'; readonly value: T } | { readonly kind: 'None' };

export type ResultState<T, E> =
    | { readonly kind: 'Ok'; readonly value: T }
    | { readonly kind: 'Err'; readonly error: E };

export const some = <T>(value: T): OptionState<T> => ({ kind: 'Some', value });
export const none: OptionState<never> = { kind: 'None' };
export const ok = <T>(value: T): ResultState<T, never> => ({
    kind: 'Ok',
    value
});
export const err = <E>(error: E): ResultState<never, E> => ({
    kind: 'Err',
    error
});

// Equality matchers cannot see private state, so tests compare these plain descriptions.
export const optionState = <T>(option: Option<T>): OptionState<T> =>
    option.match<OptionState<T>>({ Some: some, None: () => none });

export const resultState = <T, E>(result: Result<T, E>): ResultState<T, E> =>
    result.match<ResultState<T, E>>({ Ok: ok, Err: err });

export const untyped = <T>(value: unknown): T => value as T;

export const errorFrom = (action: () => unknown): Error => {
    try {
        action();
    } catch (thrown) {
        if (thrown instanceof Error) return thrown;
        throw new Error(`expected an Error, got ${typeof thrown}`);
    }
    throw new Error('expected a throw, but the call returned');
};

export const rejectionOf = async (
    pending: PromiseLike<unknown>
): Promise<unknown> => {
    let settled: unknown;
    try {
        settled = await pending;
    } catch (cause) {
        return cause;
    }
    throw new Error(
        `expected a rejection, but it resolved to a ${typeof settled}`
    );
};

export const thenable = <T>(value: T): PromiseLike<T> => {
    const inner = Promise.resolve(value);
    return {
        then: (onFulfilled, onRejected) => inner.then(onFulfilled, onRejected)
    };
};

export const tick = (): Promise<void> =>
    new Promise((resolve) => setTimeout(resolve, 0));

export const collect = async <T>(
    source: AsyncIterable<T>
): Promise<readonly T[]> => {
    const items: T[] = [];
    for await (const item of source) items.push(item);
    return items;
};
