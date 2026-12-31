# Virtual DOM V - JSX 2 (Attributes & Nesting)

**150. Virtual DOM V - JSX 2 (Attributes & Nesting)**

```javascript
function jsx(type, props, ...children) {
  return {
    type,
    props: {
      ...props,
      children: children.flat().filter((c) => c != null && c !== false),
    },
  };
}
```

---

