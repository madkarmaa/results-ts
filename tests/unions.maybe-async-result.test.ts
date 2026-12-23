import { describe, expect, expectTypeOf, it } from 'vitest';
import { Err, Ok } from '../src/index';
import type { AsyncResult, Result } from '../src/index';
import { err, ok, resultState } from './support/helpers';
import { liftResult } from './support/lift';

type MaybeAsync<T, E> = Result<T, E> | AsyncResult<T, E>;

const cached = (hit: boolean) => (hit ? Ok(1) : liftResult(Ok(1)));
const failing = (hit: boolean) => (hit ? Err('x') : liftResult(Err('x')));
const fetched = (hit: boolean) => (hit ? Ok(1) : liftResult(Err('x')));
const operand = (sync: boolean) =>
    sync ? Ok('next') : Promise.resolve(Ok('next'));

const modes = [
    [true, true],
    [true, false],
    [false, true],
    [false, false]
] as const;

describe('results that may be sync or async', () => {
    it.each(modes)(
        'and works with sync receiver %s and sync operand %s',
        async (receiverSync, operandSync) => {
            const next = operand(operandSync);
            const combined = cached(receiverSync).and(next);
            const settled = await combined;

            expectTypeOf(combined).toExtend<MaybeAsync<string, never>>();
            expectTypeOf(settled.unwrap()).toEqualTypeOf<string>();
            expect('then' in combined).toBe(!(receiverSync && operandSync));
            expect(resultState(settled)).toStrictEqual(ok('next'));
            expect(
                resultState(await failing(receiverSync).and(next))
            ).toStrictEqual(err('x'));
        }
    );

    it.each(modes)(
        'or works with sync receiver %s and sync operand %s',
        async (receiverSync, operandSync) => {
            const next = operand(operandSync);
            const combined = failing(receiverSync).or(next);
            const settled = await combined;

            expectTypeOf(combined).toExtend<MaybeAsync<string, never>>();
            expectTypeOf(settled.unwrap()).toEqualTypeOf<string>();
            expect('then' in combined).toBe(!(receiverSync && operandSync));
            expect(resultState(settled)).toStrictEqual(ok('next'));
            expect((await cached(receiverSync).or(next)).unwrap()).toBe(1);
        }
    );

    it('work when each variant is sync or async', async () => {
        const combined = fetched(false).and(Ok(true));

        expectTypeOf(combined).toExtend<MaybeAsync<boolean, string>>();
        expect(resultState(await combined)).toStrictEqual(err('x'));
        expect(resultState(await fetched(true).and(Ok(true)))).toStrictEqual(
            ok(true)
        );
        expect((await fetched(false).or(Ok(2))).unwrap()).toBe(2);
    });

    it.each([true, false])(
        'work on an ordinary receiver with sync operand %s',
        async (sync) => {
            const receiver = (): Result<number, string> => Ok(1);
            const anded = receiver().and(operand(sync));
            const ored = receiver().or(operand(sync));

            expectTypeOf(anded).toExtend<MaybeAsync<string, string>>();
            expectTypeOf(ored).toExtend<MaybeAsync<number | string, never>>();
            expect((await anded).unwrap()).toBe('next');
            expect((await ored).unwrap()).toBe(1);
        }
    );
});

describe('and and or on a union of async results', () => {
    const load = (found: boolean) =>
        found
            ? Ok(1).mapAsync(async (n) => n)
            : Err('x').mapAsync(async (n) => n);
    const loadUser = async (id: number) => {
        if (id === 13) return Err({ code: 'NOT_FOUND', id } as const);
        return Ok({ id, name: 'Ada' });
    };

    it('accept sync operands', async () => {
        const combined = load(false).and(Ok(true));

        expectTypeOf(combined).toExtend<AsyncResult<boolean, string>>();
        expect(await combined.unwrapErr()).toBe('x');
        expect(await load(true).and(Ok(true)).unwrap()).toBe(true);
        expect(await load(false).or(Ok(true)).unwrap()).toBe(true);
        expect(await load(true).or(Err(404)).unwrap()).toBe(1);
    });

    it('accept promises of an unannotated union', async () => {
        const user = await load(true).and(loadUser(1));
        const missing = await Ok(1).and(loadUser(13));

        expectTypeOf(user.unwrap()).toEqualTypeOf<{
            id: number;
            name: string;
        }>();
        expect(user.unwrap()).toStrictEqual({ id: 1, name: 'Ada' });
        expect(missing.unwrapErr()).toStrictEqual({
            code: 'NOT_FOUND',
            id: 13
        });
        expect((await load(false).or(loadUser(1))).isOk()).toBe(true);
    });
});
