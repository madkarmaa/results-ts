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

const singleLine = (text: string): string => text.replace(/\s+/g, ' ');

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
            const text = singleLine(inspect(value, { depth }));
            expect(text.startsWith(`{ ${name}: { a: `)).toBe(true);
            expect(text).toContain("f: 'bottom'");
        }
    });

    it('limits a container inside other objects', () => {
        const holder = { first: { second: Some(deep) } };

        expect(inspect(holder)).not.toContain('bottom');
        expect(inspect(holder, { depth: null })).toContain("f: 'bottom'");
    });

    it('prints every level of nested containers when unlimited', () => {
        expect(singleLine(inspect(nest(10), { depth: null }))).toBe(
            `${'{ Some: '.repeat(9)}Some('bottom')${' }'.repeat(9)}`
        );
    });

    it('changes how object payloads print only above depth 4', () => {
        for (const depth of [2, 3, 4])
            expect(inspect(Ok({ id: 1 }), { depth })).toBe('Ok({ id: 1 })');
        for (const depth of [5, 100, Infinity, null])
            expect(inspect(Ok({ id: 1 }), { depth })).toBe('{ Ok: { id: 1 } }');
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

        expect(inspect(node)).toContain('Some(');
        expect(inspect(node.next)).toContain('Some(');
        for (const value of [node, node.next]) {
            const text = inspect(value, { depth: null });
            expect(text).toContain('Some: ');
            expect(text).toContain('[Circular');
        }
    });

    it.each([0, 1, 2, 4, 5, 100, Infinity, null])(
        'ends for an option that contains itself at depth %s',
        (depth) => {
            const option = Some<unknown>(1);
            option.insert(option);

            expect(() => inspect(option, { depth })).not.toThrow();
            expect(() => inspect({ option }, { depth })).not.toThrow();
        }
    );
});
