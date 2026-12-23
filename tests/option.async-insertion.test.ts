import { describe, expect, test } from 'vitest';
import { None } from '../src/option';

describe('Option.getOrInsertWithAsync overlap', () => {
    test('a successful caller does not receive a newer rejection', async () => {
        const option = None<number>();
        const first = Promise.withResolvers<number>();
        const second = Promise.withResolvers<number>();

        const older = option.getOrInsertWithAsync(() => first.promise);
        option.take();
        const newer = option.getOrInsertWithAsync(() => second.promise);
        const rejection = expect(newer).rejects.toThrow('newer failed');

        await Promise.resolve();
        first.resolve(1);
        await new Promise((resolve) => setTimeout(resolve));
        second.reject(new Error('newer failed'));

        await rejection;
        expect(await older).toBe(1);
        expect(option.unwrap()).toBe(1);
    });

    test('an older caller waits for every newer insertion', async () => {
        const option = None<number>();
        const gates = [1, 2, 3].map(() => Promise.withResolvers<number>());
        const calls = gates.map((gate) => {
            option.take();
            return option.getOrInsertWithAsync(() => gate.promise);
        });

        for (const [index, gate] of gates.entries()) {
            gate.resolve(index + 1);
            await new Promise((resolve) => setTimeout(resolve));
        }

        expect(await Promise.all(calls)).toEqual([3, 3, 3]);
        expect(option.unwrap()).toBe(3);
    });

    test('a synchronous insertion wins over one started by its callback', async () => {
        const option = None<number>();
        let nested: Promise<number> | undefined;
        const value = option.getOrInsertWith(() => {
            nested = option.getOrInsertWithAsync(async () => 2);
            return 1;
        });

        expect(value).toBe(1);
        expect(await nested).toBe(1);
        expect(option.unwrap()).toBe(1);
    });
});
