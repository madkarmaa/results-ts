import * as library from '../src/index';
import { Err, None, Ok, Some } from '../src/index';
import { describe, expect, expectTypeOf, it } from 'vitest';
import { errorFrom, rejectionOf } from './support/helpers';

const parseUserId = (id: string) => {
    const parsed = parseInt(id, 10);
    if (isNaN(parsed))
        return Err({
            code: 'INVALID_INPUT',
            message: 'ID must be a valid number'
        } as const);
    if (parsed <= 0)
        return Err({
            code: 'INVALID_ID',
            message: 'ID must be positive'
        } as const);
    return Ok(parsed);
};

const fetchUser = (id: number) => {
    if (id === 13)
        return Err({ code: 'NOT_FOUND', message: 'User not found' } as const);
    return Ok({ id, name: 'Alice', role: 'admin' });
};

describe('guide examples', () => {
    it.each([
        ['10', 'Database Error: User not found'],
        ['1', 'Welcome, admin Alice!'],
        ['x', 'Validation Error: ID must be a valid number'],
        ['-1', 'Validation Error: ID must be positive']
    ])('handles the user id %s', (id, expected) => {
        const message = parseUserId(id)
            .map((value) => value + 3)
            .andThen(fetchUser)
            .match({
                Ok: (user) => `Welcome, ${user.role} ${user.name}!`,
                Err: (error) => {
                    if (error.code === 'NOT_FOUND')
                        return `Database Error: ${error.message}`;
                    return `Validation Error: ${error.message}`;
                }
            });
        expect(message).toBe(expected);
    });

    it.each([
        ['  Ada  ', 'ADA'],
        ['   ', 'ANONYMOUS'],
        [undefined, 'ANONYMOUS']
    ])('shows the nickname %s', (nickname, expected) => {
        const parseNickname = (value?: string) => {
            if (!value) return None();
            const trimmed = value.trim();
            return trimmed.length > 0 ? Some(trimmed) : None();
        };
        const displayName = parseNickname(nickname)
            .map((name) => name.toUpperCase())
            .match({ Some: (name) => name, None: () => 'ANONYMOUS' });
        expect(displayName).toBe(expected);
    });

    it('loads a user through an async chain', async () => {
        const loadUser = async (id: number) => {
            if (id === 13) return Err({ code: 'NOT_FOUND', id } as const);
            return Ok({ id, name: 'Ada' });
        };
        const nameOf = (id: number) =>
            Ok(id)
                .andThenAsync(loadUser)
                .map((user) => user.name)
                .unwrapOr('anonymous');
        expectTypeOf(nameOf(1)).toEqualTypeOf<Promise<string>>();
        expect(await nameOf(1)).toBe('Ada');
        expect(await nameOf(13)).toBe('anonymous');
    });

    it('unwraps, or rejects with the documented panic', async () => {
        expect(
            await Ok(21)
                .mapAsync(async (n) => n * 2)
                .unwrap()
        ).toBe(42);
        const failure = await rejectionOf(
            Err('boom')
                .mapAsync(async (n) => n)
                .unwrap()
        );
        expect(String(failure)).toBe(
            'PanicError: called `Result.unwrap()` on an `Err` value: "boom"'
        );
        expect(Err('oops').unwrapOr(0)).toBe(0);
        expect(errorFrom(() => Err('oops').unwrap()).name).toBe('PanicError');
    });
});

describe('package exports', () => {
    it.each(['Ok', 'Err', 'Some', 'None', 'catchUnwind', 'catchUnwindAsync'])(
        'exports %s',
        (name) => {
            expect(Object.entries(library)).toContainEqual([
                name,
                expect.any(Function)
            ]);
        }
    );

    it.each([
        'PanicError',
        'InvalidArgumentError',
        'FlattenError',
        'TransposeError'
    ])('does not export %s', (name) => {
        expect(Object.keys(library)).not.toContain(name);
    });
});
