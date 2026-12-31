# Synchronous Promise Executor Execution (4.18.03 AM.png)

### 3. Synchronous Promise Executor Execution (`4.18.03 AM.png`)

```javascript
console.log(1);

new Promise(function(res) {
  console.log(2);
});

console.log(3);

```

* **Explanation:** The executor function passed to `new Promise(...)` runs **immediately and synchronously** upon instantiation.
* **Output:**

```text
1
2
3

```

---

