# Event Tracing

Publisher:

```javascript
eventBus.publish("checkout:start", {
  traceId,
  userId,
});
```

Consumer:

```javascript
eventBus.subscribe("checkout:start", (event) => {
  log(event.detail.traceId);
});
```

---

