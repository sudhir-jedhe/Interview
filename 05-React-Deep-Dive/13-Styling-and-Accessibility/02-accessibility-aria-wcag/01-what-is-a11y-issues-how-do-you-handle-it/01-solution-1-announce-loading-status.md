### **Solution 1: Announce loading status**

```javascript
<div role="status" aria-live="polite">
  {loading ? "Loading transactions..." : ""}
</div>
```

