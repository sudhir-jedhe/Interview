# Question 80: How do JavaScript private class fields differ from underscore conventions and

### Question 80: How do JavaScript private class fields differ from underscore conventions and `WeakMap`-based privacy?

- **Category:** Comparison | **Level:** Advanced
- **Direct Answer:** `#private` fields are hard, engine-enforced lexical private names with brand checking; `_underscore` properties are mere naming conventions still publicly accessible; `WeakMap` privacy stores state externally without adding properties to the instance.
- **Detailed Explanation:**
- **`#field`:** Accessible only inside the declaring class body; invisible to `Object.keys()`, `Reflect.ownKeys()`, and `Proxy` property traps. Accessing `#field` on an object lacking that class's private brand throws a `TypeError` (making `#field in obj` a reliable brand check).
- **`WeakMap`:** Keeps state outside the object graph and supports attaching private metadata to arbitrary external objects without modifying class definitions.

- **Example:**

```javascript
class Account {
  #balance = 0;
  deposit(amt) {
    this.#balance += amt;
  }
  static isAccount(obj) {
    return #balance in obj;
  } // Brand check
}

const acc = new Account();
console.log(Reflect.ownKeys(acc)); // []
console.log(Account.isAccount(acc)); // true
```

- **Design Point:** Private fields provide encapsulation and brand safety, not cryptographic secrecy against memory inspection.

---

