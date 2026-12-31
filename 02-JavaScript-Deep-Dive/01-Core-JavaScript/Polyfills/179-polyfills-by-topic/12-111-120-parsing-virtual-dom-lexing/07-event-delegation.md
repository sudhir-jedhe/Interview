# Event Delegation

**117. Event Delegation**

```javascript
function delegate(root, event, selector, handler) {
  root.addEventListener(event, function (e) {
    let t = e.target;
    while (t && t !== root) {
      if (t.matches(selector)) return handler.call(t, e);
      t = t.parentElement;
    }
  });
}
```

