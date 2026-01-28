import { FrozenObject, DeepMutable } from "./types";

/**
 * borrowMut
 *
 * Provides a scoped mutable borrow of an otherwise immutable value.
 *
 * This function is intended for:
 * - in-memory state updates
 * - ephemeral mutations
 * - cases where state is not persisted
 * - scenarios where auditability is achieved through external logging
 *
 * Design rationale:
 * - Mirrors Rust’s `&mut T` at the API boundary
 * - Keeps mutation explicit and reviewable
 * - Avoids unnecessary cloning when rollback is not required
 *
 * Important:
 * - This function mutates the existing object reference
 * - It does not provide isolation, rollback, or snapshot guarantees
 * - Callers must ensure that partial mutation is acceptable
 *
 * Use this when:
 * - mutation is short-lived
 * - failure does not require recovery of prior state
 * - performance and minimal allocation are preferred
 */
export function borrowMut<T>(
    value: FrozenObject<T>,
    fn: (mut: DeepMutable<T>) => void
): void {
    fn(value as unknown as DeepMutable<T>);
}

/**
 * transactionalMut
 *
 * Performs a transactional-style mutation by cloning the input value,
 * applying mutations to the clone, and returning a new immutable snapshot.
 *
 * This function exists for domains where correctness, isolation, and
 * recoverability are more important than mutation throughput.
 *
 * Typical use cases include:
 * - database-like state transitions
 * - healthcare or regulated workflows
 * - financial or ledger-style updates
 * - blockchain or append-only systems
 * - any scenario requiring rollback or deterministic replay
 *
 * Design rationale:
 * - Avoids mutating shared or persisted state directly
 * - Provides isolation between "before" and "after" states
 * - Enables auditability, replay, and failure recovery
 * - Makes state transitions explicit and intentional
 *
 * Trade-offs:
 * - Introduces a deep clone
 * - Higher memory and CPU cost than in-place mutation
 *
 * Use this when:
 * - partial mutation is unacceptable
 * - failure must not corrupt existing state
 * - snapshots or checkpoints are required
 * - state transitions must be deterministic and auditable
 */
export function transactionalMut<T>(
    value: FrozenObject<T>,
    fn: (mut: DeepMutable<T>) => void
): FrozenObject<T> {
    const clone = structuredClone(value) as DeepMutable<T>;
    fn(clone);
    return clone as FrozenObject<T>;
}
