# 2. Use an Event Bus Instead of Global DOM Events

Avoid:

```javascript
window.addEventListener(...)
```

everywhere.

Enterprise micro-frontend guidance recommends injecting an event bus through the container/shell and letting micro-frontends publish and subscribe to events. 28 MM Micro-Frontends Communication 15 Nov.docx explicitly describes this pattern. [1](https://persistentsystems.sharepoint.com/sites/EIS-SE-UserExperience/_layouts/15/Doc.aspx?sourcedoc=%7BD0615EB2-EDC6-455C-9C16-7BF5AB558081%7D&file=28%20MM%20Micro-Frontends%20Communication%2015%20Nov.docx&action=default&mobileredirect=true&DefaultItemOpen=1)

---

## Shell

```javascript
eventBus.publish("cart:item-added", payload);
```

---

## Subscriber

```javascript
eventBus.subscribe("cart:item-added", callback);
```

Benefits:

✅ Loose Coupling

✅ Versioning

✅ Discoverability

✅ Easier Testing

✅ No DOM propagation problems

---

