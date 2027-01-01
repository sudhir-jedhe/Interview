# Solution 3: Global State Management (Redux Toolkit / React Context)

### Solution 3: Global State Management (Redux Toolkit / React Context)

If your project already uses Redux or Context API:

1. **Component A** triggers an action/thunk to fetch data on mount.
2. The fetched data is saved in the **Redux Store** or **Context State**.
3. **Component B** checks if `store.users` already contains data before dispatching another API request. If data exists, it reads directly from `useSelector`.

---

