# Why are immutable patterns important in frontend applications?

#### 25. Why are immutable patterns important in frontend applications?

Immutable patterns create a brand-new object reference whenever state changes.

This enables efficient **shallow reference equality checks (`oldState === newState`)** in framework rendering trees (e.g., React `React.memo`), skipping expensive deep object comparisons and making application state flow deterministic.

```javascript
const initialState = { name: 'Kiara', age: 3 };

// Immutable Update Pattern: Return a new object reference
const updatedState = {
  ...initialState,
  age: 4
};

console.log(initialState === updatedState); // false (React can instantly detect a change)

```

---

### Memory Management & Performance

