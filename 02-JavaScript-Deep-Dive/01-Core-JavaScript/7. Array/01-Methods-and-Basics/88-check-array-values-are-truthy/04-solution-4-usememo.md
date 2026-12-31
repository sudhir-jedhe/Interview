# Solution 4 – useMemo

### **Solution 4 – useMemo**

Memoize expensive combination generation when its inputs have not changed.

```javascript
const combinations = React.useMemo(() => {
    return cartesianProduct([
        sizes,
        colors,
        materials
    ]);
}, [sizes, colors, materials]);
```

Important: `useMemo` avoids recalculation when dependencies are unchanged, but it does not reduce the cost of initially generating 100,000 combinations. It also retains the generated result in memory.

### **Recommended senior-level architecture**

| Technique             | Purpose                                     |
| --------------------- | ------------------------------------------- |
| Lazy generation       | Avoid creating all combinations immediately |
| Pagination            | Show a limited number of results            |
| Virtualization        | Render only visible rows                    |
| React.memo            | Avoid unnecessary child rendering           |
| useMemo               | Avoid unnecessary recalculation             |
| Server-side filtering | Reduce data transferred to the client       |
| Stable keys           | Preserve correct component identity         |

**Best practical combination:** Generate or fetch only the required page, apply filtering before rendering, and use virtualization if the displayed result set is still large.

## **Final interview revision**

| Question                      | Main concept                        |
| ----------------------------- | ----------------------------------- |
| 1. Original reduce complexity | Repeated accumulator copying        |
| 2. Number of combinations     | Multiplication principle            |
| 3. Three or more arrays       | Generalized Cartesian product       |
| 4. Avoid memory allocation    | Generator and lazy evaluation       |
| 5. First 100 combinations     | Early termination                   |
| 6. Remove duplicates          | Set and equality semantics          |
| 7. Empty arrays               | Empty product rules                 |
| 8. Arrays of objects          | Object references and business keys |
| 9. No array methods           | Nested loops                        |
| 10. React performance         | Virtualization and memoization      |

**Important distinction for interviews:** Cartesian product generates every possible combination. It is different from a mathematical combination problem where order may not matter and elements may be selected without replacement.x
