# Write Your Own instanceof Operator (myInstanceOf)

### 90. Write Your Own `instanceof` Operator (`myInstanceOf`)

Walks the prototype chain of an object to verify if it inherits from `constructor.prototype`.

```javascript
function myInstanceOf(obj, constructor) {
  if (obj === null || (typeof obj !== 'object' && typeof obj !== 'function')) {
    return false;
  }
  if (typeof constructor !== 'function' || !constructor.prototype) {
    throw new TypeError('Right-hand side of instanceof is not callable');
  }

  let proto = Object.getPrototypeOf(obj);

  while (proto !== null) {
    if (proto === constructor.prototype) {
      return true;
    }
    proto = Object.getPrototypeOf(proto);
  }

  return false;
}

```

