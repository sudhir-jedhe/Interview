# Question 96: What does the  component introduced in React 19.2 solve?

### Question 96: What does the `<Activity>` component introduced in React 19.2 solve?

- **Category:** Concept | **Level:** Advanced
- **Direct Answer:** `<Activity "hidden" mode="visible" |>` lets React hide a UI subtree while **preserving its component state and DOM**, automatically cleaning up its Effects while hidden, and continuing to render updates inside it at low background priority.
- **Detailed Explanation:**
- Solves the classic trade-off between conditional rendering (`{isOpen && <Tab/>}` which destroys state) and CSS `display: none` (which keeps Effects/subscriptions active at full render priority).
- Also enables pre-rendering likely-next tabs or routes in the background before the user clicks them.

- **Example:**

```js
import { Activity } from "react";

function App({ tab }) {
  return (
    <>
      <Activity mode={tab === "home" ? "visible" : "hidden"}>
        <Home />
      </Activity>
      <Activity mode={tab === "posts" ? "visible" : "hidden"}>
        <Posts />
      </Activity>
    </>
  );
}
```

- **Why It Matters:** Provides native state-preserving tab switching and background pre-rendering without manual state lifting or hidden-Effect leaks.

---
