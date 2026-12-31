# Clarify the distinctions among function User(){}, var user = User(), and var user = new Us

### 10. **Clarify the distinctions among `function User(){}`, `var user = User()`, and `var user = new User()`.**

- **`function User() {}`**: Defines a constructor function that can be used to create objects.
- **`var user = User()`**: Calls `User` as a regular function. If `User` is intended to be a constructor, `this` will not be properly bound, and the result is `undefined` (if no return value).
- **`var user = new User()`**: Calls the `User` function as a constructor, creates a new object, and binds `this` to it.

---

