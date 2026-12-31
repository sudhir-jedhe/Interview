# +false and !'JS' Type Conversions (4.08.36 AM.png)

### 1. `+false` and `!'JS'` Type Conversions (`4.08.36 AM.png`)

```javascript
console.log(+false);
console.log(!'JS');

```

* **`+false`:** The unary plus converts boolean `false` to a number $\rightarrow$ `0`.
* **`!'JS'`:** A non-empty string is truthy; logical NOT inverts it $\rightarrow$ `false`.
* **Output:**

```text
0
false

```

---

