# Question 2: Is React a library or a framework?

### Question 2: Is React a library or a framework?

- **Category:** Comparison | **Level:** Beginner
- **Direct Answer:** React is a **library** focused strictly on UI components and rendering, whereas a **framework** provides an opinionated architecture and built-in solutions across routing, data fetching, and bundling.
- **Detailed Comparison:**

| Area                           | React (Library)                        | Typical Full-Stack Framework                       |
| ------------------------------ | -------------------------------------- | -------------------------------------------------- |
| **Primary Scope**              | UI components and rendering            | Application structure across multiple concerns     |
| **Routing**                    | Not built into core React              | Usually integrated or file-system prescribed       |
| **Data / Loading Conventions** | Flexible; added via libraries or hooks | Often provides built-in loaders/server conventions |
| **Project Structure**          | Unopinionated and flexible             | More opinionated conventions                       |

- **Example:**

```js
// Core React handles rendering a component tree into a root container
import { createRoot } from "react-dom/client";
createRoot(document.getElementById("root")).render(<App />);
```

- **Important Distinction:** Calling React a library does not imply it is limited—it means its core responsibility is intentionally focused on UI rendering.

---
