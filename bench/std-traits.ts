import { inspect } from 'node:util';
import { bench, do_not_optimize, group, run } from 'mitata';
import { Err, None, Ok, Option, Result, Some } from '../src/index';
import { some, none, ok, err } from './fixtures';

type Item = { readonly id: number };

const sameId = (a: Item, b: Item) => a.id === b.id;

// Each loop does the same work as `fromIter`, without the operand checks.
const loopOptions = (options: Iterable<Option<number>>): Option<number[]> => {
    const values: number[] = [];
    for (const option of options) {
        if (option.isNone()) return None();
        values.push(option.unwrap());
    }
    return Some(values);
};

const loopResults = (
    results: Iterable<Result<number, number>>
): Result<number[], number> => {
    const values: number[] = [];
    for (const result of results) {
        if (result.isErr()) return Err(result.unwrapErr());
        values.push(result.unwrap());
    }
    return Ok(values);
};

for (const size of [10, 1000]) {
    for (const [outcome, failureIndex] of [
        ['all successful', -1],
        ['second item fails', 1]
    ] as const) {
        const indexes = Array.from({ length: size }, (_, index) => index);
        const options = indexes.map((index) =>
            index === failureIndex ? None<number>() : Some(index)
        );
        const results = indexes.map((index): Result<number, number> =>
            index === failureIndex ? Err(index) : Ok(index)
        );
        const workload = `${size} items, ${outcome}`;

        group(`Option.fromIter - ${workload}`, () => {
            bench(`Option.fromIter (${workload})`, () => {
                do_not_optimize(Option.fromIter(options));
            }).gc('once');
            bench(`Option hand-written loop (${workload})`, () => {
                do_not_optimize(loopOptions(options));
            }).gc('once');
        });

        group(`Result.fromIter - ${workload}`, () => {
            bench(`Result.fromIter (${workload})`, () => {
                do_not_optimize(Result.fromIter(results));
            }).gc('once');
            bench(`Result hand-written loop (${workload})`, () => {
                do_not_optimize(loopResults(results));
            }).gc('once');
        });
    }
}

group('Option - eq', () => {
    const same = Some(1);
    const different = Some(2);
    const left = Some<Item>({ id: 1 });
    const right = Some<Item>({ id: 1 });

    bench('Some.eq (same payload)', () => {
        do_not_optimize(some.eq(same));
    });
    bench('Some.eq (different payload)', () => {
        do_not_optimize(some.eq(different));
    });
    bench('Some.eq (None)', () => {
        do_not_optimize(some.eq(none));
    });
    bench('Some.eq (custom comparator)', () => {
        do_not_optimize(left.eq(right, sameId));
    });
});

group('Result - eq', () => {
    const same = Ok(1);
    const different = Ok(2);
    const left = Ok<Item>({ id: 1 });
    const right = Ok<Item>({ id: 1 });

    bench('Ok.eq (same payload)', () => {
        do_not_optimize(ok.eq(same));
    });
    bench('Ok.eq (different payload)', () => {
        do_not_optimize(ok.eq(different));
    });
    bench('Ok.eq (Err)', () => {
        do_not_optimize(ok.eq(err));
    });
    bench('Ok.eq (custom comparator)', () => {
        do_not_optimize(left.eq(right, sameId));
    });
});

group('Direct iteration', () => {
    bench('for...of Some', () => {
        for (const value of some) do_not_optimize(value);
    });
    bench('for...of None', () => {
        for (const value of none) do_not_optimize(value);
    });
    bench('for...of Ok', () => {
        for (const value of ok) do_not_optimize(value);
    });
    bench('for...of Err', () => {
        for (const value of err) do_not_optimize(value);
    });
});

group('Printing', () => {
    bench('util.inspect Some', () => {
        do_not_optimize(inspect(some));
    }).gc('once');
    bench('util.inspect Ok', () => {
        do_not_optimize(inspect(ok));
    }).gc('once');
});

if (import.meta.main) await run();
