# Separate Closure Scopes (4.33.39 AM.png)

### 8. Separate Closure Scopes (`4.33.39 AM.png`)

```javascript
function outer() {
  let count = 0;
  return function inner() {
    count++;
    console.log(count);
  };
}

const fn1 = outer();
fn1();
fn1();
const fn2 = outer();
fn2();

```

* **Step-by-step:**
* `fn1()` increments `outer`'s instance of `count` from 0 to 1 $\rightarrow$ logs `1`.
* `fn1()` increments again $\rightarrow$ logs `2`.
* `fn2 = outer()` creates a **new, independent closure** with its own `count = 0`. Calling `fn2()` increments its `count` to 1 $\rightarrow$ logs `1`.

* **Output:**

```text
1
2
1

```

---

