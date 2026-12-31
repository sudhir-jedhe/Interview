# Object Create

**94. `Object.create()**`

```javascript
function myObjectCreate(proto, props) {
  if (typeof proto !== "object" && typeof proto !== "function")
    throw new TypeError();
  function F() {}
  F.prototype = proto;
  const obj = new F();
  if (proto === null) Object.setPrototypeOf(obj, null);
  if (props) Object.defineProperties(obj, props);
  return obj;
}
```

