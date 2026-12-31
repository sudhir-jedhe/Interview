# Virtual DOM II - Virtual DOM to JSX/HTML String

### 118. Virtual DOM II - Virtual DOM to JSX/HTML String

Converts a Virtual DOM tree representation back into an HTML markup string.

```javascript
function virtualDOMToHTML(vNode) {
  if (typeof vNode === 'string' || typeof vNode === 'number') {
    return String(vNode);
  }

  const { type, props = {} } = vNode;
  const { children = [], ...attributes } = props;

  const attrStr = Object.entries(attributes)
    .map(([key, value]) => ` ${key === 'className' ? 'class' : key}="${value}"`)
    .join('');

  const childrenStr = (Array.isArray(children) ? children : [children])
    .map(virtualDOMToHTML)
    .join('');

  return `<${type}${attrStr}>${childrenStr}</${type}>`;
}

```

---

