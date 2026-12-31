# Differentiate between a variable that is null, undefined, or undeclared.

### 5. **Differentiate between a variable that is `null`, `undefined`, or undeclared.**

- **`null`**: A special value representing the intentional absence of any object value. It’s a primitive type.

  ```javascript
  let x = null; // x is explicitly set to "no value"
  ```

- **`undefined`**: A variable that has been declared but not assigned a value will have this value by default.

  ```javascript
  let x; // x is undefined
  ```

- **Undeclared**: A variable that has not been declared at all.

  ```javascript
  console.log(x); // ReferenceError: x is not defined
  ```

---

