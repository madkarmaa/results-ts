import { InvalidArgumentError } from './errors';
import { None, Some } from './option';
import { Err, Ok } from './result';
import type {
    ErrOf,
    ErrResult,
    NoneOption,
    OkOf,
    OkResult,
    SomeOf,
    SomeOption
} from './types';
import { isOptionOperand, isResultOperand } from './utils';

// `Option` and `Result` name both a type and a value, so `Option.fromIter` reads
// like Rust's `Option::from_iter`. One module must declare both for each name.

/**
 * `Option<T>` is either `Some(value)` with a value of type `T`, or `None`.
 * Use `match` to handle both variants.
 *
 * Invalid callbacks and operands throw errors. Callback exceptions propagate.
 *
 * `and`, `or`, `xor`, and `zip` return an `AsyncOption` for promise-like operands.
 * They capture the receiver's state at invocation and resolve the operand even
 * when its value is unused. Operand rejections propagate.
 *
 * @template T The contained value type.
 */
export type Option<T> = SomeOption<T> | NoneOption<T>;

/**
 * `Result<T, E>` is either `Ok(value)` with a value of type `T`, or
 * `Err(error)` with an error of type `E`. Return it for recoverable failures.
 *
 * Invalid callbacks and operands throw errors. Callback exceptions propagate.
 *
 * `and` and `or` return an `AsyncResult` for promise-like operands. They resolve
 * the operand even when its value is unused. Operand rejections propagate.
 *
 * @template T - The success value type.
 * @template E - The error value type.
 */
export type Result<T, E> = OkResult<T, E> | ErrResult<T, E>;

function optionFromIter<T>(iter: Iterable<Option<T>>): Option<T[]>;
function optionFromIter<O extends Option<unknown>>(
    iter: Iterable<O>
): Option<SomeOf<O>[]>;
function optionFromIter(iter: Iterable<Option<unknown>>): Option<unknown[]> {
    const values: unknown[] = [];
    for (const option of iter) {
        if (!isOptionOperand(option))
            throw new InvalidArgumentError('Every item must be an Option');
        if (!option._isSome) return None();
        values.push(option.unwrap());
    }
    return Some(values);
}

function resultFromIter<T, E>(iter: Iterable<Result<T, E>>): Result<T[], E>;
function resultFromIter<R extends Result<unknown, unknown>>(
    iter: Iterable<R>
): Result<OkOf<R>[], ErrOf<R>>;
function resultFromIter(
    iter: Iterable<Result<unknown, unknown>>
): Result<unknown[], unknown> {
    const values: unknown[] = [];
    for (const result of iter) {
        if (!isResultOperand(result))
            throw new InvalidArgumentError('Every item must be a Result');
        if (!result._isOk) return Err(result.unwrapErr());
        values.push(result.unwrap());
    }
    return Ok(values);
}

export const Option = {
    /**
     * Takes each option in `iter`. If one is `None`, no further options are taken and `None` is returned.
     * Otherwise returns `Some` with an array of all the values, in order.
     */
    fromIter: optionFromIter
} as const;

export const Result = {
    /**
     * Takes each result in `iter`. If one is `Err`, no further results are taken and that `Err` is returned.
     * Otherwise returns `Ok` with an array of all the values, in order.
     *
     * To collect async results, await them first: `Result.fromIter(await Promise.all(results))`.
     */
    fromIter: resultFromIter
} as const;
