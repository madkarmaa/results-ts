import { InvalidArgumentError } from './errors';
import { None, Some } from './option';
import { Err, Ok } from './result';
import type { ErrOf, OkOf, Option, Result, SomeOf } from './types';
import { isOptionOperand, isResultOperand } from './utils';

/**
 * Turns many options into one option of all their values.
 *
 * Returns `Some` with the values in order, or `None` as soon as one item is `None`.
 * Later items are not read. An empty iterable returns `Some([])`.
 *
 * @param options - The options to collect.
 * @returns `Some` with every value, or `None`.
 */
export function collectOptions<O extends Option<unknown>>(
    options: Iterable<O>
): Option<SomeOf<O>[]>;
export function collectOptions(
    options: Iterable<Option<unknown>>
): Option<unknown[]> {
    const values: unknown[] = [];
    for (const option of options) {
        if (!isOptionOperand(option))
            throw new InvalidArgumentError('Every item must be an Option');
        if (!option._isSome) return None();
        values.push(option.unwrap());
    }
    return Some(values);
}

/**
 * Turns many results into one result of all their `Ok` values.
 *
 * Returns `Ok` with the values in order, or the first `Err`. Items after the
 * first `Err` are not read. An empty iterable returns `Ok([])`.
 *
 * To collect async results, await them first: `collectResults(await Promise.all(results))`.
 *
 * @param results - The results to collect.
 * @returns `Ok` with every value, or the first `Err`.
 */
export function collectResults<R extends Result<unknown, unknown>>(
    results: Iterable<R>
): Result<OkOf<R>[], ErrOf<R>>;
export function collectResults(
    results: Iterable<Result<unknown, unknown>>
): Result<unknown[], unknown> {
    const values: unknown[] = [];
    for (const result of results) {
        if (!isResultOperand(result))
            throw new InvalidArgumentError('Every item must be a Result');
        if (!result._isOk) return Err(result.unwrapErr());
        values.push(result.unwrap());
    }
    return Ok(values);
}
