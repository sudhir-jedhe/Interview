# Question 25: What are Hooks in React?

### Question 25: What are Hooks in React?

- **Category:** Concept | **Level:** Beginner
- **Direct Answer:** Hooks are built-in and custom functions (prefixed with `use`) that let function components hook into React state, lifecycle synchronization, context, refs, and reusable stateful logic.
- **Detailed Explanation:**
- Core Hooks include `useState`, `useEffect`, `useRef`, `useContext`, `useReducer`, `useMemo`, and `useCallback`.
- Custom Hooks compose built-in Hooks to share stateful logic across multiple components without wrapper component hell.

- **Example:**

```js
function UserBadge() {
  const theme = useContext(ThemeContext); // Context Hook
  const [likes, setLikes] = useState(0); // State Hook
  return (
    <button className={theme} onClick={() => setLikes(likes + 1)}>
      {likes}
    </button>
  );
}
```

- **Important Distinction:** Hooks share **stateful logic**, not state itself—each component calling a Hook maintains isolated state slots.

---
