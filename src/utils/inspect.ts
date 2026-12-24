// Node.js, Bun, and Vitest call this method to print a value. Without it they show
// an empty object, because the payload is private.
export const INSPECT: unique symbol = Symbol.for('nodejs.util.inspect.custom');

export type InspectOptions = { readonly depth?: number | null };
export type Inspect = (value: unknown, options: InspectOptions) => string;

// A nested inspect call forgets which objects are already being printed, so it
// repeats cyclic data at every level. Up to this depth the repetition is small.
const MAX_NESTED_DEPTH = 4;

export function inspectVariant(
    name: string,
    payload: unknown,
    depth: number | null,
    options: InspectOptions,
    inspect: Inspect
): string | object {
    if (typeof payload === 'object' && payload !== null) {
        // The runtime prints a returned object itself, and marks cycles in it.
        if (options.depth === null || Number(options.depth) > MAX_NESTED_DEPTH)
            return { [name]: payload };
        if (Number(depth) < 0) return `${name}(...)`;
    }

    const nested = { ...options, depth: depth === null ? null : depth - 1 };
    return `${name}(${inspect(payload, nested)})`;
}
