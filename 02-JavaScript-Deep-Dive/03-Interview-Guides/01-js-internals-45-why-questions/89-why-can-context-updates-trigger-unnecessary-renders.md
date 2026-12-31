# Why can Context updates trigger unnecessary renders?

## **44. Why can Context updates trigger unnecessary renders?**

Context consumers subscribe to the provider value.

When that value changes, consumers using that Context are updated even if they only need a field that didn't change.

Example:

```javascript
const value = {
  cart,
  theme,
  user,
};
```

If `cart` changes, the provider value changes too.

Solutions:

1. Split Contexts.
2. Stabilize provider values where appropriate.
3. Separate state and dispatch Contexts.
4. Use selector-based stores for fine-grained subscriptions.

`React.memo` alone does not prevent a component from updating when a Context it consumes changes.

