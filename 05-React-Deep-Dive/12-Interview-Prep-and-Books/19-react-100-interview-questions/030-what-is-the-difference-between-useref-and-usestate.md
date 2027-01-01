# Question 30: What is the difference between useRef and useState?

### Question 30: What is the difference between `useRef` and `useState`?

- **Category:** Comparison | **Level:** Beginner
- **Direct Answer:** `useState` stores immutable render-driving snapshots that trigger re-renders when updated, whereas `useRef` stores mutable persistent data whose updates do not schedule a render.
- **Detailed Comparison:**

| Feature                          | `useState`       | `useRef`                                 |
| -------------------------------- | ---------------- | ---------------------------------------- |
| **Persists Across Renders?**     | Yes              | Yes                                      |
| **Mutation Triggers Re-Render?** | Yes (via setter) | No (`ref.current = x` is silent)         |
| **Safe to Read in Render?**      | Yes              | Avoid for render-driving output          |
| **Primary Use Case**             | Visible UI state | DOM nodes, timer IDs, imperative handles |

- **Example:**

```js
const timerIdRef = useRef(null); // Changing ID doesn't change UI
const [seconds, setSeconds] = useState(0); // Changing seconds updates UI
```

- **Decision Rule:** If changing the value should visually update the UI, use `useState`; if it must persist silently behind the scenes, use `useRef`.

---
