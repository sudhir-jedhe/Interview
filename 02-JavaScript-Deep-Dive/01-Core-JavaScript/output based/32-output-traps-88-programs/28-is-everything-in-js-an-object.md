# "Is Everything in JS an Object?" (4.10.38 AM.png)

### 9. "Is Everything in JS an Object?" (`4.10.38 AM.png`)

* **Answer:** **No.** Primitive types (`number`, `string`, `boolean`, `symbol`, `bigint`, `null`, `undefined`) are not objects.
* **Why methods work (`.toString()`, `.toLowerCase()`):** JavaScript uses **Auto-boxing** (wrapping). When a method is called on a primitive, JavaScript temporarily wraps it in its corresponding object wrapper (`Number`, `String`, `Boolean`), executes the method, and immediately discards the temporary wrapper object.

---

