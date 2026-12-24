import { Err, Ok, type AsyncResult, type Result } from '../src/index';
import { describe, expect, it } from 'vitest';
import { collect, rejectionOf } from './support/helpers';

const lift = <T, E>(result: Result<T, E>): AsyncResult<T, E> =>
    result.inspectAsync(async () => undefined);

describe('AsyncResult.iter', () => {
    it('yields the Ok value once, or nothing', async () => {
        expect(await collect(lift(Ok(7)).iter())).toStrictEqual([7]);
        expect(await collect(lift(Err('nothing!')).iter())).toStrictEqual([]);
        const iterator = lift(Ok(7)).iter();
        await iterator.next();
        expect(await iterator.next()).toStrictEqual({
            value: undefined,
            done: true
        });
    });

    it('awaits promise-like payloads', async () => {
        expect(
            await collect(lift(Ok(Promise.resolve(7))).iter())
        ).toStrictEqual([7]);
    });

    it('propagates source and payload rejections', async () => {
        const failure = new Error('failed');
        const source = Ok(1).mapAsync(() => Promise.reject(failure));
        const payload = lift(Ok(1)).map(() => Promise.reject(failure));
        expect(await rejectionOf(source.iter().next())).toBe(failure);
        expect(await rejectionOf(payload.iter().next())).toBe(failure);
    });
});
