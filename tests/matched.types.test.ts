import { Ok, Some, type Matched, type Option, type Result } from '../src/index';
import { describe, expectTypeOf, it } from 'vitest';

const makeOption = (): Option<number> => Some(1);
const makeResult = (): Result<number, string> => Ok(1);

describe('Matched', () => {
    it('is documented as part of the package and no variant is assignable to it', () => {
        type Variant = Option<number> | Result<number, string>;
        expectTypeOf<Extract<Variant, Matched>>().toBeNever();
    });

    it('keeps the payload type after a plain predicate', () => {
        const option = makeOption();
        if (option.isSomeAnd((n) => n > 1)) {
            expectTypeOf(option.unwrap).returns.toEqualTypeOf<number>();
        }
        const good = makeResult();
        if (good.isOkAnd((n) => n > 1)) {
            expectTypeOf(good.unwrap).returns.toEqualTypeOf<number>();
        }
        const bad = makeResult();
        if (bad.isErrAnd((e) => e.length > 1)) {
            expectTypeOf(bad.unwrapErr).returns.toEqualTypeOf<string>();
        }
    });
});
