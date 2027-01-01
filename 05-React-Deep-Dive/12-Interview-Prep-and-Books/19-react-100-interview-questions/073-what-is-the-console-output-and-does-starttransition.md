# Question 73: What is the console output, and does startTransition delay its callback?

### Question 73: What is the console output, and does `startTransition` delay its callback?

- **Category:** Code Output | **Level:** Advanced
- **Direct Answer:** It logs **`Before`, `Inside`, `After**` synchronously—`startTransition` invokes its callback immediately and only marks the **state updates** scheduled inside it with low Transition priority.
- **Detailed Explanation:**
- `startTransition` is not a timer or microtask queue; it sets an internal priority lane flag during the synchronous call of its callback.

- **Example:**

```js
console.log("Before");
startTransition(() => {
  console.log("Inside"); // Runs synchronously right away!
});
console.log("After");
// Output: Before -> Inside -> After
```

- **Common Trap:** Never compare `startTransition` to `setTimeout`—the callback executes synchronously, while the resulting _render_ is scheduled at Transition priority.

---
