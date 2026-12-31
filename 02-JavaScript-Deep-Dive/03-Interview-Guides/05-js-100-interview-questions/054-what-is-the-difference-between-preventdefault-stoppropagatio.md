# Question 54: What is the difference between preventDefault(), stopPropagation(), and stopI

### Question 54: What is the difference between `preventDefault()`, `stopPropagation()`, and `stopImmediatePropagation()`?

- **Category:** Comparison | **Level:** Intermediate
- **Direct Answer:** `preventDefault()` cancels the browser's default action, `stopPropagation()` stops the event from bubbling/capturing to other elements, and `stopImmediatePropagation()` also blocks any remaining listeners on the **same** element from running.
- **Detailed Explanation:**
- **`preventDefault()`:** Stops form submission, link navigation, or checkbox toggling (if `event.cancelable` is `true`), while allowing the event to keep bubbling.
- **`stopPropagation()`:** Halts traversal up/down the DOM tree, though other listeners registered on `currentTarget` still execute.
- **`stopImmediatePropagation()`:** Halts tree traversal _and_ skips subsequent handlers attached to the current element.

- **Example:**

```javascript
link.addEventListener("click", (e) => {
  e.preventDefault(); // Prevents navigation, still bubbles to analytics
});
```

- **Interview Rule:** Default action and DOM propagation are orthogonal—never call `stopPropagation()` blindly, as it can break global click-outside handlers or analytics.

---

