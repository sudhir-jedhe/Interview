# **6/8 correct**

Try again

## **9. Quick revision**

- `undefined` is a primitive value.
- An uninitialized `let` or `var` evaluates to `undefined` after initialization.
- Missing function arguments become `undefined`.
- Functions without a return value return `undefined`.
- Missing object properties and array indices evaluate to `undefined`.
- Use `=== undefined` when the identifier is known to exist.
- Use `typeof` to check potentially undeclared identifiers, remembering the TDZ exception.
- Use `Object.hasOwn()` to distinguish a missing property from an existing property whose value is `undefined`.
- Use `??` when `0`, `false`, and `""` are valid values.
- Use `?.` for safe access through potentially nullish values.

**Recommended next topic:** JavaScript `null` — null vs undefined, null checks, coercion, `typeof null`, `Object.is()`, and practical React/API handling.

