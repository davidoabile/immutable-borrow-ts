/**
 * DeepReadonly<T>
 *
 * Recursively marks all properties of T as readonly.
 *
 * Design notes:
 * - Objects and arrays are both treated as objects in TypeScript
 * - This ensures that:
 *   - object properties cannot be reassigned
 *   - array indices cannot be reassigned
 *   - mutating array methods (push/pop/etc.) are disallowed
 * - Primitives fall through unchanged
 *
 * This satisfies the constraint that *all properties of T must be readonly*.
 */
export type DeepReadonly<T> =
    T extends object
    ? { readonly [K in keyof T]: DeepReadonly<T[K]> }
    : T;

/**
 * DeepMutable<T>
 *
 * The inverse of DeepReadonly<T>.
 * Recursively removes readonly modifiers from all properties.
 *
 * Used only inside controlled mutation scopes.
 */
export type DeepMutable<T> =
    T extends object
    ? { -readonly [K in keyof T]: DeepMutable<T[K]> }
    : T;

/**
 * FrozenObject<T>
 *
 * Represents an immutable reference to T.
 * Conceptually equivalent to Rust's `&T`.
 *
 * By default, all consumers receive this type and cannot mutate it.
 */
export type FrozenObject<T> = DeepReadonly<T>;
