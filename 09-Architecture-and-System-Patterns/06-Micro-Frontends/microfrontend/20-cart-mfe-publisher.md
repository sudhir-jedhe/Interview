# Cart MFE (Publisher)

```javascript
import eventBus from "./eventBus";

function addToCart(product) {
  eventBus.publish("cart:updated", {
    totalItems: 4,
    amount: 1200,
  });
}
```

---

