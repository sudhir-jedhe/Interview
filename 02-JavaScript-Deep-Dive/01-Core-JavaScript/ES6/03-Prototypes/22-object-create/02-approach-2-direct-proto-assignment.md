# Approach 2: Direct proto assignment

### **Approach 2: Direct proto assignment**

```javascript
function myObjectCreate(proto) {
  if (typeof proto !== "object" || proto === null) {
    throw new TypeError();
  }

  const obj = {};
  obj.__proto__ = proto;

  return obj;
}
```

Limited

Problems:

- Rejects `null`, although `Object.create(null)` is valid.
- `__proto__` is a legacy accessor.
- Does not support the optional property-descriptor argument.

