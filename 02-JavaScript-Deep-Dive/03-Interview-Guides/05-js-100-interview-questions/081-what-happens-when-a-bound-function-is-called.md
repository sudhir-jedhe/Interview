# Question 81: What happens when a bound function is called with new, and how does new.targe

### Question 81: What happens when a bound function is called with `new`, and how does `new.target` help distinguish constructor calls?

- **Category:** Code Output | **Level:** Advanced
- **Direct Answer:** When a bound function is invoked with `new`, the bound `thisArg` is ignored so a fresh instance can be constructed, while any pre-bound leading arguments are still passed; `new.target` inside the constructor points to the constructor originally invoked with `new`.
- **Detailed Explanation:**
- Construction semantics take precedence over `bind`'s `this` override, ensuring `new Bound()` properly initializes and returns a new object linked to `User.prototype`.
- `new.target` is `undefined` during normal function calls and references the invoked constructor during `new` calls (useful for enforcing `new` or building abstract base classes).

- **Example:**

```javascript
function User(name) {
  console.log("Constructed via new?", Boolean(new.target));
  this.name = name;
}

const BoundUser = User.bind({ name: "ignored" }, "Ada");
const u = new BoundUser(); // Logs: Constructed via new? true
console.log(u.name); // "Ada"
```

- **Interview Trap:** Saying _"bind() permanently locks `this` in every situation"_ is incorrect—invoking a bound constructor with `new` overrides `this` with the newly created instance.

---

