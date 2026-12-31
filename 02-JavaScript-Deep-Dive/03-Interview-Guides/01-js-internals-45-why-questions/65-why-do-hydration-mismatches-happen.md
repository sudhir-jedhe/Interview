# Why do hydration mismatches happen?

## **20. Why do hydration mismatches happen?**

Common reasons:

- Current timestamps.
- Random values.
- Different locale formatting.
- Browser-only APIs used during initial rendering.
- Different server and client data.
- Invalid HTML nesting.
- Environment-dependent rendering.

Example:

```javascript
function Component() {
  const isBrowser = typeof window !== "undefined";

  return <p>{isBrowser ? "Browser" : "Server"}</p>;
}
```

The initial HTML differs.

Better: Render deterministic initial content and move browser-only behavior into an effect when appropriate.

```javascript
function Component() {
  const [isBrowser, setIsBrowser] = useState(false);

  useEffect(() => {
    setIsBrowser(true);
  }, []);

  return <p>{isBrowser ? "Browser" : "Loading"}</p>;
}
```

