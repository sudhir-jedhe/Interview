# Run JavaScript when the DOM is ready (Vanilla alternative to $(document).ready)

### 14. Run JavaScript when the DOM is ready (Vanilla alternative to `$(document).ready`)

```javascript
function onReady(fn) {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', fn, { once: true });
  } else {
    fn(); // DOM already constructed
  }
}

onReady(() => {
  console.log('DOM fully parsed and ready!');
});

```

---

