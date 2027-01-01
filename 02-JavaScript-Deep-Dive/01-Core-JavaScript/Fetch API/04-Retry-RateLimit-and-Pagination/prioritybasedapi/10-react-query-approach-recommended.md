# React Query Approach (Recommended)

In production:

```js
useQuery({
  queryKey: ["profile"],
  queryFn: fetchProfile,
});
```

High-priority query:

```js
useQuery({
  queryKey: ["profile"],
  staleTime: 0,
});
```

Low-priority query:

```js
useQuery({
  queryKey: ["analytics"],
  enabled: profileLoaded,
});
```

```text
Profile
↓
Then Analytics
```

---
