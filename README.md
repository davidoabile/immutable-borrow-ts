# Immutable Borrow Pattern (Rust-inspired) for TypeScript

This project demonstrates a minimal, production-oriented approach to enforcing
deep immutability by default in TypeScript, with explicit, scoped mutation inspired
by Rust’s `&mut` borrowing model.

### Tooling Philosophy

The project uses strict TypeScript compiler settings and type-level tests (`tsd`)
to treat type contracts as first-class, testable system guarantees.

## Design Goals

- All properties of `T` are deeply readonly by default
- Mutation is explicit, scoped, and reviewable
- No unions, overloads, or call-site conditionals
- Minimal, readable type definitions
- Centralised unsafety (similar to Rust’s `unsafe`)

## Core Concepts

- `FrozenObject<T>` represents an immutable reference (`&T`)
- `borrowMut()` provides a scoped mutable borrow (`&mut T`)
- `transactionalMut()` enables pure, audit-friendly updates

## Why This Pattern

TypeScript cannot enforce borrow exclusivity or lifetimes like Rust.
This pattern enforces correctness at the API boundary, where most
real-world bugs occur, especially in regulated or AI-assisted systems.

## Testing

Type-level tests are written using `tsd` to ensure compile-time guarantees.

