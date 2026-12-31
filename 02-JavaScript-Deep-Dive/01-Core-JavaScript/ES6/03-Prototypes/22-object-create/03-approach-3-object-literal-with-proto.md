# Approach 3: Object literal with proto

### **Approach 3: Object literal with proto**

```javascript
function myObjectCreate(proto) {
  if (!proto || typeof proto !== "object") {
    throw new TypeError();
  }

  return { __proto__: proto };
}
```

Limited

This uses special object-literal prototype syntax.

For example:

```javascript
const obj = {
  __proto__: null
};

console.log(Object.getPrototypeOf(obj)); // null
```

An important distinction: `__proto__` in this object-literal syntax is special syntax, whereas `obj.__proto__` accesses the legacy inherited accessor when available.

The literal form can support `null`, unlike the assignment approach in your example.

