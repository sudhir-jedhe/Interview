# Question 43: How should you think about the lifecycle and cleanup of a React Effect?

### Question 43: How should you think about the lifecycle and cleanup of a React Effect?

- **Category:** Concept | **Level:** Intermediate
- **Direct Answer:** Think of an Effect as a **synchronization cycle** with an external system rather than class lifecycle callbacks: each Effect starts synchronizing after commit and runs its cleanup function to stop that exact synchronization before re-running with new dependencies or unmounting.
- **Detailed Explanation:**
- A single mounted component can start and clean up an Effect dozens of times as its dependencies (like `roomId`) change.
- Every setup action (opening a socket, adding an event listener, starting a timer) should have a symmetric teardown in the returned cleanup function.

- **Example:**

```js
function ChatRoom({ roomId }) {
  useEffect(() => {
    const conn = createConnection(roomId);
    conn.connect();
    return () => conn.disconnect(); // Runs before next `roomId` connects & on unmount
  }, [roomId]);

  return <h1>Room: {roomId}</h1>;
}
```

- **Important Distinction:** Frame Effects around **"start synchronizing / stop synchronizing,"** not "onMount / onUpdate / onUnmount."

---
