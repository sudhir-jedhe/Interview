# Solution 1: AbortController

### **Solution 1: AbortController**

```js
let controller;

async function searchEmployees(query) {
  if (controller) {
    controller.abort();
  }

  controller = new AbortController();

  try {
    const response = await fetch(
      `/api/employees?search=${encodeURIComponent(query)}`,
      { signal: controller.signal }
    );

    if (!response.ok) {
      throw new Error("Failed to search employees");
    }

    return await response.json();
  } catch (error) {
    if (error.name !== "AbortError") {
      throw error;
    }
  }
}
```

The previous request is cancelled when a new search starts.

