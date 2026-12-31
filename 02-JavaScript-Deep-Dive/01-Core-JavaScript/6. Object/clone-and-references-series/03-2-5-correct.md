# **2 / 5 correct**

Try again

## **13. Quick revision cheat sheet**

| Concept            | Remember                      |
| ------------------ | ----------------------------- |
| Assignment         | Copies reference              |
| Spread             | Shallow clone                 |
| Object.assign      | Shallow clone                 |
| Array.slice        | Shallow clone                 |
| Array.from         | Shallow clone                 |
| structuredClone    | Deep clone of supported types |
| JSON cloning       | Deep clone with data loss     |
| Recursion          | Traverses nested structures   |
| WeakMap            | Tracks already-cloned objects |
| Structural sharing | Reuses unchanged references   |
| Immer              | Simplifies immutable updates  |

**Most important senior-level interview answer:**

> I avoid deep-cloning the entire object for routine React state updates. Instead, I use immutable updates and structural sharing, copying only the objects along the changed path. For cases where a genuine deep clone is needed, I prefer `structuredClone()` when the data is supported. For complex state updates, I may use Immer. I also consider circular references, special JavaScript types, performance, and memory overhead before choosing a cloning strategy.

**Next recommended topic:** JavaScript Object References, Pass-by-Value vs Pass-by-Reference, Shallow Comparison, Referential Equality, and how React.memo, useMemo, and useCallback depend on object identity.

