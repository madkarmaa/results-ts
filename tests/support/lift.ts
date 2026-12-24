import { Ok, Some } from '../../src/index';
import type { AsyncOption, AsyncResult, Option, Result } from '../../src/index';
import { thenable } from './helpers';

export const liftOption = <T>(option: Option<T>): AsyncOption<T> =>
    Some(null).and(thenable(option));

export const liftResult = <T, E>(result: Result<T, E>): AsyncResult<T, E> =>
    Ok(null).and(thenable(result));

export const rejectedOption = (reason: unknown): AsyncOption<number> =>
    Some(null).and(Promise.reject<Option<number>>(reason));

export const rejectedResult = (reason: unknown): AsyncResult<number, string> =>
    Ok(null).and(Promise.reject<Result<number, string>>(reason));
