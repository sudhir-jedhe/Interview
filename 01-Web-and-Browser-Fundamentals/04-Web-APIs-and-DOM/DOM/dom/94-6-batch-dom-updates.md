# 6. Batch DOM Updates

Bad:

```javascript
for (...) {
  parent.appendChild(node);
}
```

Better:

```javascript
const fragment = document.createDocumentFragment();
```

Append once.

```javascript
parent.appendChild(fragment);
```

---

# 7. Use CSS Containment

```css
.grid {
  contain: layout paint;
}
```

Limits layout recalculations to specific sections of the page.

---

# 8. Memoize React Components

```jsx
export default React.memo(Row);
```

Reduces unnecessary rerenders.

---

