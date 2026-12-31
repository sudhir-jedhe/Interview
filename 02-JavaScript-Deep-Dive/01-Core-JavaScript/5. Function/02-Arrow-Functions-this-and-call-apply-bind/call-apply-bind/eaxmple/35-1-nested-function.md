# 1. Nested Function

```javascript
const obj = {
  name: "John",

  show() {
    console.log(this.name);

    function inner() {
      console.log(this.name);
    }

    inner();
  }
};

obj.show();
```

<details><summary>Show Output</summary>


```text
John
undefined
```

**Why?**

- `show()` is called as `obj.show()`, so `this === obj`.
- `inner()` is a regular function, so `this` is the global object (or `undefined` in strict mode).

**Fix**

```javascript
const obj = {
  name: "John",

  show() {
    const inner = () => {
      console.log(this.name);
    };

    inner();
  }
};

obj.show();
```

Output:

```text
John
```

---


</details>

