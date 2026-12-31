# Automatic Semicolon Insertion (ASI) on return (4.20.17 AM.png)

### 2. Automatic Semicolon Insertion (ASI) on `return` (`4.20.17 AM.png`)

```javascript
function nums(a, b) {
  if (a > b) console.log('a is large');
  else console.log('b is large');
  return
  a + b;
}

console.log(nums(4, 2));
console.log(nums(1, 2));

```

* **The ASI Trap:** A newline immediately following `return` causes JavaScript to insert a semicolon: `return;`. The line `a + b;` becomes unreachable dead code, and the function returns `undefined`.
* **Output:**

```text
a is large
undefined
b is large
undefined

```

---

