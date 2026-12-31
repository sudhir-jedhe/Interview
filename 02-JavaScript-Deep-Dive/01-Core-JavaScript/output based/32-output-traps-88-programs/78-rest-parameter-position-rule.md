# Rest Parameter Position Rule (4.20.12 AM.png)

### 9. Rest Parameter Position Rule (`4.20.12 AM.png`)

```javascript
function getItems(list, ...args, moreItem) {
  return [...list, ...args, moreItem];
}

getItems(["berry", "apple"], "pear", "kiwi");

```

* **Explanation:** A rest parameter (`...args`) must always be the **last parameter** in a function parameter list. Having any parameter after `...args` is invalid syntax.
* **Output:** `SyntaxError: Rest parameter must be last formal parameter`

Here are the explanations and outputs for this set of questions:

---

