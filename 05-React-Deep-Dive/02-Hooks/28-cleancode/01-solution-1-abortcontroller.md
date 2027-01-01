# Solution 1: AbortController

### **Solution 1: AbortController**

```javascript
useEffect(() => {
  const controller = new AbortController();

  async function searchUsers() {
    try {
      const response = await fetch(
        `/api/users?search=${encodeURIComponent(search)}`,
        { signal: controller.signal },
      );

      if (!response.ok) {
        throw new Error("Search failed");
      }

      const data = await response.json();
      setUsers(data);
    } catch (error) {
      if (error.name !== "AbortError") {
        setError(error.message);
      }
    }
  }

  searchUsers();

  return () => controller.abort();
}, [search]);
```

When `search` changes, React runs the previous effect's cleanup before setting up the new effect. The previous request is aborted.

