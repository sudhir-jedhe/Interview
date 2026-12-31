# try...finally Return Precedence (10.53.55 PM.png)

### 10. `try...finally` Return Precedence (`10.53.55 PM.png`)

```javascript
function test() {
  try {
    return 1;
  } finally {
    return 2;
  }
}

const result = test();
console.log(result);

```

* **Concept:** A `return` statement inside a `finally` block **always overrides and discards** any pending `return` or thrown error in the preceding `try` or `catch` blocks.
* **Output:** `2`

Here are the explanations and answers for this set of questions:

---

