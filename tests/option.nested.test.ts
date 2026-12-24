import { Err, None, Ok, Some, type Option, type Result } from '../src/index';
import { describe, expect, it } from 'vitest';
import {
    err,
    errorFrom,
    none,
    optionState,
    resultState,
    some,
    untyped
} from './support/helpers';

describe('Option.flatten', () => {
    it('ports the Rust examples', () => {
        expect(optionState(Some(Some(6)).flatten())).toStrictEqual(some(6));
        expect(optionState(Some(None<number>()).flatten())).toStrictEqual(none);
        expect(optionState(None<Option<number>>().flatten())).toStrictEqual(
            none
        );
    });

    it('removes one level at a time', () => {
        const once = Some(Some(Some(6))).flatten();
        expect(optionState(once.unwrap())).toStrictEqual(some(6));
        expect(optionState(once.flatten())).toStrictEqual(some(6));
    });

    const notOptions: ReadonlyArray<readonly [string, unknown]> = [
        ['a number', 1],
        ['undefined', undefined],
        ['null', null],
        ['a Result', Ok(1)],
        ['an array', [Some(1)]],
        ['a look-alike object', { _isSome: true }]
    ];

    it.each(notOptions)(
        'throws FlattenError for Some holding %s',
        (_name, payload) => {
            const option = untyped<Option<Option<number>>>(Some(payload));
            expect(errorFrom(() => option.flatten()).name).toBe('FlattenError');
        }
    );
});

describe('Option.transpose', () => {
    it('ports the Rust example', () => {
        const x: Option<Result<number, string>> = Some(Ok(5));
        const transposed = x.transpose();
        expect(transposed.isOk()).toBe(true);
        expect(optionState(transposed.unwrap())).toStrictEqual(some(5));
    });

    it('maps Some(Err) to Err and None to Ok(None)', () => {
        const failed: Option<Result<number, string>> = Some(Err('bad'));
        expect(resultState(failed.transpose())).toStrictEqual(err('bad'));
        const absent = None<Result<number, string>>().transpose();
        expect(absent.isOk()).toBe(true);
        expect(absent.unwrap().isNone()).toBe(true);
    });

    it('is undone by Result.transpose', () => {
        const x: Option<Result<number, string>> = Some(Ok(5));
        expect(resultState(x.transpose().transpose().unwrap())).toStrictEqual(
            resultState(Ok(5))
        );
        expect(
            None<Result<number, string>>().transpose().transpose().isNone()
        ).toBe(true);
    });

    const notResults: ReadonlyArray<readonly [string, unknown]> = [
        ['a number', 1],
        ['undefined', undefined],
        ['null', null],
        ['an Option', Some(1)],
        ['a look-alike object', { _isOk: true }]
    ];

    it.each(notResults)(
        'throws TransposeError for Some holding %s',
        (_name, payload) => {
            const option = untyped<Option<Result<number, string>>>(
                Some(payload)
            );
            expect(errorFrom(() => option.transpose()).name).toBe(
                'TransposeError'
            );
        }
    );
});

describe('Option.unzip', () => {
    it('ports the Rust examples', () => {
        const [first, second] = Some<[number, string]>([1, 'hi']).unzip();
        expect(optionState(first)).toStrictEqual(some(1));
        expect(optionState(second)).toStrictEqual(some('hi'));
        const [left, right] = None<[number, number]>().unzip();
        expect(optionState(left)).toStrictEqual(none);
        expect(optionState(right)).toStrictEqual(none);
    });

    it('keeps undefined members as Some', () => {
        const [first, second] = Some<[undefined, null]>([
            undefined,
            null
        ]).unzip();
        expect(optionState(first)).toStrictEqual(some(undefined));
        expect(optionState(second)).toStrictEqual(some(null));
    });
});
