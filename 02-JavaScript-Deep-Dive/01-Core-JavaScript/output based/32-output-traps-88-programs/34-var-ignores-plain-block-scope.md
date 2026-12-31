# var Ignores Plain Block Scope {} (4.11.32 AM.png)

### 5. `var` Ignores Plain Block Scope `{}` (`4.11.32 AM.png`)

```javascript
function show() {
  {
    var x = 9;
    var y = 10;
  }
  console.log(x, y);
}

show();

```

* **Concept:** `var` is **function-scoped**, not block-scoped. The bare `{}` block does not constrain `var`. Both variables hoist to the top of `show()`.
* **Output:** `9 10`

---

