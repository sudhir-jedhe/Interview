# Question 65: A click inside a modal portal triggers an onClick handler on a React ancestor

### Question 65: A click inside a modal portal triggers an `onClick` handler on a React ancestor outside the portal's DOM container. Why?

- **Category:** Scenario | **Level:** Intermediate
- **Direct Answer:** Because React propagates synthetic events along the **React component tree** rather than the physical DOM hierarchy—so events inside a portal bubble up to React ancestors even though the portal renders under `document.body`.
- **Detailed Explanation:**
- Allows parent components to catch or intercept events from portaled dialogs seamlessly, though you must call `e.stopPropagation()` on the modal container if you don't want clicks inside the modal to trigger a backdrop close handler on a React ancestor.

- **Example:**

```js
function App() {
  return (
    <div onClick={() => console.log("Bubbled to React ancestor!")}>
      <Modal>
        <button>Save</button>
      </Modal>
    </div>
  );
}
```

- **Debugging Approach:** Always distinguish between **DOM tree ancestry** (CSS/layout) and **React Fiber ancestry** (Context/events).

---
