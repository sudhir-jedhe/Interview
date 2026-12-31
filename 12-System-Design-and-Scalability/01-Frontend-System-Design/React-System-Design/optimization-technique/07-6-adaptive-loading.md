# 6. Adaptive Loading

## Purpose

Load different resources based on:

✅ Device capabilities

✅ Network speed

✅ Battery level

✅ CPU

✅ RAM

---

## Example

```jsx
const { effectiveType } = navigator.connection;

if (effectiveType === "4g") {
  loadHDContent();
} else {
  loadLightContent();
}
```

Adaptive loading is used by:

- YouTube
- Netflix
- Amazon
- Facebook

---

