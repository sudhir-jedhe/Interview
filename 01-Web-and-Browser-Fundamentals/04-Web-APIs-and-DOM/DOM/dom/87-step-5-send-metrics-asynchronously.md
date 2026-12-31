# Step 5: Send Metrics Asynchronously

Use:

```javascript
navigator.sendBeacon();
```

instead of blocking requests.

```javascript
navigator.sendBeacon("/rum", JSON.stringify(metrics));
```

Benefits:

✅ Non-blocking

✅ Works during page unload

✅ Minimal UX impact

---

