# ES5 extends Implementation

**53. ES5 `extends` Implementation**

```javascript
function myExtends(SuperType, SubType) {
  function SubWrapper(...args) {
    SuperType.apply(this, args);
    SubType.apply(this, args);
    Object.setPrototypeOf(this, SubWrapper.prototype);
  }
  SubWrapper.prototype = Object.create(SuperType.prototype);
  SubWrapper.prototype.constructor = SubWrapper;
  Object.setPrototypeOf(SubWrapper, SuperType);
  Object.assign(SubWrapper.prototype, SubType.prototype);
  return SubWrapper;
}
```

