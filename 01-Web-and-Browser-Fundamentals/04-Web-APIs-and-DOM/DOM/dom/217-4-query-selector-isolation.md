# 4. Query Selector Isolation

---

## CSS Modules

All elements remain in:

```text
Document DOM
```

So:

```javascript
document.querySelectorAll("button");
```

may find component internals.

---

## Shadow DOM

Must explicitly access:

```javascript
shadowRoot.querySelector();
```

The DOM boundary separates component internals from the page. [2](https://developer.mozilla.org/en-US/docs/Web/API/Web_components/Using_shadow_DOM)

---

