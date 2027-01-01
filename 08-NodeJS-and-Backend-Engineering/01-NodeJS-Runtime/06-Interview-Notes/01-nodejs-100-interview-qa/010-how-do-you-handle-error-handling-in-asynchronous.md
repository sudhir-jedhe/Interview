# How do you handle error handling in asynchronous code with a callback function?

### 10. How do you handle error handling in asynchronous code with a callback function?

Node.js standardizes on the **error-first callback** pattern: the first parameter is reserved for an error object (or `null`/`undefined` on success), followed by result data.

```javascript
function parseUserData(jsonString, callback) {
  setTimeout(() => {
    try {
      const data = JSON.parse(jsonString);
      callback(null, data); // Error is null
    } catch (err) {
      callback(err, null); // Error provided
    }
  }, 100);
}

parseUserData('{"name": "Alice"}', (err, data) => {
  if (err) {
    console.error('Failed to parse:', err.message);
    return;
  }
  console.log('User parsed successfully:', data.name);
});

```

---

