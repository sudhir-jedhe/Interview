### Question 70: A component fetches data when an ID changes, but a slower old request sometimes overwrites the result of a newer request. How would you fix it?

- **Category:** Scenario | **Level:** Intermediate
- **Direct Answer:** Use the `useEffect` cleanup function to abort the previous request via `AbortController` (or set a boolean `ignore = true` flag) whenever `userId` changes so stale responses cannot call `setUser`.
- **Detailed Explanation:**
- Prevents race conditions where Request A (`userId=1`, 800 ms) resolves after Request B (`userId=2`, 150 ms) and overwrites the screen with User 1's data.

- **Example:**

```js
function UserProfile({ userId }) {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    fetch(`/api/users/${userId}`, { signal: controller.signal })
      .then((res) => res.json())
      .then((data) => setUser(data))
      .catch((err) => {
        if (err.name !== "AbortError") throw err;
      });

    return () => controller.abort(); // Cancels stale request on ID change/unmount
  }, [userId]);

  return <Profile user={user} />;
}
```

- **Race-Condition Trap:** Always guard against out-of-order completion—not just initiation order.

---

# 3. Advanced React Interview Questions
