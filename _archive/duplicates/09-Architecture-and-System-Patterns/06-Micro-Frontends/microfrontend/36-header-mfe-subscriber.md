# Header MFE (Subscriber)

```javascript
import eventBus from "./eventBus";

const unsubscribe = eventBus.subscribe("cart:updated", (event) => {
  console.log(event.detail.totalItems);
});
```

Output:

```javascript
4;
```

---

