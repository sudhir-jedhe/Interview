# Redux Toolkit (RTK) & RTK Query — Quick Cheat Sheet

> **Back to Module:** [README.md](README.md) · **Parent Track:** [../README.md](../README.md) · **Track Cheat Sheet:** [../00-CHEAT-SHEET.md](../00-CHEAT-SHEET.md)

---

## 1. Modern RTK Mental Model
- Use **`configureStore()`** + **`createSlice()`** (uses Immer under the hood for safe immutable updates).
- Never mutate state outside Immer; derive computed values with **`createSelector()`** (Reselect memoization).
- Use **`RTK Query`** (`createApi`) for API caching, invalidation tags (`providesTags` / `invalidatesTags`), and loading flags.
