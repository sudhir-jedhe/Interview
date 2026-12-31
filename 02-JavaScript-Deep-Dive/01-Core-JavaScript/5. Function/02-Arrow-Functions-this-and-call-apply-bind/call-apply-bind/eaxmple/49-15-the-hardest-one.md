# 15. The Hardest One

```javascript
const obj = {
  name: "John",

  show() {
    console.log(this.name);

    return function () {
      console.log(this.name);

      return () => {
        console.log(this.name);
      };
    };
  }
};

obj.show()()();
```

<details><summary>Show Output</summary>


```text
John
undefined
undefined
```


</details>

### Explanation

1. `obj.show()` → `this` is `obj` → `"John"`.
2. Returned regular function is called as `()`, so `this` is `undefined` (or the global object in non-strict mode).
3. The returned arrow function captures the `this` of the regular function, so it also logs `undefined`.

---

## Golden Rules for `this`

Remember these five rules in order of precedence:

1. **`new` binding** → `this` is the newly created object.
2. **Explicit binding** → `call()`, `apply()`, `bind()`.
3. **Implicit binding** → `obj.method()`.
4. **Default binding** → regular function call (`fn()`).
5. **Arrow functions** → no own `this`; they inherit it lexically from the surrounding scope.

These patterns cover the majority of advanced `this` questions asked in JavaScript interviews.
Here are **advanced and tricky interview questions** on `let`, `var`, and `const` that are commonly asked in JavaScript interviews.

---

