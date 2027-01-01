# Solution 2: Use memoization where appropriate

### **Solution 2: Use memoization where appropriate**

```javascript
const value = useMemo(
  () => ({ activeTab, setActiveTab }),
  [activeTab]
);
```

This stabilizes the Context value when dependencies haven't changed. However, consumers still update when `activeTab` changes.

