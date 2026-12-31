# **1. React Hooks & Component Rendering**

## **1. What can cause an infinite loop when updating state inside **`useEffect`**?**

An infinite loop happens when an effect updates state, that update causes a render, and the effect runs again because one of its dependencies changed.

### **Example: Missing dependency array**

```javascript
function Counter() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    setCount(count + 1);
  });

  return <h2>{count}</h2>;
}
```

Why does it happen?

1. Component renders.
2. Effect executes.
3. State updates.
4. Component renders again.
5. Effect executes again.

### **Example: Incorrect dependency**

```javascript
function Users() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    setUsers([...users, "John"]);
  }, [users]);

  return <div>{users.length}</div>;
}
```

Every update creates a new array reference, so the dependency changes again.

### **Correct approaches**

**Approach 1: Avoid unnecessary effects**

```javascript
function Counter() {
  const [count, setCount] = useState(0);

  return <button onClick={() => setCount((c) => c + 1)}>{count}</button>;
}
```

**Approach 2: Use an empty dependency array for one-time synchronization**

```javascript
useEffect(() => {
  setUsers(["John"]);
}, []);
```

This is appropriate only if the value really should be initialized once by that effect.

**Approach 3: Derive values instead of storing redundant state**

```javascript
const fullName = `${firstName} ${lastName}`;
```

You don't need an effect to keep `fullName` synchronized with `firstName` and `lastName`.

**Senior-level point:** Don't blindly remove dependencies to stop an infinite loop. Understand why the effect is running and restructure the state or effect logic.

## **2. How does **`useLayoutEffect`** differ from **`useEffect`**?**

| `useEffect`                                            | `useLayoutEffect`                                             |
| ------------------------------------------------------ | ------------------------------------------------------------- |
| Runs after the browser has had an opportunity to paint | Runs after DOM mutations but before browser paint             |
| Doesn't block paint in the normal case                 | Blocks painting while its synchronous work runs               |
| Preferred for most effects                             | Used for layout measurement and synchronous visual correction |
| Suitable for subscriptions and data synchronization    | Suitable for measuring DOM dimensions                         |

### **Example using **`useLayoutEffect`

Suppose a tooltip must be positioned based on an element's dimensions.

```javascript
function Tooltip() {
  const ref = useRef(null);
  const [height, setHeight] = useState(0);

  useLayoutEffect(() => {
    const rect = ref.current.getBoundingClientRect();
    setHeight(rect.height);
  }, []);

  return <div ref={ref}>Tooltip height: {height}</div>;
}
```

`useLayoutEffect` allows the measurement and resulting update to happen before the browser paints the corrected layout.

**When to use it:** Only when you need to measure or synchronously adjust layout before paint. Otherwise prefer `useEffect`.

## **3. What strategies do you use to reduce unnecessary re-renders?**

I first identify which component is rendering and why.

Common strategies:

1. Keep state close to where it is used.
2. Split large components into smaller components.
3. Use `React.memo` for suitable expensive children.
4. Use `useMemo` for expensive calculations when worthwhile.
5. Use `useCallback` when stable function identity matters.
6. Split frequently changing Context values.
7. Use selector-based subscriptions for large shared state.
8. Virtualize large lists.
9. Avoid unnecessary state updates.
10. Avoid storing derived data in state.

### **Example: Context causing excessive re-renders**

```javascript
const AppContext = createContext(null);

function AppProvider({ children }) {
  const [user, setUser] = useState(null);
  const [theme, setTheme] = useState("light");

  return (
    <AppContext.Provider value={{ user, setUser, theme, setTheme }}>
      {children}
    </AppContext.Provider>
  );
}
```

A component that only reads `theme` still subscribes to the entire Context value. When `user` changes, the provider value changes and its consumers are notified.

Possible solution: split Contexts according to update patterns.

```javascript
const UserContext = createContext(null);
const ThemeContext = createContext(null);
```

Now theme consumers don't subscribe to user-context changes.

**Important:** A parent render does not automatically mean every child must do expensive work. Profile before introducing memoization.

## **4. When should you choose **`useCallback`** over **`useMemo`**?**

Both hooks cache values between renders, but they serve different purposes.

| Hook          | Caches              | Returns   |
| ------------- | ------------------- | --------- |
| `useCallback` | Function definition | Function  |
| `useMemo`     | Calculation result  | Any value |

### **useCallback**

```javascript
const handleClick = useCallback(() => {
  console.log("Clicked");
}, []);
```

Useful when passing a callback to a memoized child or when a stable function reference is required by another hook.

### **useMemo**

```javascript
const filteredUsers = useMemo(() => {
  return users.filter((user) => user.name.includes(search));
}, [users, search]);
```

Useful when the calculation is expensive and its dependencies remain unchanged between renders.

### **Interview answer**

"I use `useCallback` to preserve function identity when that identity matters, particularly for memoized children or hook dependencies. I use `useMemo` to cache an expensive calculation or stabilize a value. I don't use either automatically because memoization also has costs."

