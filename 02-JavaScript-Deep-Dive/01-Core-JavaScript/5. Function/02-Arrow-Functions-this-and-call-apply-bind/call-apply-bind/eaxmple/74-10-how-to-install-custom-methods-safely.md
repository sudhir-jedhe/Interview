# **10. How to install custom methods safely**

During interviews, assigning directly to `Array.prototype` is acceptable for demonstration. In real applications, modifying built-in prototypes is generally discouraged.

A safer way to install an educational implementation is:

```text
Object.defineProperty(Array.prototype, "myMap", {
  value: function (callback, thisArg) {
    // myMap implementation
  },
  writable: true,
  configurable: true,
  enumerable: false
});
```

Why `enumerable: false`?

```js
const arr = [10, 20, 30];

for (const key in arr) {
  console.log(key);
}
```

If you assign methods directly:

```text
Array.prototype.myMap = function () {};
```

the property is enumerable by default and can unexpectedly appear in `for...in` loops over arrays.

Native array methods are non-enumerable.

## **11. Native specification details worth knowing**

The implementations in this guide are educational polyfills, not complete replacements for native methods.

There are some advanced differences:

| Specification feature | Why it matters                                                                                 |
| --------------------- | ---------------------------------------------------------------------------------------------- |
| `ArraySpeciesCreate`  | Native `map()`, `filter()`, and `flat()` can use a custom constructor through `Symbol.species` |
| `LengthOfArrayLike`   | Correctly normalizes array-like length, including large values                                 |
| `HasProperty`         | Includes inherited indexed properties                                                          |
| `Call`                | Invokes the callback with the correct argument and `this` semantics                            |
| `FlattenIntoArray`    | Defines the native recursive flattening behavior                                               |
| `ToIntegerOrInfinity` | Defines how `flat()` converts its depth argument                                               |

For example, a custom array subclass can affect the type of array returned by native `map()` and `filter()`. Our implementations always create ordinary arrays.

