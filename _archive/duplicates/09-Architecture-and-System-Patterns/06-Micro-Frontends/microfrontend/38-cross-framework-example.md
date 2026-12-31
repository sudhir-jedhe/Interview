# Cross-Framework Example

```text
Angular MFE
      ↓
dispatchEvent()
      ↓
Event Bus
      ↓
React MFE
      ↓
Vue MFE
```

This pattern works regardless of framework because it relies on browser-native events rather than Redux, NgRx, or Pinia. Custom events are specifically referenced in internal MFE communication guidance and integration examples.

---

