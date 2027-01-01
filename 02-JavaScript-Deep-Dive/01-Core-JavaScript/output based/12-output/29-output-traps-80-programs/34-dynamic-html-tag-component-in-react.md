# Dynamic HTML Tag Component in React (9.12.40 PM.png)

### 5. Dynamic HTML Tag Component in React (`9.12.40 PM.png`)

```js
function Text(props) {
  const { type, text } = props;
  return <></>; // How to render dynamic tag?
}
```

- **Solution:** Assign the dynamic string prop to a capitalized variable name so JSX recognizes it as an element rather than a literal string tag:

```js
function Text({ type: Component = "div", text }) {
  return <Component>{text}</Component>;
}
```

---
