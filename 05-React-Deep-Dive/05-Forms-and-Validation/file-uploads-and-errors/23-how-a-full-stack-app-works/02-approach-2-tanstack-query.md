# Approach 2: TanStack Query

### **Approach 2: TanStack Query**

If the application uses TanStack Query, update the existing cache.

```typescript
const queryClient = useQueryClient();

const mutation = useMutation({
  mutationFn: createStudent,

  onSuccess: (newStudent) => {
    queryClient.setQueryData<Student[]>(["students"], (old = []) => [
      ...old,
      newStudent,
    ]);
  },
});
```

For paginated lists, be careful: the new student may change page membership or sorting. Invalidate the relevant query instead of blindly appending if the cache structure or server ordering requires it.

