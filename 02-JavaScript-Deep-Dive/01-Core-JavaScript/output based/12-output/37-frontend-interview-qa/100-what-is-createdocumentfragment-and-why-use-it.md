# What is createDocumentFragment and why use it?

### 11. What is `createDocumentFragment` and why use it?

A `DocumentFragment` is a lightweight, minimal container node that exists solely **in memory** and is not part of the active DOM tree.

* **Why use it:** Appending elements directly to the live DOM one-by-one triggers reflows and repaints on every append. When appending child nodes to a `DocumentFragment`, no reflow occurs. When the fragment is appended to the live DOM, all its children are inserted in a **single DOM operation**, and the empty fragment container disappears.

```javascript
const fragment = document.createDocumentFragment();

for (let i = 0; i < 1000; i++) {
  const li = document.createElement('li');
  li.textContent = `Item ${i}`;
  fragment.appendChild(li);
}

// Triggers only 1 layout reflow for all 1,000 items:
document.getElementById('list').appendChild(fragment);

```

---

