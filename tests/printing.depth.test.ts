import { inspect } from 'node:util';
import { describe, expect, it } from 'vitest';
import { Err, Ok, Some } from '../src/index';
import type { Option } from '../src/index';

const deep = { a: { b: { c: { d: { e: { f: 'bottom' } } } } } };

const nest = (levels: number): Option<unknown> => {
    let option: Option<unknown> = Some<unknown>('bottom');
    for (let level = 1; level < levels; level += 1)
        option = Some<unknown>(option);
    return option;
};

const containers = [
    ['Some', Some(deep)],
    ['Ok', Ok(deep)],
    ['Err', Err(deep)]
] as const;

describe('the depth option', () => {
    it.each(containers)('limits the payload of %s', (name, container) => {
        expect(inspect(container)).not.toContain('bottom');
        expect(inspect(container, { depth: 0 })).not.toContain('b:');
        expect(inspect(container, { depth: 0 }).startsWith(name)).toBe(true);
    });

    it.each(containers)('prints %s in full when unlimited', (name, value) => {
        for (const depth of [null, Infinity]) {
            const text = inspect(value, { depth });
            expect(text.startsWith(`${name}(`)).toBe(true);
            expect(text).toContain("f: 'bottom'");
        }
    });

    it('limits a container inside other objects', () => {
        const holder = { first: { second: Some(deep) } };

        expect(inspect(holder)).not.toContain('bottom');
        expect(inspect(holder, { depth: null })).toContain("f: 'bottom'");
    });

    it('prints every level of nested containers when unlimited', () => {
        expect(inspect(nest(10), { depth: null })).toBe(
            `${'Some('.repeat(10)}'bottom'${')'.repeat(10)}`
        );
    });

    it('prints a primitive payload at depth 0', () => {
        expect(inspect(Some(1), { depth: 0 })).toBe('Some(1)');
    });
});

describe('circular payloads', () => {
    it('marks an object that refers to itself', () => {
        const node: { self?: unknown } = {};
        node.self = node;

        for (const container of [Some(node), Ok(node), Err(node)])
            for (const depth of [2, null])
                expect(inspect(container, { depth })).toContain('[Circular');
    });

    it('ends for an object that contains itself in an option', () => {
        const node: { next?: Option<unknown> } = {};
        node.next = Some<unknown>(node);

        for (const depth of [2, null]) {
            expect(inspect(node, { depth })).toContain('Some(');
            expect(inspect(node.next, { depth })).toContain('Some(');
        }
    });

    it('ends for an option that contains itself', () => {
        const option = Some<unknown>(1);
        option.insert(option);

        expect(inspect(option).startsWith('Some(')).toBe(true);
    });

    it('ends for an option that contains itself when unlimited', () => {
        const option = Some<unknown>(1);
        option.insert(option);

        expect(inspect(option, { depth: null }).startsWith('Some(')).toBe(true);
    });
});
