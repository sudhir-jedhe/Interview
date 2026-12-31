# Object Reference Mutation (4.26.09 AM.png)

### 4. Object Reference Mutation (`4.26.09 AM.png`)

```javascript
let a = { greeting: "Hi" };
let z = a;

z.greeting = "Bye";

console.log(a.greeting);

```

* **Explanation:** `z` and `a` reference the exact same memory address. Mutating `z.greeting` directly mutates `a.greeting`.
* **Output:** `"Bye"`

---

