# React Query Approach (Recommended)

In production:

```tsx
useQuery({
  queryKey: ["profile"],
  queryFn: fetchProfile,
});
```

High-priority query:

```tsx
useQuery({
  queryKey: ["profile"],
  staleTime: 0,
});
```

Low-priority query:

```tsx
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

***

