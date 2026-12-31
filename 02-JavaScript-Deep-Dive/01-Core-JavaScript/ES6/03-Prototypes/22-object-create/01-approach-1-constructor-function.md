# Approach 1: Constructor function

### **Approach 1: Constructor function**

Your original implementation:

```javascript
function myObjectCreate(proto) {
  function Constructor() {}
  Constructor.prototype = proto.prototype || proto;

  return new Constructor();
}
```

Incorrect

Problem:

```javascript
function Animal() {}

Animal.prototype.sound = "Roar";

const result = myObjectCreate(Animal);

console.log(Object.getPrototypeOf(result) === Animal);
// false
```

Why?

Because `Animal.prototype || Animal` evaluates to `Animal.prototype`, whereas the desired prototype is the `Animal` function itself.

Correct implementation:

```javascript
function myObjectCreate(proto) {
  function Constructor() {}

  Constructor.prototype = proto;

  return new Constructor();
}
```

However, this version does not correctly support `proto === null`.

