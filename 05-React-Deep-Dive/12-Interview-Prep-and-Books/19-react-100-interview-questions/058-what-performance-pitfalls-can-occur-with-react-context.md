# Question 58: What performance pitfalls can occur with React Context?

### Question 58: What performance pitfalls can occur with React Context?

- **Category:** Scenario | **Level:** Intermediate
- **Direct Answer:** Every component calling `useContext(Ctx)` re-renders whenever the provider's `value` changes by `Object.is`—so passing an unmemoized inline object `{ user, setUser }` or stuffing unrelated fast-changing states into one giant Context causes widespread re-render cascades.
- **Detailed Explanation:**
- **Mitigations:**

1. Memoize the provider's `value` object with `useMemo`.
2. Split frequently updating state from stable state/dispatch into separate Contexts.
3. Push state down or use component composition (`children`) so intermediate trees don't re-render.

- **Example:**

```js
function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  // Stabilize provider value so unrelated parent renders don't notify consumers
  const value = useMemo(() => ({ user, setUser }), [user]);
  return <AuthContext value={value}>{children}</AuthContext>;
}
```

- **Important Distinction:** Wrapping a consumer component in `React.memo` does **not** stop it from re-rendering when its subscribed Context changes.

---
