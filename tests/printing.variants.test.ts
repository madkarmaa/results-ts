import { format, inspect, stripVTControlCharacters } from 'node:util';
import { describe, expect, it } from 'vitest';
import { Err, None, Ok, Some } from '../src/index';
import { hostilePayloads } from './support/payloads';

class Point {
    constructor(
        readonly x: number,
        readonly y: number
    ) {}
}

const printable = hostilePayloads.filter(
    ([, payload]) => !(payload instanceof Error)
);

describe('inspect on containers', () => {
    it.each([
        ['Some(1)', Some(1)],
        ["Some('a')", Some('a')],
        ['Some(undefined)', Some(undefined)],
        ['None', None()],
        ['Ok(1)', Ok(1)],
        ["Err('a')", Err('a')],
        ['Ok([ 80, 443 ])', Ok([80, 443])],
        ["Err('Invalid port: http')", Err('Invalid port: http')],
        ['Some({ id: 1 })', Some({ id: 1 })],
        ['Some(Point { x: 1, y: 2 })', Some(new Point(1, 2))],
        ["Ok(Map(1) { 'a' => 1 })", Ok(new Map([['a', 1]]))]
    ])('prints %s', (expected, container) => {
        expect(inspect(container)).toBe(expected);
        expect(format(container)).toBe(expected);
    });

    it('prints nested containers', () => {
        expect(inspect(Some(Some(1)))).toBe('Some(Some(1))');
        expect(inspect(Some(None()))).toBe('Some(None)');
        expect(inspect(Ok(Some('a')))).toBe("Ok(Some('a'))");
        expect(inspect(Err(Ok(None())))).toBe('Err(Ok(None))');
        expect(inspect(Some({ inner: Err(1) }))).toBe(
            'Some({ inner: Err(1) })'
        );
    });

    it('prints containers inside objects and collections', () => {
        expect(inspect({ user: Some('Ada'), error: None() })).toBe(
            "{ user: Some('Ada'), error: None }"
        );
        expect(inspect([Ok(1), Err('a')])).toBe("[ Ok(1), Err('a') ]");
        expect(inspect(new Set([Some(1)]))).toBe('Set(1) { Some(1) }');
        expect(format('%s %O', 'got', { a: Some(1) })).toContain('Some(1)');
    });

    it.each(printable)('prints %s as the payload', (_label, payload) => {
        const text = inspect(payload);

        expect(inspect(Some(payload))).toBe(`Some(${text})`);
        expect(inspect(Ok(payload))).toBe(`Ok(${text})`);
        expect(inspect(Err(payload))).toBe(`Err(${text})`);
    });

    it('prints the name and message of an Error', () => {
        const text = inspect(Err(new TypeError('broken')));

        expect(text.startsWith('Err(')).toBe(true);
        expect(text).toContain('TypeError: broken');
    });

    it('uses the custom inspection of the payload', () => {
        const secret = { [inspect.custom]: () => '<redacted>' };

        expect(inspect(Some(secret))).toBe('Some(<redacted>)');
    });

    it('prints every part of a payload that spans lines', () => {
        const words = ['a', 'b', 'c'].map((letter) => letter.repeat(60));
        const text = inspect(Ok(words));

        expect(text.startsWith('Ok(')).toBe(true);
        expect(text.endsWith(')')).toBe(true);
        for (const word of words) expect(text).toContain(`'${word}'`);
    });

    it('prints the same text with colors enabled', () => {
        for (const container of [Some('a'), None(), Ok(1), Err({ id: 1 })])
            expect(
                stripVTControlCharacters(inspect(container, { colors: true }))
            ).toBe(inspect(container));
    });

    it('prints the current state of a mutated option', () => {
        const option = None<number>();
        option.insert(1);
        expect(inspect(option)).toBe('Some(1)');

        option.take();
        expect(inspect(option)).toBe('None');
    });
});
