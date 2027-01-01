# Question 63: When would you use useImperativeHandle in React?

### Question 63: When would you use `useImperativeHandle` in React?

- **Category:** Practical | **Level:** Intermediate
- **Direct Answer:** `useImperativeHandle(ref, createHandle, [deps])` customizes the instance value exposed to a parent's `ref`, allowing a child component to expose a narrow, controlled imperative API (like `.focus()` or `.scrollToBottom()`) instead of leaking its raw DOM node.
- **Detailed Explanation:**
- Protects encapsulation so parents cannot arbitrarily mutate styles or inner DOM nodes.

- **Example:**

```js
function SearchInput({ ref }) {
  const innerRef = useRef(null);

  useImperativeHandle(
    ref,
    () => ({
      focus: () => innerRef.current?.focus(),
      clear: () => {
        if (innerRef.current) innerRef.current.value = "";
      },
    }),
    [],
  );

  return <input ref={innerRef} />;
}
```

- **Do Not Overuse Refs:** Prefer declarative props (`isOpen`, `activeIndex`) whenever possible; reserve imperative handles for actions that cannot be expressed declaratively.

---
