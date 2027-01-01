# Error Handling

### Network Errors

```js
try {
  await apiCall();
} catch (error) {
  showToast();
}
```

---

### Retry Strategy

```js
Retry 3 times

1s
2s
4s
```

Exponential backoff.

---
