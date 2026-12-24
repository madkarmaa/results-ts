import { describe, expect, it } from 'vitest';
import { Err, Ok } from '../src/index';
import type { Result } from '../src/index';

const isResult = (value: unknown): value is Result<unknown, unknown> =>
    typeof value === 'object' && value !== null && '_isOk' in value;

expect.addEqualityTesters([
    function (a: unknown, b: unknown, testers) {
        if (!isResult(a) || !isResult(b)) return undefined;
        const deepEqual = (x: unknown, y: unknown) =>
            this.equals(x, y, testers);
        return a.eq(b, deepEqual, deepEqual);
    }
]);

describe('toEqual with the equality tester from the guide', () => {
    it('compares errors', () => {
        expect(Err('a')).toEqual(Err('a'));
        expect(Err('a')).not.toEqual(Err('b'));
        expect(Err({ code: 1 })).toEqual(Err({ code: 1 }));
        expect(Err({ code: 1 })).not.toEqual(Err({ code: 2 }));
    });

    it('compares values', () => {
        expect(Ok({ id: 1, tags: ['a'] })).toEqual(Ok({ id: 1, tags: ['a'] }));
        expect(Ok({ id: 1, tags: ['a'] })).not.toEqual(
            Ok({ id: 1, tags: ['b'] })
        );
    });

    it('tells the variants apart', () => {
        expect(Ok(1)).not.toEqual(Err(1));
        expect(Err(1)).not.toEqual(Ok(1));
    });

    it('compares nested results', () => {
        expect(Ok(Err('a'))).toEqual(Ok(Err('a')));
        expect(Ok(Err('a'))).not.toEqual(Ok(Err('b')));
        expect(Err({ cause: Err('a') })).not.toEqual(Err({ cause: Err('b') }));
    });

    it('compares results inside objects and arrays', () => {
        expect({ list: [Ok(1), Err('a')] }).toEqual({
            list: [Ok(1), Err('a')]
        });
        expect({ list: [Ok(1), Err('a')] }).not.toEqual({
            list: [Ok(1), Err('b')]
        });
    });

    it('supports asymmetric matchers in the payload', () => {
        expect(Err({ code: 1, at: 5 })).toEqual(
            Err({ code: 1, at: expect.any(Number) })
        );
        expect(Err({ code: 1, at: 'x' })).not.toEqual(
            Err({ code: 1, at: expect.any(Number) })
        );
    });

    it('leaves other values to the default comparison', () => {
        expect({ a: 1 }).toEqual({ a: 1 });
        expect({ a: 1 }).not.toEqual({ a: 2 });
        expect(Ok(1)).not.toEqual(1);
    });
});
