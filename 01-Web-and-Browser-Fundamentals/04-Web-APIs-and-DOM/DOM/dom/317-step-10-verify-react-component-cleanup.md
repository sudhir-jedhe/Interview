# Step 10: Verify React Component Cleanup

I add temporary instrumentation.

```jsx
useEffect(() => {
  console.log("mounted");

  return () => {
    console.log("unmounted");
  };
}, []);
```

Expected:

```text
mount
unmount
mount
unmount
```

If:

```text
mount
mount
mount
```

appears without matching unmounts, I investigate component lifecycle handling.

---

