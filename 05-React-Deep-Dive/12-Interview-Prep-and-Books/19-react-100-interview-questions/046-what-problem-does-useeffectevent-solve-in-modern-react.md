# Question 46: What problem does useEffectEvent solve in modern React?

### Question 46: What problem does `useEffectEvent` solve in modern React?

- **Category:** Concept | **Level:** Intermediate
- **Direct Answer:** `useEffectEvent` extracts non-reactive callback logic from an Effect so it can always read the latest props and state **without** forcing the enclosing Effect to re-synchronize when those values change.
- **Detailed Explanation:**
- Solves the classic dilemma where a chat connection should reconnect only when `roomId` changes, yet a toast notification inside `onConnected` needs the latest `theme` or `muted` setting.
- Effect Events are not reactive dependencies and must only be called from inside Effects.

- **Example:**

```js
function ChatRoom({ roomId, muted }) {
  const onConnected = useEffectEvent(() => {
    if (!muted) showToast("Connected!"); // Always reads latest `muted`
  });

  useEffect(() => {
    const conn = createConnection(roomId);
    conn.on("connected", onConnected);
    conn.connect();
    return () => conn.disconnect();
  }, [roomId]); // Does NOT reconnect when `muted` toggles!
}
```

- **Do Not Use It as a Dependency Escape Hatch:** Only wrap logic that genuinely shouldn't trigger re-synchronization.

---
