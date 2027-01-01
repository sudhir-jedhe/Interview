# Question 62: How did ref handling for function components change in React 19 compared with

### Question 62: How did `ref` handling for function components change in React 19 compared with older React versions?

- **Category:** Comparison | **Level:** Intermediate
- **Direct Answer:** Starting in **React 19**, function components accept `ref` directly as a standard prop without needing `React.forwardRef`, which is now deprecated for new code.
- **Detailed Comparison:**

| React Version            | Function Component Ref Pattern                                        |
| ------------------------ | --------------------------------------------------------------------- |
| **React 19+**            | Accept `ref` directly in props: `function MyInput({ ref, ...props })` |
| **React 18 and earlier** | Must wrap component in `forwardRef((props, ref) => ...)`              |

- **Example:**

```js
// React 19+ clean syntax (no forwardRef wrapper required)
function MyInput({ ref, ...props }) {
  return <input {...props} ref={ref} />;
}
```

- **Current React Nuance:** Know `forwardRef` for maintaining React 18 libraries and apps, while using direct `ref` props in React 19+.

---
