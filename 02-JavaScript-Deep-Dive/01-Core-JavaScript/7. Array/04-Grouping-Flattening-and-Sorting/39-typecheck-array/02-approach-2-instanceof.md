# Approach 2: instanceof

### **Approach 2: instanceof**

```javascript
function isArray(value) {
    return value instanceof Array;
}
```

Limitation: Can fail for arrays created in another realm.

Use it when checking a specific constructor relationship is intentional, rather than as a general array type check.

