# Why does caching improve frontend speed?

## **36. Why does caching improve frontend speed?**

Caching avoids repeating expensive work or downloading the same data unnecessarily.

Examples:

- Browser HTTP cache.
- CDN cache.
- TanStack Query cache.
- Service Worker cache.
- Memoized calculations.

Example:

```javascript
useQuery({
  queryKey: ["restaurant", restaurantId],
  queryFn: fetchRestaurant,
  staleTime: 60_000,
});
```

The query cache can reuse previously fetched data.

However, caching introduces invalidation and stale-data concerns.

