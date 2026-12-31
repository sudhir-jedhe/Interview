# Loose Equality with Empty Array (10.35.02 PM.png)

### 6. Loose Equality with Empty Array (`10.35.02 PM.png`)

```javascript
console.log([] == "");

```

* **Step-by-step breakdown:**

1. Loose equality compares an object/array with a string primitive.
2. `[]` is converted to primitive via `[].toString()`, which returns `""`.
3. `"" == ""` evaluates to `true`.

* **Output:** `true`
