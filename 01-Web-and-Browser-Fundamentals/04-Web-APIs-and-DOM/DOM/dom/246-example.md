# Example

### Web Component

```javascript
eventBus.publish("cart:item-added", {
  productId: 10,
});
```

---

### React

```javascript
eventBus.subscribe("cart:item-added", callback);
```

---

### Angular

```javascript
eventBus.subscribe("cart:item-added", callback);
```

---

### Vue

```javascript
eventBus.subscribe("cart:item-added", callback);
```

None of the applications need to know who emitted the event.

---

