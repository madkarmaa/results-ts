import { Err, None, Ok, Some } from '../../src/index';

const circular: { self?: unknown } = {};
circular.self = circular;

const nullPrototype: unknown = Object.create(null);

export const plainPayloads: ReadonlyArray<readonly [string, unknown]> = [
    ['undefined', undefined],
    ['null', null],
    ['NaN', NaN],
    ['negative zero', -0],
    ['zero', 0],
    ['an empty string', ''],
    ['false', false],
    ['a bigint', 10n],
    ['a symbol', Symbol('payload')],
    ['a function', () => 'called'],
    ['an empty array', []],
    ['a null-prototype object', nullPrototype],
    ['a circular object', circular],
    ['an Error', new Error('payload')],
    ['a Some', Some(1)],
    ['a None', None()],
    ['an Ok', Ok(1)],
    ['an Err', Err(1)]
];

export const hostilePayloads: ReadonlyArray<readonly [string, unknown]> = [
    ...plainPayloads,
    ['a null-prototype object in an array', [nullPrototype]],
    ['a symbol in an array', [Symbol('nested')]],
    [
        'an object whose toString throws',
        {
            toString: () => {
                throw new TypeError('hostile toString');
            }
        }
    ],
    [
        'an object whose toJSON throws',
        {
            toJSON: () => {
                throw new TypeError('hostile toJSON');
            }
        }
    ]
];
