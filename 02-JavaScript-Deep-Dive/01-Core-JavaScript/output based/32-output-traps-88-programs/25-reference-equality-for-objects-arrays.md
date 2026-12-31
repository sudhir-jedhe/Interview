# Reference Equality for Objects & Arrays (4.12.44 AM.png)

### 6. Reference Equality for Objects & Arrays (`4.12.44 AM.png`)

```javascript
console.log([] === []);
console.log({} === {});
console.log([] == []);
console.log({} == {});

```

* **Explanation:** Arrays and objects are reference types in JavaScript. Every literal `[]` or `{}` creates a distinct object at a unique memory address. Both strict (`===`) and loose (`==`) equality compare reference pointers, never internal structure.
* **Output:**

```text
false
false
false
false

```

---

