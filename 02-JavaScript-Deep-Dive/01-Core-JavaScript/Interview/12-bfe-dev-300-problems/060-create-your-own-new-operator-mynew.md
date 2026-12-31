# Create Your Own new Operator (myNew)

### 60. Create Your Own `new` Operator (`myNew`)

```javascript
function myNew(constructor, ...args) {
  // 1. Create an object inheriting from constructor's prototype
  const obj = Object.create(constructor.prototype);

  // 2. Bind this and execute constructor function
  const result = constructor.apply(obj, args);

  // 3. Return object if result is an object/function, otherwise return newly created instance
  if (result !== null && (typeof result === 'object' || typeof result === 'function')) {
    return result;
  }

  return obj;
}

```

