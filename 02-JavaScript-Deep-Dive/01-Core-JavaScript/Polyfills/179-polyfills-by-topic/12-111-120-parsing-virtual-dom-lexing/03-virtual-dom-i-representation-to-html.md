# Virtual DOM I (Representation to HTML)

**113. Virtual DOM I (Representation to HTML)**

```javascript
function render(vdom) {
  if (typeof vdom === "string" || typeof vdom === "number")
    return document.createTextNode(vdom);
  const el = document.createElement(vdom.type);
  if (vdom.props) {
    Object.entries(vdom.props).forEach(([k, v]) => {
      if (k === "children") {
        const arr = Array.isArray(v) ? v : [v];
        arr.forEach((c) => el.appendChild(render(c)));
      } else el.setAttribute(k, v);
    });
  }
  return el;
}
```

