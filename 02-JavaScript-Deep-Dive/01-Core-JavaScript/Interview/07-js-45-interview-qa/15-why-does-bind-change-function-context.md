# Why does bind change function context?

#### 15. Why does `bind` change function context?

The `bind()` method creates a **new bound function wrapper** that explicitly fixes its internal `[[BoundThis]]` slot to the provided object argument, permanently overriding dynamic runtime `this` invocation rules.

```javascript
const user1 = { name: 'Alice' };
const user2 = { name: 'Bob' };

function showName() {
  console.log(this.name);
}

const boundToUser1 = showName.bind(user1);
boundToUser1(); // Output: Alice

// Attempting to re-bind or call with user2 will still use user1!
boundToUser1.call(user2); // Output: Alice

```

---

