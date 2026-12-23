// Behaviour shared by the awaitable wrappers around `Option` and `Result`.
export abstract class AsyncContainer<C, T> implements PromiseLike<C> {
    constructor(readonly promise: PromiseLike<C>) {}

    abstract iter(): AsyncIterableIterator<Awaited<T>, undefined, unknown>;

    [Symbol.asyncIterator](): AsyncIterableIterator<
        Awaited<T>,
        undefined,
        unknown
    > {
        return this.iter();
    }

    toString(): Promise<string> {
        return this.then(String);
    }

    then<TResult1 = C, TResult2 = never>(
        onfulfilled?:
            ((value: C) => TResult1 | PromiseLike<TResult1>) | undefined | null,
        onrejected?:
            | ((reason: any) => TResult2 | PromiseLike<TResult2>)
            | undefined
            | null
    ): Promise<TResult1 | TResult2> {
        return Promise.resolve(this.promise).then(onfulfilled, onrejected);
    }
}
