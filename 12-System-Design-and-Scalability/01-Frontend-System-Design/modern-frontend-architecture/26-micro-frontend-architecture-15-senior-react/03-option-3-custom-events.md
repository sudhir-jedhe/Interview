# Option 3: Custom events

### **Option 3: Custom events**

```typescript
window.dispatchEvent(
  new CustomEvent("banking:account-selected", {
    detail: {
      accountId: "ACC101"
    }
  })
);
```

Useful for loosely coupled notifications, but events are transient and should not be the only source of important state.

