# Virtual DOM III - Functional Component

**140. Virtual DOM III - Functional Component**

```javascript
function renderComponent(vdom) {
  if (typeof vdom.type === "function")
    return renderComponent(vdom.type(vdom.props));
  return render(vdom);
}
```

---

