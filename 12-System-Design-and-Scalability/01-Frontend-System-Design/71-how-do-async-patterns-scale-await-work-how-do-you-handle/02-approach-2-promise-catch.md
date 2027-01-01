# Approach 2: Promise.catch()

### **Approach 2: Promise.catch()**

You can also handle errors using `.catch()`.

```javascript
async function getUsers() {
  const response = await fetch("/api/users");

  if (!response.ok) {
    throw new Error("Failed to fetch users");
  }

  return response.json();
}

getUsers()
  .then(data => console.log(data))
  .catch(error => console.error(error));
```

