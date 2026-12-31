# Event Bus Implementation

## eventBus.js

```javascript
class EventBus {
  publish(eventName, payload) {
    window.dispatchEvent(
      new CustomEvent(eventName, {
        detail: payload,
      }),
    );
  }

  subscribe(eventName, handler) {
    window.addEventListener(eventName, handler);

    return () => {
      window.removeEventListener(eventName, handler);
    };
  }
}

export default new EventBus();
```

---

