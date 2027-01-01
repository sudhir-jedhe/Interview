# Question 15: How do you handle events in React?

### Question 15: How do you handle events in React?

- **Category:** Practical | **Level:** Beginner
- **Direct Answer:** Pass a function reference (or inline arrow function) to a camelCased JSX event prop such as `onClick` or `onChange`—never invoke the handler directly during render.
- **Detailed Explanation:**
- React wraps native browser events in cross-browser `SyntheticEvent` objects and delegates listeners efficiently at the root container.
- Event handlers are the primary place for user-triggered side effects (API calls, navigation, state updates).

- **Example:**

```js
export default function SaveButton() {
  function handleClick() {
    console.log("Saved!");
  }

  // Correct: passes function reference
  return <button onClick={handleClick}>Save</button>;
  // Wrong: onClick={handleClick()} executes immediately on every render!
}
```

- **Common Mistake:** Writing `onClick={handleClick()}` calls the function during render and passes `undefined` (its return value) to `onClick`.

---
