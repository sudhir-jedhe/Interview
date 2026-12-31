# Why do detached DOM nodes leak memory?

## **27. Why do detached DOM nodes leak memory?**

A detached DOM node is removed from the document but still referenced by JavaScript.

```javascript
let savedNode = document.createElement("div");

document.body.appendChild(savedNode);

document.body.removeChild(savedNode);

// Node is detached but still referenced.
console.log(savedNode);
```

The garbage collector cannot reclaim the node while `savedNode` still references it.

Fix:

```javascript
savedNode = null;
```

This makes the object eligible for collection if no other references exist.

