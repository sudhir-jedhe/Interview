# Implement virtual DOM in simplified way

## **23. Implement virtual DOM in simplified way**

**Problem:** Understand how a virtual representation of UI can be converted into real DOM nodes.

A simple virtual node:

```javascript
function createElement(type, props = {}, ...children) {
  return {
    type,
    props,
    children: children.flat(),
  };
}
```

Create a virtual tree:

```javascript
const vdom = createElement(
  "div",
  { id: "app" },
  createElement("h1", {}, "Hello"),
  createElement("p", {}, "Welcome"),
);
```

Convert virtual nodes to real DOM:

```javascript
function render(vnode) {
  if (typeof vnode === "string" || typeof vnode === "number") {
    return document.createTextNode(String(vnode));
  }

  const element = document.createElement(vnode.type);

  Object.entries(vnode.props).forEach(([key, value]) => {
    if (key.startsWith("on") && typeof value === "function") {
      element.addEventListener(key.slice(2).toLowerCase(), value);
    } else {
      element.setAttribute(key, value);
    }
  });

  vnode.children.forEach((child) => {
    element.appendChild(render(child));
  });

  return element;
}

document.body.appendChild(render(vdom));
```

**Important:** This is a simplified renderer, not React's virtual DOM or Fiber implementation.

A real renderer needs:

- Element type comparison.
- Key-based reconciliation.
- Property and event updates.
- Component support.
- Scheduling.
- Effect handling.
- Cleanup.
- Error handling.

**Interview explanation:** A virtual DOM is a JavaScript representation of UI. A renderer compares the previous and next trees and applies necessary updates to the actual DOM.

