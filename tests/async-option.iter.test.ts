import { None, Some, type AsyncOption, type Option } from '../src/index';
import { describe, expect, it } from 'vitest';
import { collect, rejectionOf } from './support/helpers';

const lift = <T>(option: Option<T>): AsyncOption<T> =>
    option.inspectAsync(async () => undefined);

describe('AsyncOption.iter', () => {
    it('yields the value once, or nothing', async () => {
        expect(await collect(lift(Some(4)).iter())).toStrictEqual([4]);
        expect(await collect(lift(None<number>()).iter())).toStrictEqual([]);
    });

    it('is exhausted after one value', async () => {
        const iterator = lift(Some(4)).iter();
        expect(await iterator.next()).toMatchObject({ value: 4, done: false });
        expect(await iterator.next()).toStrictEqual({
            value: undefined,
            done: true
        });
        expect((await iterator.next()).done).toBe(true);
    });

    it('yields once when next is called twice without awaiting', async () => {
        const iterator = lift(Some(4)).iter();
        const results = await Promise.all([iterator.next(), iterator.next()]);
        expect(results.map((result) => result.done)).toStrictEqual([
            false,
            true
        ]);
    });

    it('awaits promise-like payloads', async () => {
        expect(
            await collect(
                Some(Promise.resolve(4))
                    .inspectAsync(async () => undefined)
                    .iter()
            )
        ).toStrictEqual([4]);
    });

    it('propagates source and payload rejections', async () => {
        const failure = new Error('failed');
        const source = Some(1).mapAsync(() => Promise.reject(failure));
        const payload = lift(Some(1)).map(() => Promise.reject(failure));
        expect(await rejectionOf(source.iter().next())).toBe(failure);
        expect(await rejectionOf(payload.iter().next())).toBe(failure);
    });
});
