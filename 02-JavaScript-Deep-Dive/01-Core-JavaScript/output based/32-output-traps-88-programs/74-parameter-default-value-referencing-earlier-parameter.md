# Parameter Default Value Referencing Earlier Parameter (4.20.29 AM.png)

### 5. Parameter Default Value Referencing Earlier Parameter (`4.20.29 AM.png`)

```javascript
function sum(n1, n2 = n1) {
  console.log(n1 + n2);
}

sum(10);

```

* **Step-by-step:**

1. `n1` receives `10`.
2. `n2` is omitted (`undefined`), so its default parameter `n2 = n1` runs, copying `n1`'s value (`10`).
3. `10 + 10 = 20`.

* **Output:** `20`

---

