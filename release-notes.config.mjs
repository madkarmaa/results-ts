import conventionalCommits, {
    DEFAULT_COMMIT_TYPES
} from 'conventional-changelog-conventionalcommits';

// Show these hidden types. The first matching entry wins.
const types = [
    ...DEFAULT_COMMIT_TYPES.filter(({ type }) => !/^(chore|docs)$/.test(type)),
    { type: 'docs', section: 'Documentation' },
    { type: 'chore', section: 'Dependency Updates' }
];

export default () => {
    const preset = conventionalCommits({ types });
    const { transform } = preset.writer;

    preset.writer.transform = (commit, context) => {
        const entry = transform(commit, context);
        const isHiddenChore =
            commit.type === 'chore' &&
            (commit.scope || commit.subject !== 'update deps');

        // Breaking changes stay in the notes, whatever their type.
        return isHiddenChore && !entry?.notes.length ? undefined : entry;
    };

    return preset;
};
