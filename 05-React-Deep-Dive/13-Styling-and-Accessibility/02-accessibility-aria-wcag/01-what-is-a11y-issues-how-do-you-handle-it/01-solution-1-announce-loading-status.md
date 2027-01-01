# Solution 1: Announce loading status

### **Solution 1: Announce loading status**

```html
<div role="status" aria-live="polite">
  {loading ? "Loading transactions..." : ""}
</div>
```

