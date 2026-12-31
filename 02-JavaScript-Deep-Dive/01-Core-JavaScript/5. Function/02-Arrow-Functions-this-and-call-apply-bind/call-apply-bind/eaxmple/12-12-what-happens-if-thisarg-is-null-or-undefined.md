# 12. What happens if `thisArg` is `null` or `undefined`?

```javascript
function show() {
    console.log(this);
}

show.call(null);
```

- In **non-strict mode**, `this` becomes the global object (`window` in browsers).
- In **strict mode**, `this` remains `null`.

---

# 13. Can `apply()` accept multiple arguments?

No.

Incorrect:

```javascript
fn.apply(obj, 1, 2, 3);
```

Correct:

```javascript
fn.apply(obj, [1, 2, 3]);
```

---

