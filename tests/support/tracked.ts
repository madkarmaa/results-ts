export type Tracked<T> = {
    readonly source: Generator<T, void, undefined>;
    readonly reads: () => number;
    readonly closed: () => boolean;
};

export const tracked = <T>(items: Iterable<T>): Tracked<T> => {
    let reads = 0;
    let closed = false;
    function* generate(): Generator<T, void, undefined> {
        try {
            for (const item of items) {
                reads += 1;
                yield item;
            }
        } finally {
            closed = true;
        }
    }
    return { source: generate(), reads: () => reads, closed: () => closed };
};
