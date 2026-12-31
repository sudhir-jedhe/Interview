# Virtual DOM III - Functional Component

### 140. Virtual DOM III - Functional Component

Extends Virtual DOM rendering to support functional components that return virtual trees.

```javascript
function createElement(type, props, ...children) {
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

  // Handle Functional Component
  if (typeof vNode.type === 'function') {
    const Component = vNode.type;
    const evaluatedVNode = Component(vNode.props);
    return render(evaluatedVNode);
  }

  // Handle standard DOM elements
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

