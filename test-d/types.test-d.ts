import { expectError } from "tsd";
import { FrozenObject, borrowMut, transactionalMut } from "../src";

type State = {
    user: {
        name: string;
        roles: string[];
    };
    metrics: {
        daily: Array<{
            date: string;
            value: number;
        }>;
    };
};

declare const state: FrozenObject<State>;

//
// --- Deep readonly guarantees ---
// The following lines should all error at compile time to help developers catch mutation violations
//

// TO RUN THE TESTS, UNCOMMENT THE  @ts-expect-error BELOW
// NB: Getting error: Expected an error, but found none is the intended behavior here

// @ts-expect-error - deep readonly must prevent mutation
expectError(state.user.name = "Alice");

// @ts-expect-error - deep readonly must prevent mutation - array index reassignment
expectError(state.user.roles[0] = "admin");

// @ts-expect-error - deep readonly must prevent mutation - array mutation methods
expectError(state.user.roles.push("admin"));
// @ts-expect-error - deep readonly must prevent mutation - array mutation methods
expectError(state.metrics.daily.pop());

// @ts-expect-error - deep readonly must prevent mutation - nested array object mutation
expectError(state.metrics.daily[0].value = 100);

//
// --- Scoped mutation via borrowMut ---
//

borrowMut(state, mut => {
    mut.user.name = "Alice";
    mut.user.roles.push("admin");
    // I am using this only to silence ts-expect-error in this block
    // in production, if statement can be use to fail fast if invariants are broken
    mut.metrics.daily[0]!.value = 100;
});

//
// --- Transactional mutation ---
// Good for state machines or functional updates or snapshotting
//

const next = transactionalMut(state, mut => {
    mut.user.roles.push("editor");
    mut.metrics.daily.push({ date: "2024-01-01", value: 42 });
});

// @ts-expect-error - deep readonly must prevent mutation - returned value is still readonly
expectError(next.user.roles.push("oops"));
// @ts-expect-error - deep readonly must prevent mutation
expectError(next.metrics.daily[0].value = 999);
