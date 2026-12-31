# this Boxing in Non-Strict Function Calls (10.52.50 PM.png)

### 5. `this` Boxing in Non-Strict Function Calls (`10.52.50 PM.png`)

```javascript
function test() {
  console.log(typeof this);
}

test.call("");

```

* **Explanation:** In standard non-strict (sloppy) mode, passing a primitive string `""` to `.call()` or `.apply()` automatically **boxes** the primitive into its object wrapper (`new String("")`).
* Inside `test`, `this` is a `String` wrapper object.
* **Output:** `"object"` *(In strict mode `"use strict"`, it retains its primitive type and returns `"string"`)*.

---

