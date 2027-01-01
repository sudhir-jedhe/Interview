# Question 24: What does one-way data flow mean in React?

### Question 24: What does one-way data flow mean in React?

- **Category:** Concept | **Level:** Beginner
- **Direct Answer:** One-way (unidirectional) data flow means data flows strictly downward from parent to child via props, while child components notify parents of user intent by invoking callback props.
- **Detailed Explanation:**
- Makes debugging predictable: because children cannot directly mutate parent variables, any state change traces back to the specific component that owns that state.

- **Example:**

```js
function Parent() {
  const [text, setText] = useState("");
  // Data flows down (`value`), events flow up (`onChange`)
  return <ChildInput value={text} onChange={setText} />;
}
```

- **Common Mistake:** One-way data flow does not mean children cannot trigger state changes—they request changes cleanly through explicit callbacks rather than two-way property mutation.

---
