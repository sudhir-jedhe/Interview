# Why does reference equality matter?

## **23. Why does reference equality matter?**

Objects are compared by identity, not by their contents.

```javascript
const a = { name: "React" };
const b = { name: "React" };

console.log(a === b); // false
```

They contain the same data but refer to different objects.

This matters in React because:

- `React.memo` compares props.
- `useEffect` compares dependencies.
- `useMemo` tracks dependencies.
- State updates may be ignored when the new state is `Object.is`-equal to the previous state.

