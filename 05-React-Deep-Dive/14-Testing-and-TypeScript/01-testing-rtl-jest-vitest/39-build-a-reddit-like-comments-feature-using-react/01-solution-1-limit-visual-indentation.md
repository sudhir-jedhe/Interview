# Solution 1: Limit visual indentation

### **Solution 1: Limit visual indentation**

Instead of adding another 24px for every depth:

```javascript
const indentation = Math.min(depth * 20, 80);
```

```html
<div style={{ paddingLeft: indentation }}>
  {children}
</div>
```

This avoids consuming the entire horizontal viewport.

