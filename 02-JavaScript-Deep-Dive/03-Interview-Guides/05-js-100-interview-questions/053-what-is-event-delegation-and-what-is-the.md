# Question 53: What is event delegation, and what is the difference between event.target and

### Question 53: What is event delegation, and what is the difference between `event.target` and `event.currentTarget`?

- **Category:** Practical | **Level:** Intermediate
- **Direct Answer:** Event delegation attaches a single listener to a parent container to handle bubbled events from descendants; `event.target` is the deepest element that originated the event, while `event.currentTarget` is the element whose listener is currently executing.
- **Detailed Explanation:**
- Reduces memory overhead on large lists and automatically handles dynamically added child elements without re-binding listeners.
- Clicking an `<svg>` or `<span>` inside a `<button>` sets `event.target` to that inner tag, so use `event.target.closest('button')` to find the actionable element reliably.

- **Example:**

```javascript
list.addEventListener("click", (event) => {
  const deleteBtn = event.target.closest("[data-delete]");
  if (!deleteBtn || !event.currentTarget.contains(deleteBtn)) return;

  console.log("Originated at:", event.target);
  console.log("Listener attached to:", event.currentTarget); // `list`
});
```

- **Common Bug:** Checking `event.target.tagName === "BUTTON"` fails whenever a user clicks nested child markup inside the button.

---

