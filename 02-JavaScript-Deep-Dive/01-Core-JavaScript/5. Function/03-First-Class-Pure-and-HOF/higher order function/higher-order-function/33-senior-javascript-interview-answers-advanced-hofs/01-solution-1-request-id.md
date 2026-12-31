# Solution 1: Request ID

### **Solution 1: Request ID**

```javascript
let latestRequestId = 0;

async function searchUsers(query) {
  const requestId = ++latestRequestId;

  try {
    const response = await fetch(
      `/api/users?q=${encodeURIComponent(query)}`
    );

    if (!response.ok) {
      throw new Error("Search failed");
    }

    const data = await response.json();

    // Ignore stale responses
    if (requestId !== latestRequestId) {
      return;
    }

    renderUsers(data);
  } catch (error) {
    if (requestId === latestRequestId) {
      console.error(error);
    }
  }
}
```

Each request gets a unique identifier. Only the latest request is allowed to update the UI.

