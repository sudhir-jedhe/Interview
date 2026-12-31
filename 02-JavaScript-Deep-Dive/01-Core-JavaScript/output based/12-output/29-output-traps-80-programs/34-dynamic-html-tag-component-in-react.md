# Dynamic HTML Tag Component in React (9.12.40 PM.png)

### 5. Dynamic HTML Tag Component in React (`9.12.40 PM.png`)

```jsx
function Text(props) {
  const { type, text } = props;
  return <></>; // How to render dynamic tag?
}

```

* **Solution:** Assign the dynamic string prop to a capitalized variable name so JSX recognizes it as an element rather than a literal string tag:

```jsx
function Text({ type: Component = "div", text }) {
  return <Component>{text}</Component>;
}

```

---

