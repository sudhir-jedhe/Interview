# Approach 1: try/catch

### **Approach 1: try/catch**

This is the most common approach.

```javascript
async function getUsers() {
  try {
    const response = await fetch("/api/users");

    if (!response.ok) {
      throw new Error(`HTTP error: ${response.status}`);
    }

    const data = await response.json();

    return data;

  } catch (error) {
    console.error("API failed:", error.message);
    throw error;
  }
}
```

**Important:** `fetch()` does not automatically throw an error for HTTP 400 or 500 responses. You must check `response.ok`.

