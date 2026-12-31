# Multiple Function Declarations with the Same Name (10.52.09 PM.png)

### 8. Multiple Function Declarations with the Same Name (`10.52.09 PM.png`)

```javascript
function x() {
  a();
  function a() {
    console.log('a');
  }

  a();
  function a() {
    console.log("b");
  }

  a();
}

x();

```

* **Explanation:** During the hoisting phase, the second `function a() { console.log("b"); }` declaration completely overrides the first declaration before any code runs.
* Every call to `a()` executes the second version.
* **Output:**

```text
b
b
b

```

---

