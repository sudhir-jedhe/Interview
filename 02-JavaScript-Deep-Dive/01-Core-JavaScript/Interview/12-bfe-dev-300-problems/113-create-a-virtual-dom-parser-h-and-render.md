# Create a Virtual DOM Parser (h() and render())

### 113. Create a Virtual DOM Parser (`h()` and `render()`)

Implements simple Hyperscript-style virtual node creation and recursive DOM rendering.

```javascript
function h(type, props, ...children) {
  return {
    type,
    props: {
      ...props,
      children: children.flat()
    }
  };
}

function render(vNode) {
  if (typeof vNode === 'string' || typeof vNode === 'number') {
    return document.createTextNode(String(vNode));
  }

  const el = document.createElement(vNode.type);

  if (vNode.props) {
    for (const [key, value] of Object.entries(vNode.props)) {
      if (key === 'children') {
        for (const child of value) {
          el.appendChild(render(child));
        }
      } else if (key === 'className') {
        el.className = value;
      } else {
        el.setAttribute(key, value);
      }
    }
  }

  return el;
}

```

---

