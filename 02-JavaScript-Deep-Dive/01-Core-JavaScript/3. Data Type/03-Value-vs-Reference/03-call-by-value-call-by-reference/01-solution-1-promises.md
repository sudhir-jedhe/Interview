# Solution 1: Promises

### **Solution 1: Promises**

```javascript
function getData() {
  return fetch("/api/users")
    .then(response => {
      if (!response.ok) {
        throw new Error("API request failed");
      }

      return response.json();
    });
}

getData()
  .then(data => {
    console.log(data);
  })
  .catch(error => {
    console.error(error);
  });
```

