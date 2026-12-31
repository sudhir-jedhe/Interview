# Implementing getElementByAttribute

### 7. Implementing `getElementByAttribute`

Using modern `querySelector`:

```javascript
function getElementByAttribute(attribute, value, root = document) {
  if (value !== undefined) {
    return root.querySelector(`[${attribute}="${CSS.escape(value)}"]`);
  }
  return root.querySelector(`[${attribute}]`);
}

function getAllElementsByAttribute(attribute, value, root = document) {
  const selector = value !== undefined 
    ? `[${attribute}="${CSS.escape(value)}"]` 
    : `[${attribute}]`;
  return [...root.querySelectorAll(selector)];
}

```

---

