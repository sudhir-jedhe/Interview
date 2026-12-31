# 18. Periodically Synchronize Data in Background

## Purpose

Keep app data fresh without blocking UI.

Techniques:

✅ Background sync

✅ Service Workers

✅ Web Push

✅ Cache-first + stale-while-revalidate

---

## Example — React Query Background Sync

```jsx
useQuery(["messages"], fetchMessages, {
  refetchInterval: 30000,
});
```

Refreshes every 30 seconds silently.

Used in:

- Slack
- LinkedIn
- Notion
- Instagram
- Trading dashboards

---

