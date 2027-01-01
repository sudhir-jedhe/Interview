# Question 47: What is the difference between putting logic in an event handler and putting 

### Question 47: What is the difference between putting logic in an event handler and putting it in an Effect?

- **Category:** Comparison | **Level:** Intermediate
- **Direct Answer:** Event handlers execute because a **specific user interaction** occurred (e.g., clicking Submit), whereas Effects execute because **rendered UI state** must stay synchronized with an external system (e.g., maintaining a room connection while visible).
- **Detailed Comparison:**

| Dimension            | Event Handler                                | `useEffect`                                         |
| -------------------- | -------------------------------------------- | --------------------------------------------------- |
| **Trigger Cause**    | Specific user action (`onClick`, `onSubmit`) | Component render committed with changed state/props |
| **Reactive?**        | No — runs once per interaction               | Yes — re-synchronizes whenever dependencies change  |
| **Typical Use Case** | `POST /api/orders`, analytics click event    | WebSocket subscription, `document.title` sync       |

- **Example:**

```js
// Event handler: triggered by user click, NOT by rendering
function handlePurchase() {
  postOrder(cartId);
}
```

- **Interview Heuristic:** Ask _"Why does this code run?"_ If the answer is _"Because the user clicked/typed something,"_ use an event handler; if _"Because this component is currently displayed on screen,"_ use an Effect.

---
