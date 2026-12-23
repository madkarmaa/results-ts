// Node.js, Bun, and Vitest call this method to print a value. Without it they show
// an empty object, because the payload is private.
export const INSPECT: unique symbol = Symbol.for('nodejs.util.inspect.custom');

export type Inspect = (value: unknown, options: object) => string;

export function inspectVariant(
    name: string,
    payload: unknown,
    depth: number | null,
    options: object,
    inspect: Inspect
): string {
    const nested = { ...options, depth: depth === null ? null : depth - 1 };
    return `${name}(${inspect(payload, nested)})`;
}
