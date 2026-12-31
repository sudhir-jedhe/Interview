# Using localStorage and sessionStorage

### 16. **Using `localStorage` and `sessionStorage`**

Both `localStorage` and `sessionStorage` allow you to store data in the browser. The difference is that `localStorage` persists until explicitly deleted, while `sessionStorage` only lasts until the session ends.

#### Example

```javascript
// Store data
localStorage.setItem('user', JSON.stringify({ name: 'Alice' }));

// Retrieve data
const user = JSON.parse(localStorage.getItem('user'));
console.log(user.name); // Alice
```

---

