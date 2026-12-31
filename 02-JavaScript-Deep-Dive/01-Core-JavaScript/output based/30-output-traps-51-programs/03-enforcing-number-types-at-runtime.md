# Enforcing Number Types at Runtime (10.52.27 PM.png)

### 3. Enforcing Number Types at Runtime (`10.52.27 PM.png`)

```javascript
function add(n1, n2) {
  if (typeof n1 !== 'number' || typeof n2 !== 'number' || Number.isNaN(n1) || Number.isNaN(n2)) {
    throw new TypeError('Only valid numbers are allowed');
  }
  return n1 + n2;
}

console.log(add(23, 23)); // 46
console.log(add("a", 23)); // Throws TypeError

```

---

