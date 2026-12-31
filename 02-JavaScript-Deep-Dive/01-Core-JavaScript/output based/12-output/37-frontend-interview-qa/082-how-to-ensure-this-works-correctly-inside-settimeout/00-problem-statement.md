# How to ensure this works correctly inside setTimeout?

### 3. How to ensure `this` works correctly inside `setTimeout`?

When a normal function callback runs inside `setTimeout`, it is invoked by the runtime timer in the global execution context, causing `this` to point to `window` (or `undefined` in strict mode).

