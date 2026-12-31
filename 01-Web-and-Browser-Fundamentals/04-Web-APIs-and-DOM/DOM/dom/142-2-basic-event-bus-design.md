# 2. Basic Event Bus Design

Instead of allowing every micro-frontend to directly call another micro-frontend, we create a small publish/subscribe layer.

```text
Micro-frontend A
      │
      ▼
 publish("cart:item-added")
      │
      ▼
 Event Bus
      │
      ▼
 subscribers react
```

---

