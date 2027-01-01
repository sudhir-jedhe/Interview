# Question 27: What is useEffect in React?

### Question 27: What is `useEffect` in React?

- **Category:** Concept | **Level:** Beginner
- **Direct Answer:** `useEffect` is a Hook that synchronizes a component with an **external system** (network APIs, WebSockets, DOM subscriptions, timers, third-party widgets) after React commits updates to the DOM.
- **Detailed Explanation:**
- Effects run asynchronously after browser paint so they don't block visual updates.
- Never use `useEffect` to transform data for rendering or handle user button clicks—compute derived values during render and handle user actions in event handlers.

- **Example:**

```js
useEffect(() => {
  const connection = createConnection(roomId);
  connection.connect();
  return () => connection.disconnect();
}, [roomId]);
```

- **Common Mistake:** Using `useEffect` to synchronize one React state variable with another React prop/state causes unnecessary extra render passes and bugs.

---
