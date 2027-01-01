# Using closest() for Event Delegation

Instead of attaching handlers to every file.

```js
function handleClick(event) {
  const fileNode = event.target.closest("[role='treeitem']");

  if (!fileNode) return;

  console.log(fileNode.textContent);
}
```

Usage

```js
<div
  role="tree"
  onClick={handleClick}
>
```

One listener handles all files.

---
