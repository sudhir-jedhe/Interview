# Event Delegation

### 117. Event Delegation

Attaches a delegated event handler to a root element that triggers when the event target (or any of its ancestors up to root) matches the selector.

```javascript
function eventDelegation(root, selector, eventType, callback) {
  root.addEventListener(eventType, function (e) {
    let target = e.target;

    while (target && target !== root) {
      if (target.matches(selector)) {
        callback.call(target, e);
        return;
      }
      target = target.parentElement;
    }
  });
}

```

---

