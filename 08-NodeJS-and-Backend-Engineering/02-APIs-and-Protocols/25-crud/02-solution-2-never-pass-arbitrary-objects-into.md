# Solution 2: Never pass arbitrary objects into queries

### **Solution 2: Never pass arbitrary objects into queries**

Avoid:

```typescript
await User.find(req.query);
```

Instead:

```typescript
await User.find({
  status: parsedStatus,
  role: parsedRole,
});
```

Only construct filters from validated, explicitly allowed values.

