# Does JavaScript pass parameters by value or by reference?

### 16. Does JavaScript pass parameters by value or by reference?

JavaScript is strictly **Call by Value** (more accurately called **Call by Sharing** for objects):

1. **Primitives**: Passed by pure value. The function receives a copy of the primitive value. Changes to the parameter inside the function do not affect the outer variable.
2. **Objects**: The value passed is a **copy of the memory reference/pointer** to the object.

* Modifying a property (`obj.x = 10`) mutates the underlying object in memory, visible to the outer reference.
* **Reassigning** the parameter (`obj = { y: 20 }`) merely points the local pointer to a new address; it does not change the caller's original object reference.

---

