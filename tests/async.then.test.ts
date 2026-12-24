import { None, Ok, Some } from '../src/index';
import { describe, expect, it, vi } from 'vitest';
import { rejectionOf } from './support/helpers';

const failure = new Error('source failed');
const option = Some(1);
const result = Ok(1);

describe.each([
    [
        'AsyncOption',
        option,
        () => option.inspectAsync(async () => undefined),
        () => option.mapAsync(() => Promise.reject(failure))
    ],
    [
        'AsyncResult',
        result,
        () => result.inspectAsync(async () => undefined),
        () => result.mapAsync(() => Promise.reject(failure))
    ]
] as const)('%s.then', (_name, contained, resolving, rejecting) => {
    it('calls only the fulfilment handler, once, with the contained value', async () => {
        const onRejected = vi.fn((cause: unknown) => cause);
        const seen: unknown[] = [];
        const outcome = await resolving().then((value) => {
            seen.push(value);
            return 'handled';
        }, onRejected);
        expect(outcome).toBe('handled');
        expect(seen).toHaveLength(1);
        expect(seen[0]).toBe(contained);
        expect(onRejected).not.toHaveBeenCalled();
    });

    it('calls only the rejection handler with the reason', async () => {
        const onFulfilled = vi.fn(() => 'fulfilled');
        const recovered = rejecting().then(
            onFulfilled,
            (cause: unknown) => cause
        );
        expect(await recovered).toBe(failure);
        expect(onFulfilled).not.toHaveBeenCalled();
    });

    it('passes the outcome through when handlers are missing', async () => {
        expect(await resolving().then()).toBe(contained);
        expect(await resolving().then(null, () => 'recovered')).toBe(contained);
        expect(await rejectionOf(rejecting().then(() => 'fulfilled'))).toBe(
            failure
        );
    });

    it('rejects when a handler throws', async () => {
        const thrown = new Error('handler failed');
        const pending = resolving().then(() => {
            throw thrown;
        });
        expect(await rejectionOf(pending)).toBe(thrown);
    });

    it('calls the handler asynchronously', async () => {
        const onFulfilled = vi.fn(() => undefined);
        const pending = resolving().then(onFulfilled);
        expect(onFulfilled).not.toHaveBeenCalled();
        await pending;
        expect(onFulfilled).toHaveBeenCalledTimes(1);
    });
});

describe('implicit string conversion of async wrappers', () => {
    const implicit = (value: object): string | undefined => {
        try {
            return String(value);
        } catch {
            return undefined;
        }
    };

    it('does not produce the string of the contained value', async () => {
        const some = option.mapAsync(async (n) => n);
        const none = None<number>().mapAsync(async (n) => n);
        const ok = result.mapAsync(async (n) => n);
        expect(implicit(some)).not.toBe(await some.toString());
        expect(implicit(none)).not.toBe(await none.toString());
        expect(implicit(ok)).not.toBe(await ok.toString());
    });
});
