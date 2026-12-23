import { describe, expect, test } from 'vitest';
import {
    FlattenError,
    InvalidArgumentError,
    PanicError,
    TransposeError
} from '../src/errors';
import { None, Some, type Option } from '../src/option';
import { Err, Ok, type Result } from '../src/result';

const unprintable: unknown = Object.create(null);

describe('payloads that cannot become strings', () => {
    test('panics stay PanicErrors and keep the payload as cause', () => {
        for (const panic of [
            () => Ok(unprintable).unwrapErr(),
            () => Ok(unprintable).expectErr('context')
        ]) {
            expect(panic).toThrow(PanicError);
            expect(panic).toThrow('[object]');
            expect(panic).toThrow(
                expect.objectContaining({ cause: unprintable })
            );
        }
    });

    test('toString formats symbols', () => {
        const symbol = Symbol('id');
        expect(Some(symbol).toString()).toBe('Some(Symbol(id))');
        expect(Ok(symbol).toString()).toBe('Ok(Symbol(id))');
        expect(Err(symbol).toString()).toBe('Err(Symbol(id))');
    });
});

describe('nested operations on nullish payloads', () => {
    test.each([null, undefined])('%s is reported as not nested', (value) => {
        const option: Option<never> = Some(value as never);
        const result: Result<never, never> = Ok(value as never);

        expect(() => option.flatten()).toThrow(FlattenError);
        expect(() => option.transpose()).toThrow(TransposeError);
        expect(() => result.flatten()).toThrow(FlattenError);
        expect(() => result.transpose()).toThrow(TransposeError);
    });
});

describe('synchronous throws in async callbacks', () => {
    const fail = (): Promise<number> => {
        throw new Error('sync');
    };
    const calls = {
        'None.unwrapOrElseAsync': () => None<number>().unwrapOrElseAsync(fail),
        'None.mapOrElseAsync': () => None<number>().mapOrElseAsync(fail, fail),
        'Some.mapOrElseAsync': () => Some(1).mapOrElseAsync(fail, fail),
        'Err.unwrapOrElseAsync': () => Err(1).unwrapOrElseAsync(fail),
        'Err.mapOrElseAsync': () => Err(1).mapOrElseAsync(fail, fail),
        'Ok.mapOrElseAsync': () => Ok(1).mapOrElseAsync(fail, fail)
    };

    test.each(Object.entries(calls))('%s rejects', async (_name, call) => {
        await expect(call()).rejects.toThrow('sync');
    });

    test('invalid callbacks still throw immediately', () => {
        const invalid = undefined as never;
        expect(() => Some(1).unwrapOrElseAsync(invalid)).toThrow(
            InvalidArgumentError
        );
        expect(() => Ok(1).mapOrElseAsync(invalid, invalid)).toThrow(
            InvalidArgumentError
        );
    });

    test('Option.mapOrElseAsync uses the payload from the call', async () => {
        const option = Some(1);
        const mapped = option.mapOrElseAsync(fail, async (value) => value);
        option.take();
        expect(await mapped).toBe(1);
    });
});

test('handling the first unzipped half handles the source failure', async () => {
    const unhandled: unknown[] = [];
    const record = (reason: unknown) => unhandled.push(reason);
    process.on('unhandledRejection', record);
    try {
        const [first] = Some<[number, number]>([1, 2])
            .mapAsync(() => Promise.reject<[number, number]>(new Error('src')))
            .unzip();
        await expect(first.unwrap()).rejects.toThrow('src');
        await new Promise((resolve) => setTimeout(resolve));
        expect(unhandled).toEqual([]);
    } finally {
        process.off('unhandledRejection', record);
    }
});
