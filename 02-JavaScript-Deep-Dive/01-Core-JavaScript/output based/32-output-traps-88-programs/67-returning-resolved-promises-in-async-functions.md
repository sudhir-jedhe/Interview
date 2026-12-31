# Returning Resolved Promises in async Functions (4.20.42 AM.png)

### 8. Returning Resolved Promises in `async` Functions (`4.20.42 AM.png`)

```javascript
async function getData() {
  return await Promise.resolve('👨‍💻');
}

const data = getData();
console.log(data);

```

* **Explanation:** Invoking an `async` function synchronously always returns a **Promise**.
* **Output:** `Promise {<fulfilled>: "👨‍💻"}` (or `Promise {<pending>}`)

---

