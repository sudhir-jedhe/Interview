# Step 4: Sample Data

Never send metrics for every user.

Bad:

```text
100%
Traffic Collection
```

Good:

```text
1%
5%
10%
Sampling
```

Example:

```javascript
if (Math.random() < 0.05) {
  enableMonitoring();
}
```

---

