# Solution 2: Request ID

### **Solution 2: Request ID**

Useful when cancellation is unavailable or when operations cannot be cancelled.

```javascript
const latestRequest = useRef(0);

async function loadUsers(search) {
  const requestId = ++latestRequest.current;

  const result = await fetchUsers(search);

  if (requestId !== latestRequest.current) {
    return;
  }

  setUsers(result);
}
```

Only the latest request is allowed to update the UI.

