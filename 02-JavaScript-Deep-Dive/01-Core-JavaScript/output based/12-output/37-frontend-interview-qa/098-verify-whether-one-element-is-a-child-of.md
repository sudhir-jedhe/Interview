# Verify whether one element is a child of another

### 9. Verify whether one element is a child of another

* **Direct Child Check:**

```javascript
const isDirectChild = parent.contains(child) && child.parentElement === parent;

```

* **Any Descendant (Child, Grandchild, etc.):**

```javascript
const isDescendant = parent.contains(child);

```

* **Using `closest()` from the child:**

```javascript
const isDescendant = child.closest('#parentElementId') !== null;

```

---

