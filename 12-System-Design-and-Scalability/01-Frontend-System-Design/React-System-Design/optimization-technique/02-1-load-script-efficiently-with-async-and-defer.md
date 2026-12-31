# 1. Load Script Efficiently With async and defer

## Purpose

Improve page load performance by controlling script loading order.

By default:

```txt
a.js
```

Blocks HTML parsing.

`async` and `defer` change this behavior.

---

## async

- Downloads script in parallel
- Executes as soon as it downloads
- May interrupt DOM parsing

Use when script does not depend on DOM/order.

Great for:

- Analytics
- Ads
- Independent third-party scripts

---

## defer

- Downloads script in parallel
- Executes AFTER DOM is ready
- Preserves order

app.js![Visualization](../../../../Assets/images/extracted/02-1-load-script-efficiently-with-async-and-defe-5145de76-01.png)

Great for:

- Application scripts
- Scripts requiring DOM
- Preserving execution order

---

## Async vs Defer

| Feature             | async           | defer             |
| ------------------- | --------------- | ----------------- |
| Parallel download   | ✅              | ✅                |
| Blocks HTML parsing | ⚠️ minimal      | ❌                |
| Preserves order     | ❌              | ✅                |
| Executes when       | Immediately     | After HTML parsed |
| Best for            | Ads / analytics | App scripts       |

---

