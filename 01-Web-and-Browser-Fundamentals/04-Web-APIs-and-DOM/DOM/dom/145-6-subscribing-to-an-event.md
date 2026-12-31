# 6. Subscribing to an Event

Example: Header micro-frontend updates cart count.

```ts
const unsubscribe = eventBus.subscribe("cart:item-added", (payload) => {
  console.log("Product added:", payload.productId);

  updateCartBadge(payload.quantity);
});
```

When the component unmounts:

```ts
unsubscribe();
```

Cleanup is important because stale subscriptions can cause memory leaks or unexpected behaviour. In micro-frontend examples, unsubscription/cleanup is typically a key lifecycle concern when components are mounted and unmounted independently. [3](https://micro-frontend-architecture.com/cross-app-state-context-sharing/event-bus-patterns-for-decoupled-apps/broadcastchannel-vs-rxjs-vs-customevent-for-event-bus/)

---

