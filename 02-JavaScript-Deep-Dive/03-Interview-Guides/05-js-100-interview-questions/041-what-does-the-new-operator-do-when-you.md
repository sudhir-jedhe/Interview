# Question 41: What does the new operator do when you call a constructor in JavaScript?

### Question 41: What does the `new` operator do when you call a constructor in JavaScript?

- **Category:** Concept | **Level:** Intermediate
- **Direct Answer:** `new` creates a fresh empty object, links its internal `[[Prototype]]` to `Constructor.prototype`, invokes the constructor with `this` bound to that object, and returns the new object unless the constructor explicitly returns another non-primitive object.
- **Detailed Explanation:**
- **4 Steps of `new Fn(...args)`:**

1. Creates a new plain object `{}`.
2. Sets its `[[Prototype]]` to `Fn.prototype`.
3. Executes `Fn.apply(newObj, args)`.
4. Returns the constructor's return value if it is an object/function; otherwise returns `newObj` (ignoring primitive returns).

- **Example:**

```javascript
function Person(name) {
  this.name = name;
  return 42; // Primitive return is ignored by `new`
}
Person.prototype.say = function () {
  return this.name;
};

const p = new Person("Ada");
console.log(p.say()); // "Ada"
```

- **Interview Value:** Mastering `new` ties together `this` binding, prototype delegation, and constructor return semantics.

---

