# 4. Use requestAnimationFrame

Bad:

```javascript
setTimeout(update, 16);
```

Good:

```javascript
requestAnimationFrame(update);
```

Allows updates to align with the browser rendering cycle.

---

