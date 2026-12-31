# Function Hoisting vs. var Function Expression Hoisting (4.14.21 AM.png)

### 6. Function Hoisting vs. `var` Function Expression Hoisting (`4.14.21 AM.png`)

```javascript
againTest();
test();

var test = function () {
  console.log('inside test');
};

function againTest() {
  console.log('againTest test');
}

```

* **`againTest()`:** Function declaration is fully hoisted with its definition $\rightarrow$ executes successfully and logs `'againTest test'`.
* **`test()`:** `var test` is hoisted initialized to `undefined`. Invoking `undefined()` throws a runtime exception before execution continues.
* **Output:**

```text
againTest test
TypeError: test is not a function

```

---

