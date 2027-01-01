# Question 19: When is using an array index as a React key a problem?

### Question 19: When is using an array index as a React key a problem?

- **Category:** Scenario | **Level:** Beginner
- **Direct Answer:** Using an array index as a `key` causes bugs whenever list items can be **inserted, deleted, filtered, or reordered**, because the index tracks positional slot rather than data identity—causing component state and DOM inputs to attach to the wrong items.
- **Detailed Comparison:**

| List Behavior                            | Index Key Risk                                   |
| ---------------------------------------- | ------------------------------------------------ |
| **Static list (never reorders/mutates)** | Low risk                                         |
| **Insert or delete items**               | High — shifting indices mismatch component state |
| **Sort or reorder items**                | High — state stays pinned to index positions     |
| **Editable inputs inside rows**          | High — typed input text jumps to another item    |

- **Example:**

```js
// Dangerous when items can be deleted or sorted:
// items.map((item, index) => <EditableRow key={index} item={item} />)

// Safe: stable data ID
items.map((item) => <EditableRow key={item.id} item={item} />);
```

- **Common Trap:** Never generate keys dynamically during render (e.g., `key={Math.random()}`), which forces React to unmount and remount every item on every render.

---
