# Question 22: How do you create a controlled input in React?

### Question 22: How do you create a controlled input in React?

- **Category:** Practical | **Level:** Beginner
- **Direct Answer:** Bind the input's `value` (or `checked` for checkboxes/radios) to a `useState` variable and update that state synchronously inside the input's `onChange` handler.
- **Detailed Explanation:**
- On every keystroke, `onChange` updates React state, triggering a re-render that passes the updated `value` back into the `<input>`.

- **Example:**

```js
import { useState } from "react";

export default function SearchBox() {
  const [query, setQuery] = useState("");

  return (
    <input
      value={query}
      onChange={(event) => setQuery(event.target.value)}
      placeholder="Search..."
    />
  );
}
```

- **Common Mistake:** Providing a `value` prop without an `onChange` handler locks the input into a read-only state in React.

---
