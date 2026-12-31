# Number("") vs. parseInt("") (9.20.31 PM.png)

### 1. `Number("")` vs. `parseInt("")` (`9.20.31 PM.png`)

```javascript
console.log(Number(""));
console.log(parseInt(""));

```

* **`Number("")`:** Strict conversion algorithm treats an empty or whitespace string as `0`.
* **`parseInt("")`:** Parsing algorithm looks for valid numeric characters; finding none in an empty string, it returns `NaN`.
* **Output:**

```text
0
NaN

```

---

