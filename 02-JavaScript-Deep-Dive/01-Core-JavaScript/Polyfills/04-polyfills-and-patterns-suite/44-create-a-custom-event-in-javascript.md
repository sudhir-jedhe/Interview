# Create a Custom Event in JavaScript

### 11. **Create a Custom Event in JavaScript**

You can create custom events using the `CustomEvent` constructor and dispatch them with `dispatchEvent`.

#### Example

```javascript
const event = new CustomEvent("myCustomEvent", {
  detail: { message: "Hello, world!" }
});

document.addEventListener("myCustomEvent", (e) => {
  console.log(e.detail.message);  // Hello, world!
});

document.dispatchEvent(event);
```

---

