# Solution 2: Parallel execution using Promise.all()

### **Solution 2: Parallel execution using **`Promise.all()`

```javascript
async function processUsers() {
  await Promise.all(
    users.map(id => fetchUser(id))
  );

  console.log("Completed");
}

processUsers();
```

All operations start without waiting for previous ones.

