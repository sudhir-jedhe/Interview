# String Indexing on Coerced Boolean (10.32.50 PM.png)

### 7. String Indexing on Coerced Boolean (`10.32.50 PM.png`)

```javascript
(true + "")[3];

```

* **Step-by-step breakdown:**

1. `true + ""` coerces the boolean to string $\rightarrow$ `"true"`.
2. Index access `[3]` retrieves character at index 3 (`"t"`, `"r"`, `"u"`, **`"e"`**).

* **Output:** `"e"`

---

