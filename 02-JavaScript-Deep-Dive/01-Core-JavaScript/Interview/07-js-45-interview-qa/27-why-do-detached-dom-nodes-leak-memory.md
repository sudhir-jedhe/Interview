# Why do detached DOM nodes leak memory?

#### 27. Why do detached DOM nodes leak memory?

A **detached DOM node** is an element that has been removed from the visible document DOM tree using `removeChild()` or `.remove()`, but is still referenced by a JavaScript variable in memory.

Because the variable holds a reference to the DOM node, the node (and its entire child tree) cannot be garbage collected.

```javascript
let detachedElement = document.createElement('div');
document.body.appendChild(detachedElement);

// Element is removed from the screen...
document.body.removeChild(detachedElement);

// ...BUT 'detachedElement' variable still retains a reference in JS memory!
// To fix the leak:
detachedElement = null; // Unbinds reference, enabling garbage collection

```

---

