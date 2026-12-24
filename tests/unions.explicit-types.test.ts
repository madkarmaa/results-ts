import { describe, expect, expectTypeOf, it } from 'vitest';
import { Ok, Some } from '../src/index';
import type { AsyncOption, AsyncResult, Option, Result } from '../src/index';
import { thenable } from './support/helpers';
import { liftOption, liftResult } from './support/lift';

const result = (): Result<number, string> => Ok(1);
const later = (): PromiseLike<Result<boolean, Error>> => thenable(Ok(true));
const option = (): Option<number> => Some(1);

describe('explicit type arguments', () => {
    it('work on Result', async () => {
        const anded = result().and<boolean, Error>(Ok(true));
        const ored = result().or<boolean, Error>(Ok(true));
        const andedLater = result().and<boolean, Error>(later());
        const oredLater = result().or<boolean, Error>(later());

        expectTypeOf(anded).toEqualTypeOf<Result<boolean, string | Error>>();
        expectTypeOf(ored).toEqualTypeOf<Result<number | boolean, Error>>();
        expectTypeOf(andedLater).toEqualTypeOf<
            AsyncResult<boolean, string | Error>
        >();
        expectTypeOf(oredLater).toEqualTypeOf<
            AsyncResult<number | boolean, Error>
        >();
        expect(anded.unwrap()).toBe(true);
        expect(ored.unwrap()).toBe(1);
        expect(await andedLater.unwrap()).toBe(true);
        expect(await oredLater.unwrap()).toBe(1);
    });

    it('work on AsyncResult', async () => {
        const receiver = liftResult(result());
        const anded = receiver.and<boolean, Error>(Ok(true));
        const ored = receiver.or<boolean, Error>(later());

        expectTypeOf(anded).toEqualTypeOf<
            AsyncResult<boolean, string | Error>
        >();
        expectTypeOf(ored).toEqualTypeOf<
            AsyncResult<number | boolean, Error>
        >();
        expect(await anded.unwrap()).toBe(true);
        expect(await ored.unwrap()).toBe(1);
    });

    it('work on Result with an operand that may be async', async () => {
        const operand = (sync: boolean) => (sync ? Ok(true) : later());
        const anded = result().and<boolean, Error>(operand(false));

        expectTypeOf(anded).toEqualTypeOf<
            | Result<boolean, string | Error>
            | AsyncResult<boolean, string | Error>
        >();
        expect((await anded).unwrap()).toBe(true);
    });

    it('work on Option', () => {
        const anded = option().and<boolean>(Some(true));
        const ored = option().or<boolean>(Some(true));
        const xored = option().xor<boolean>(Some(true));
        const zipped = option().zip<boolean>(Some(true));

        expectTypeOf(anded).toEqualTypeOf<Option<boolean>>();
        expectTypeOf(ored).toEqualTypeOf<Option<number | boolean>>();
        expectTypeOf(xored).toEqualTypeOf<Option<number | boolean>>();
        expectTypeOf(zipped).toEqualTypeOf<Option<[number, boolean]>>();
        expect(anded.unwrap()).toBe(true);
        expect(ored.unwrap()).toBe(1);
        expect(xored.isNone()).toBe(true);
        expect(zipped.unwrap()).toStrictEqual([1, true]);
    });

    it('work on AsyncOption', async () => {
        const receiver = liftOption(option());
        const anded = receiver.and<boolean>(Some(true));
        const ored = receiver.or<boolean>(Some(true));
        const xored = receiver.xor<boolean>(Some(true));
        const zipped = receiver.zip<boolean>(thenable(Some(true)));

        expectTypeOf(anded).toEqualTypeOf<AsyncOption<boolean>>();
        expectTypeOf(ored).toEqualTypeOf<AsyncOption<number | boolean>>();
        expectTypeOf(xored).toEqualTypeOf<AsyncOption<number | boolean>>();
        expectTypeOf(zipped).toEqualTypeOf<AsyncOption<[number, boolean]>>();
        expect(await anded.unwrap()).toBe(true);
        expect(await ored.unwrap()).toBe(1);
        expect(await xored.isNone()).toBe(true);
        expect(await zipped.unwrap()).toStrictEqual([1, true]);
    });
});
