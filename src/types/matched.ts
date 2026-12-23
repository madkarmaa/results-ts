declare const matched: unique symbol;

/**
 * Marks a variant whose payload passed a predicate. No variant is assignable to
 * it, so a failed predicate does not rule out the variant itself.
 */
export type Matched = { readonly [matched]: true };
