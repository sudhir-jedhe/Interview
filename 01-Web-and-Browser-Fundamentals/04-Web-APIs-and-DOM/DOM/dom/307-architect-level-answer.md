# Architect-Level Answer

## Scenario

> A page's memory footprint keeps increasing after navigation between routes. Walk me through your debugging strategy.

My goal is to answer three questions:

```text
1. Is memory actually leaking?
2. What objects are being retained?
3. Which code path is holding references?
```

---

