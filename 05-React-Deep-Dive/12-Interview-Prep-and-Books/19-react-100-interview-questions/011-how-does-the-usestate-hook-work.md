# Question 11: How does the useState Hook work?

### Question 11: How does the `useState` Hook work?

- **Category:** Concept | **Level:** Beginner
- **Direct Answer:** `useState(initialValue)` declares a state variable and returns a two-element tuple: `[currentState, setStateFunction]`, where calling the setter schedules a re-render with the new value.
- **Detailed Explanation:**
- `initialValue` is used only on the initial mount (and can be a lazy initializer function `() => expensiveInit()` to run once).
- Calling `setState` schedules a render—it does not immediately change the current render's `currentState` variable.

- **Example:**

```js
import { useState } from "react";

export default function Counter() {
  const [count, setCount] = useState(0);

  return <button onClick={() => setCount(count + 1)}>Count: {count}</button>;
}
```

- **Interview Tip:** Clarify that the setter requests a future render with a new snapshot; it does not mutate the local variable in place.

---
