# 5. Diffing Algorithm

Imagine:

### Before

```jsx
<button>Click</button>
```

### After

```jsx
<button>Submit</button>
```

React compares:

```text
Button
Same Element Type ✅
```

Only text changed.

Instead of rebuilding:

```html
<button>Submit</button>
```

React updates only:

```text
textContent
```

This results in minimal DOM mutation. [6](https://bing.com/search?q=React+Virtual+DOM+reconciliation+React+Fiber)[7](https://dev.to/ad99526/react-reconciliation-fiber-and-virtual-dom-explained-without-the-jargon-51ng)

---

