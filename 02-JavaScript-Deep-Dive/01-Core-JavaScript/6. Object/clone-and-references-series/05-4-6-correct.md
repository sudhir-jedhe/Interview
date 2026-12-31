# **4 / 6 correct**

Try again

## **16. Final revision cheat sheet**

| Concept                      | Key takeaway                                         |
| ---------------------------- | ---------------------------------------------------- |
| Primitive assignment         | Copies the value                                     |
| Object assignment            | Copies the reference value                           |
| JavaScript parameter passing | Always pass-by-value                                 |
| Object mutation              | Changes the shared object                            |
| Parameter reassignment       | Does not reassign caller's variable                  |
| Referential equality         | Same object identity                                 |
| Shallow comparison           | Compares top-level properties                        |
| React.memo                   | Memoizes component rendering based on props          |
| useMemo                      | Memoizes a calculated value                          |
| useCallback                  | Memoizes a function reference                        |
| Object.is                    | Used for React state and Hook dependency comparisons |
| Structural sharing           | Reuses unchanged references                          |

### **Most important senior-level interview answer**

> JavaScript is pass-by-value, including for objects. When an object is passed or assigned, the reference value is copied, so both variables can refer to the same object. React relies heavily on object identity and shallow comparisons. React.memo compares props shallowly, while useMemo and useCallback compare dependencies using Object.is. To avoid unnecessary renders, I maintain immutable state updates, use structural sharing, and stabilize object or function references only when profiling shows a performance benefit.

**Next recommended topic:** React Rendering Lifecycle and Reconciliation — Virtual DOM, Fiber Architecture, Render Phase vs Commit Phase, batching, concurrent rendering, and why components re-render.

