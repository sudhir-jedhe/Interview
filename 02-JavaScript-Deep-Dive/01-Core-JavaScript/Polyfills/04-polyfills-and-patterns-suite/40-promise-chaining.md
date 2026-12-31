# Promise Chaining

### 7. **Promise Chaining**

Promise chaining allows you to handle multiple asynchronous operations in sequence by linking `then()` calls.

#### Example

```javascript
fetch("https://api.example.com/data")
  .then(response => response.json())
  .then(data => {
    console.log(data);
    return fetch("https://api.example.com/next");
  })
  .then(response => response.json())
  .then(data => console.log(data))
  .catch(error => console.error(error));
```

---

