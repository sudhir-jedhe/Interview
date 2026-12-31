# Fastest way to select elements using CSS selectors

### 5. Fastest way to select elements using CSS selectors

1. **Prefer dedicated native lookup methods where applicable:**

* `document.getElementById('header')` is significantly faster than `document.querySelector('#header')` because the browser uses an internal hash map directly.
* `document.getElementsByClassName('btn')` is faster than `document.querySelectorAll('.btn')`.

1. **Scope searches to specific subtrees:**
Instead of searching the entire document with `document.querySelector('.card .title')`, cache the parent and query from it:

```javascript
const card = document.getElementById('myCard');
const title = card.querySelector('.title');

```

1. **Keep selectors flat and avoid excessive nesting:** Right-to-left evaluation means `.a .b .c .d` checks every `.d` node against multiple ancestors.

---

