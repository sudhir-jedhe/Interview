# How Virtual DOM Diffing Reduces Layout Thrashing

## Problem Without Virtual DOM

Imagine updating 100 rows manually:

```javascript
for (let item of items) {
  document.getElementById(item.id).textContent = item.value;
}
```

Potential result:

```text
DOM Mutation
↓
Style Recalc
↓
Layout
↓
Paint

(repeated many times)
```

Thousands of DOM operations can generate excessive rendering work. [5](https://www.softwarepatternslexicon.com/patterns-js/13/4/)[4](https://blog.carlosrojas.dev/performance-optimization-in-dom-manipulation-6669ae153847)

---

