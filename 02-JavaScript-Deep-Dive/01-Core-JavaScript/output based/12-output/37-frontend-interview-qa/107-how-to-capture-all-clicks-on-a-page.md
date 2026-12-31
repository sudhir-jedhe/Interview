# How to capture all clicks on a page

### 18. How to capture all clicks on a page

Attach a listener to `window` or `document` and configure it to run during the **Capture Phase** by setting the third argument `{ capture: true }`:

```javascript
window.addEventListener('click', (event) => {
  console.log('Click intercepted on:', event.target);
}, { capture: true });

```

*Running during the capture phase guarantees interception even if an inner element runs `event.stopPropagation()` during the bubbling phase.*

---

