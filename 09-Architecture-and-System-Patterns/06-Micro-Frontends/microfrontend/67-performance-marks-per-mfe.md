# Performance Marks Per MFE

```javascript
performance.mark("checkout-start");

renderCheckout();

performance.mark("checkout-end");

performance.measure("checkout-render", "checkout-start", "checkout-end");
```

Track:

```text
Cart Render Time
Checkout Render Time
Profile Render Time
```

Browser performance APIs are recommended as part of web application monitoring.

---

