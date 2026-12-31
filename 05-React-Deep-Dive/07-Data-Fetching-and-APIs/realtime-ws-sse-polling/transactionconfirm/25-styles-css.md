# styles.css

```css
body {
  font-family: Arial,
    sans-serif;

  background: #f4f4f4;

  padding: 40px;
}

.container {
  width: 500px;

  margin: auto;

  background: white;

  padding: 24px;

  border-radius: 10px;

  box-shadow: 0 4px
    15px
    rgba(
      0,
      0,
      0,
      0.1
    );
}

.card {
  margin-bottom: 20px;
}

button {
  padding: 12px
    20px;

  border: none;

  background: #2563eb;

  color: white;

  border-radius: 6px;

  cursor: pointer;
}

button:disabled {
  opacity: 0.6;
}

.status {
  margin: 20px 0;

  padding: 12px;

  border-radius: 6px;
}

.success {
  background: #d1fae5;
  color: #065f46;
}

.failed {
  background: #fee2e2;
  color: #991b1b;
}

.pending {
  background: #dbeafe;
  color: #1e40af;
}

.receipt {
  margin-top: 20px;

  padding: 16px;

  border: 1px solid #ddd;
}
```

***

## Senior-Level Enhancements (Interview Discussion)

```text
✅ React Query/TanStack Query

✅ WebSocket instead of Polling

✅ Exponential Retry

✅ Optimistic Updates

✅ Redux/Zustand Store

✅ Analytics Tracking

✅ Fraud Prevention

✅ Duplicate Transaction Protection

✅ Receipt Download PDF

✅ Transaction Timeline

✅ State Machine (XState)
```

### State Machine

```text
IDLE
 ↓
PENDING
 ├── SUCCESS
 └── FAILED
```

This is the sort of complete implementation and architecture discussion expected for a **Senior React / Frontend Lead transaction confirmation system design round**.
