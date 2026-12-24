import { inspect } from 'node:util';
import { describe, expect, it } from 'vitest';
import { Err, None, Ok, Some } from '../src/index';

type Wrap = (value: unknown) => unknown;
type TreeNode = {
    readonly name: string;
    readonly parent: unknown;
    readonly children: unknown[];
};

const MAX_CHARACTERS_PER_NODE = 500;
const MAX_MILLISECONDS = 1000;

const wrappers: ReadonlyArray<readonly [string, Wrap]> = [
    ['Some', (value) => Some(value)],
    ['Ok', (value) => Ok(value)],
    ['Err', (value) => Err(value)]
];

const same: Wrap = (value) => value;

const buildTree = (
    width: number,
    levels: number,
    wrapParent: Wrap,
    wrapChild: Wrap = same
): readonly [TreeNode, ...TreeNode[]] => {
    const root: TreeNode = { name: 'node-0', parent: None(), children: [] };
    const nodes: [TreeNode, ...TreeNode[]] = [root];
    let level = [root];
    for (let depth = 1; depth < levels; depth += 1) {
        const next: TreeNode[] = [];
        for (const parent of level)
            for (let index = 0; index < width; index += 1) {
                const child: TreeNode = {
                    name: `node-${nodes.length}`,
                    parent: wrapParent(parent),
                    children: []
                };
                parent.children.push(wrapChild(child));
                nodes.push(child);
                next.push(child);
            }
        level = next;
    }
    return nodes;
};

const expectSmall = (value: unknown, nodes: readonly TreeNode[]): void => {
    const start = performance.now();
    const text = inspect(value, { depth: null });

    expect(performance.now() - start).toBeLessThan(MAX_MILLISECONDS);
    expect(text.length).toBeLessThan(nodes.length * MAX_CHARACTERS_PER_NODE);
    for (const node of nodes) expect(text).toContain(`'${node.name}'`);
};

describe.each(wrappers)('a tree with parents in %s', (name, wrap) => {
    it.each([
        ['wide', 80, 2],
        ['balanced', 2, 7],
        ['deep', 1, 12]
    ])('stays small when %s', (_label, width, levels) => {
        const nodes = buildTree(width, levels, wrap);

        expectSmall(nodes[0], nodes);
        expect(inspect(nodes[0], { depth: null })).toContain(`${name}: `);
    });

    it('stays small when children are in containers too', () => {
        const nodes = buildTree(3, 4, wrap, wrap);

        expectSmall(nodes[0], nodes);
    });

    it('stays small when printing starts at a container or a leaf', () => {
        const nodes = buildTree(3, 4, wrap);

        expectSmall(wrap(nodes[0]), nodes);
        expectSmall(nodes[nodes.length - 1], nodes);
    });

    it('prints the same text every time', () => {
        const [root] = buildTree(2, 3, wrap);
        const text = inspect(root, { depth: null });

        expect(inspect(root, { depth: null })).toBe(text);
    });
});

describe('a payload that appears twice without a cycle', () => {
    const shared = { id: 7, tags: ['x', 'y'] };
    const full = "{ id: 7, tags: [ 'x', 'y' ] }";
    const container = Some(shared);

    it.each([
        ['in sibling containers', [Some(shared), Ok(shared), Err(shared)], 3],
        ['bare and in a container', { a: shared, b: Some(shared) }, 2],
        ['in one payload', Some([shared, shared]), 2],
        ['at different levels', Ok([Some(shared), Some(Err(shared))]), 2],
        ['in a container used twice', [container, container], 2],
        ['under a container', Some({ a: container, b: container }), 2]
    ])('is printed in full %s', (_label, value, times) => {
        const text = inspect(value, { depth: null });

        expect(text.split(full)).toHaveLength(times + 1);
        expect(text).not.toContain('[Circular');
    });
});
