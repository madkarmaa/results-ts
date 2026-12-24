import { None, Ok, Some, type Option } from '../src/index';
import { describe, expect, it } from 'vitest';
import { none, optionState, some } from './support/helpers';

// Rust options are values: a derived option never aliases the one it came from.
describe('options derived from None', () => {
    const derive: ReadonlyArray<
        readonly [string, (option: Option<number>) => Option<number>]
    > = [
        ['map', (option) => option.map((n) => n + 1)],
        ['andThen', (option) => option.andThen((n) => Some(n))],
        ['and', (option) => option.and(Some(1))],
        ['take', (option) => option.take()],
        ['takeIf', (option) => option.takeIf(() => true)],
        ['zip', (option) => option.zip(Some(1)).map(([n]) => n)]
    ];

    it.each(derive)(
        '%s returns a None that does not share state',
        (_name, run) => {
            const source = None<number>();
            const derived = run(source);
            derived.insert(9);
            expect(optionState(source)).toStrictEqual(none);
            expect(optionState(derived)).toStrictEqual(some(9));
        }
    );

    it('replace returns a previous state that does not share state', () => {
        const source = None<number>();
        const previous = source.replace(3);
        previous.insert(9);
        expect(optionState(source)).toStrictEqual(some(3));
    });
});

describe('options derived from Some', () => {
    it('map keeps its value when the source is taken', () => {
        const source = Some(1);
        const mapped = source.map((n) => n + 1);
        source.take();
        expect(optionState(mapped)).toStrictEqual(some(2));
    });

    it('take returns a value that later inserts do not change', () => {
        const source = Some(1);
        const taken = source.take();
        source.insert(2);
        expect(optionState(taken)).toStrictEqual(some(1));
        taken.insert(3);
        expect(optionState(source)).toStrictEqual(some(2));
    });

    it('replace returns a value that later inserts do not change', () => {
        const source = Some(1);
        const previous = source.replace(2);
        source.insert(3);
        expect(optionState(previous)).toStrictEqual(some(1));
    });
});

describe('separately produced None values', () => {
    const produce: ReadonlyArray<
        readonly [string, () => readonly [Option<number>, Option<number>]]
    > = [
        ['None()', () => [None<number>(), None<number>()]],
        ['Ok.err()', () => [Ok<number>(1).err(), Ok<number>(1).err()]],
        ['xor of two Some', () => [Some(1).xor(Some(2)), Some(1).xor(Some(2))]],
        [
            'a rejecting filter',
            () => [Some(1).filter(() => false), Some(1).filter(() => false)]
        ],
        ['unzip of None', () => None<[number, number]>().unzip()],
        [
            'transpose of Ok(None)',
            () => [
                Ok(None<number>())
                    .transpose()
                    .map((r) => r.unwrap()),
                Ok(None<number>())
                    .transpose()
                    .map((r) => r.unwrap())
            ]
        ]
    ];

    it.each(produce)('from %s do not share state', (_name, run) => {
        const [first, second] = run();
        first.insert(1);
        expect(optionState(first)).toStrictEqual(some(1));
        expect(optionState(second)).toStrictEqual(none);
    });
});

describe('results derived from an option', () => {
    it('okOr keeps its value when the source is taken', () => {
        const source = Some(1);
        const result = source.okOr('missing');
        source.take();
        expect(result.unwrap()).toBe(1);
    });

    it('zip keeps both values when the sources are taken', () => {
        const left = Some(1);
        const right = Some(2);
        const zipped = left.zip(right);
        left.take();
        right.take();
        expect(optionState(zipped)).toStrictEqual(some([1, 2]));
    });
});
