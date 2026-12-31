# Option 1: React.memo (Component-Level Boundary)

#### Option 1: `React.memo` (Component-Level Boundary)

`React.memo` wraps the child component definition itself. It intercepts props passed by the parent and performs a **shallow prop check**.

```jsx
// 1. Wrap the child component definition
const ExpensiveChild = React.memo(function ExpensiveChild({ user, count }) {
  console.log('[ExpensiveChild Rendered]');
  return (
    <div>
      <h3>{user.name}</h3>
      <p>Count: {count}</p>
    </div>
  );
});

// 2. Parent renders normally
function Parent() {
  const [theme, setTheme] = useState('dark');
  const [count, setCount] = useState(0);

  const user = useMemo(() => ({ name: 'Alice' }), []);

  return (
    <div>
      <button onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>
        Toggle Theme
      </button>

      {/* Re-renders ONLY if `user` or `count` references change */}
      <ExpensiveChild user={user} count={count} />
    </div>
  );
}

```

---

