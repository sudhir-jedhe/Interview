# Question 31: What are Context and useContext in React?

### Question 31: What are Context and `useContext` in React?

- **Category:** Concept | **Level:** Beginner
- **Direct Answer:** `createContext` creates a Context channel allowing an ancestor provider to broadcast data to any deeply nested descendant without prop drilling, and `useContext` reads and subscribes to the nearest provider above it.
- **Detailed Explanation:**
- Ideal for ambient, cross-cutting concerns such as UI theme, current authenticated user, locale/i18n, or routing state.
- When the provider's `value` changes, every descendant calling `useContext` for that Context automatically re-renders.

- **Example:**

```js
import { createContext, useContext } from "react";

const ThemeContext = createContext("light");

function Toolbar() {
  const theme = useContext(ThemeContext);
  return <button className={`btn-${theme}`}>Save</button>;
}
```

- **Do Not Use Context for Everything:** Context is a dependency-injection mechanism, not a high-frequency state manager—prefer props or component composition for local data flow.

---
