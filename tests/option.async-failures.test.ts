import { None, Some } from '../src/index';
import { describe, expect, it } from 'vitest';
import { rejectionOf } from './support/helpers';

const failure = new Error('callback failed');

describe('callback rejections', () => {
    const reject = (): Promise<never> => Promise.reject(failure);
    const calls: ReadonlyArray<readonly [string, () => PromiseLike<unknown>]> =
        [
            ['mapAsync', () => Some(1).mapAsync(reject)],
            ['andThenAsync', () => Some(1).andThenAsync(reject)],
            ['filterAsync', () => Some(1).filterAsync(reject)],
            ['inspectAsync', () => Some(1).inspectAsync(reject)],
            ['orElseAsync', () => None<number>().orElseAsync(reject)],
            ['okOrElseAsync', () => None<number>().okOrElseAsync(reject)],
            [
                'getOrInsertWithAsync',
                () => None<number>().getOrInsertWithAsync(reject)
            ]
        ];

    it.each(calls)('%s propagates the original reason', async (_name, call) => {
        expect(await rejectionOf(call())).toBe(failure);
    });
});
