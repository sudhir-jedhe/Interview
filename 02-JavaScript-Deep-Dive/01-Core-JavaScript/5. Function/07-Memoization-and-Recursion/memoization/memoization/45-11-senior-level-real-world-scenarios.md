# **11. Senior-level real-world scenarios**

These are particularly important for an experienced React developer.

| Scenario                                            | What would you investigate or use?                               |
| --------------------------------------------------- | ---------------------------------------------------------------- |
| Child renders on every parent update                | React.memo, prop identity, component structure                   |
| Large list makes typing slow                        | useDeferredValue, virtualization, filtering optimization         |
| Context update renders hundreds of consumers        | Context value identity, provider structure, context splitting    |
| List items show incorrect local state after sorting | Stable keys based on unique IDs                                  |
| Expensive calculations repeat                       | useMemo or algorithmic optimization                              |
| Callback causes memoized child to render            | useCallback and dependency correctness                           |
| UI freezes during expensive rendering               | Fiber scheduling, transitions, workers, algorithmic optimization |
| Component renders but DOM stays unchanged           | Reconciliation and commit behavior                               |
| Effect runs twice in development                    | Strict Mode setup/cleanup behavior                               |
| New objects prevent memoization                     | Stable references, useMemo, or simpler prop design               |

