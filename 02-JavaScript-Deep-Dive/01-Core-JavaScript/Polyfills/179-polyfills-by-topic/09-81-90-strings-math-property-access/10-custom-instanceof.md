# Custom Instanceof

**90. Custom `instanceof**`

```javascript
function myInstanceOf(obj, Target) {
  if (obj == null || (typeof obj !== "object" && typeof obj !== "function"))
    return false;
  let proto = Object.getPrototypeOf(obj);
  while (proto) {
    if (proto === Target.prototype) return true;
    proto = Object.getPrototypeOf(proto);
  }
  return false;
}
```

---

