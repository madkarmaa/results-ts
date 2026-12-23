import { InvalidArgumentError } from '../errors';

export function assertFunction(value: unknown, label = 'Argument'): void {
    if (typeof value !== 'function')
        throw new InvalidArgumentError(`${label} must be a function`);
}

export function assertString(value: unknown): void {
    if (typeof value !== 'string')
        throw new InvalidArgumentError('Argument must be a string');
}

export function assertObject(value: unknown): void {
    if (typeof value !== 'object' || value === null)
        throw new InvalidArgumentError('Argument must be an object');
}

// String conversion throws for some payloads, such as null-prototype objects.
// Formatting must not fail or replace a panic with an unrelated error.
export function formatPayload(value: unknown): string {
    try {
        return String(value);
    } catch {
        return `[${typeof value}]`;
    }
}

// Quote strings in panic messages, as Rust's Debug formatting does.
export function describePayload(value: unknown): string {
    return typeof value === 'string' ? `"${value}"` : formatPayload(value);
}

export function strictEquals(a: unknown, b: unknown): boolean {
    return a === b;
}
