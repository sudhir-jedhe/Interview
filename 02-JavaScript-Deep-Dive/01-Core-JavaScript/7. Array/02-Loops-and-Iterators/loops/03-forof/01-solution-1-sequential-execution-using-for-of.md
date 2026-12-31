# Solution 1: Sequential execution using for...of

### **Solution 1: Sequential execution using **`for...of`

```javascript
async function processUsers() {
  for (const id of users) {
    await fetchUser(id);
  }

  console.log("Completed");
}

processUsers();
```

Output:

```plaintext
User: 1
User: 2
User: 3
Completed
```

Each operation completes before the next one starts.

