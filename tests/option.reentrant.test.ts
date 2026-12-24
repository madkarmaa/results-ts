import { None, Some, type Option } from '../src/index';
import { describe, expect, it } from 'vitest';
import { err, none, optionState, resultState, some } from './support/helpers';

// By-value Rust methods move the payload into the callback, so later changes to
// the source cannot affect their result.
describe('changing Some inside its own callback', () => {
    const calls: ReadonlyArray<
        readonly [
            string,
            (option: Option<number>, change: () => void) => unknown,
            unknown
        ]
    > = [
        [
            'map',
            (o, change) => optionState(o.map((n) => (change(), n + 1))),
            some(2)
        ],
        [
            'andThen',
            (o, change) => optionState(o.andThen((n) => (change(), Some(n)))),
            some(1)
        ],
        [
            'filter true',
            (o, change) => optionState(o.filter(() => (change(), true))),
            some(1)
        ],
        [
            'filter false',
            (o, change) => optionState(o.filter(() => (change(), false))),
            none
        ],
        [
            'isSomeAnd',
            (o, change) => o.isSomeAnd((n) => (change(), n === 1)),
            true
        ],
        [
            'isNoneOr',
            (o, change) => o.isNoneOr((n) => (change(), n === 2)),
            false
        ],
        ['mapOr', (o, change) => o.mapOr(0, (n) => (change(), n)), 1],
        [
            'match',
            (o, change) =>
                o.match({ Some: (n) => (change(), n), None: () => 0 }),
            1
        ]
    ];

    it.each(calls)(
        '%s uses the value it passed to the callback',
        (_name, call, expected) => {
            const emptied = Some(1);
            expect(call(emptied, () => void emptied.take())).toStrictEqual(
                expected
            );
            expect(optionState(emptied)).toStrictEqual(none);
            const refilled = Some(1);
            expect(call(refilled, () => void refilled.insert(2))).toStrictEqual(
                expected
            );
            expect(optionState(refilled)).toStrictEqual(some(2));
        }
    );

    it('inspect returns the original option with the change visible', () => {
        const option = Some(1);
        expect(option.inspect(() => void option.insert(2))).toBe(option);
        expect(option.unwrap()).toBe(2);
    });

    it('takeIf leaves None on true and keeps the change on false', () => {
        const option = Some(1);
        const kept = option.takeIf(() => (option.insert(2), false));
        expect(kept.isNone()).toBe(true);
        expect(optionState(option)).toStrictEqual(some(2));
        option.takeIf(() => (option.insert(3), true));
        expect(option.isNone()).toBe(true);
    });
});

describe('filling None inside its own callback', () => {
    it('does not change what the fallback methods return', () => {
        const fill = (run: (option: Option<number>) => unknown): unknown => {
            const option = None<number>();
            const outcome = run(option);
            expect(optionState(option)).toStrictEqual(some(9));
            return outcome;
        };
        expect(fill((o) => o.unwrapOrElse(() => (o.insert(9), 1)))).toBe(1);
        expect(
            fill((o) =>
                o.mapOrElse(
                    () => (o.insert(9), 1),
                    (n) => n
                )
            )
        ).toBe(1);
        expect(
            fill((o) => optionState(o.orElse(() => (o.insert(9), Some(1)))))
        ).toStrictEqual(some(1));
        expect(
            fill((o) => resultState(o.okOrElse(() => (o.insert(9), 'missing'))))
        ).toStrictEqual(err('missing'));
    });

    it('getOrInsertWith still returns the contained value', () => {
        const option = None<number>();
        const value = option.getOrInsertWith(() => (option.insert(9), 1));
        expect(option.unwrap()).toBe(value);
    });
});
