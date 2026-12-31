# Virtual Dom Ii Createelement

**118. Virtual DOM II - `createElement**`

```javascript
function createElement(type, props, ...children) {
  return {
    type,
    props: {
      ...props,
      children: children.flat().filter((c) => c != null && c !== false),
    },
  };
}
```

