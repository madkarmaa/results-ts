import conventionalCommits, {
    DEFAULT_COMMIT_TYPES
} from 'conventional-changelog-conventionalcommits';

// Show docs and dependency updates. The first matching entry wins, and the last
// one only gives other breaking chores a place in the order.
const types = [
    ...DEFAULT_COMMIT_TYPES.filter(({ type }) => !/^(chore|docs)$/.test(type)),
    { type: 'docs', section: 'Documentation' },
    { type: 'chore', section: 'Dependency Updates' },
    { type: 'chore', section: 'Miscellaneous Chores' }
];

export default () => {
    const preset = conventionalCommits({ types });
    const { transform } = preset.writer;

    preset.writer.transform = (commit, context) => {
        const entry = transform(commit, context);
        if (
            commit.type !== 'chore' ||
            (!commit.scope && commit.subject === 'update deps')
        )
            return entry;

        // Breaking changes stay in the notes, whatever their type.
        return entry?.notes.length
            ? { ...entry, type: 'Miscellaneous Chores' }
            : undefined;
    };

    return preset;
};
