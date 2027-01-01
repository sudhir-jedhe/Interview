# Approach 2: Debouncing + AbortController

### **Approach 2: Debouncing + AbortController**

In production, I would also cancel an in-flight request when the search term changes.

```javascript
useEffect(() => {
  if (!search.trim()) {
    setResults([]);
    return;
  }

  const controller = new AbortController();

  const timer = setTimeout(async () => {
    try {
      const response = await fetch(
        `/api/users?search=${encodeURIComponent(search)}`,
        { signal: controller.signal }
      );

      if (!response.ok) {
        throw new Error("Search request failed");
      }

      const data = await response.json();
      setResults(data);

    } catch (error) {
      if (error.name !== "AbortError") {
        console.error(error);
      }
    }
  }, 500);

  return () => {
    clearTimeout(timer);
    controller.abort();
  };
}, [search]);
```

### **Debouncing vs throttling**

| Debouncing                                               | Throttling                                            |
| -------------------------------------------------------- | ----------------------------------------------------- |
| Executes after user stops triggering events for a period | Executes at most once per specified interval          |
| Useful for search inputs                                 | Useful for scroll and resize events                   |
| Reduces calls after rapid typing                         | Limits execution frequency during continuous activity |

### **Real-world banking scenario**

Suppose a banking application has an IFSC or beneficiary search feature.

Instead of calling the backend for every character:

- Wait 500 ms after typing.
- Cancel outdated requests.
- Cache previously searched results where appropriate.
- Display loading and error states.
- Ignore stale responses if cancellation is not supported.

**Senior interview answer:**

"I use debouncing to reduce API calls while users type. I typically wait around 300–500 milliseconds, cancel pending timers and outdated requests using AbortController, and use caching through TanStack Query where appropriate. This improves network efficiency and prevents stale search results."

## **Final senior React interview revision**

| Question                 | Key concept to remember                           |
| ------------------------ | ------------------------------------------------- |
| 1. Why re-renders?       | State update triggers re-render                   |
| 2. Optimize 100+ fields  | React Hook Form, component splitting              |
| 3. Dependent dropdowns   | Reset child, fetch options, cancel stale requests |
| 4. Dynamic fields        | Arrays, `useFieldArray`                           |
| 5. Form validation       | `register`, resolver, Zod/Yup                     |
| 6. value vs defaultValue | Controlled vs uncontrolled                        |
| 7. Avoid API calls       | Debouncing, AbortController, caching              |

**My recommendation for senior-level interviews:** Be especially prepared to explain React Hook Form, `useFieldArray`, dependent dropdowns, debouncing, and performance optimization with a real-world example. These topics demonstrate practical experience beyond basic form handling.
