# **6. Important polyfill edge cases and specification details**

The four implementations above use:

```js
const length = source.length >>> 0;
```

This is a common interview shortcut, but it is not an exact implementation of the specification's `LengthOfArrayLike` operation.

The unsigned right shift converts the length to a 32-bit unsigned integer. For example, a length larger than \\(2^{32}-1\\) wraps around.

A more accurate educational helper is:

```js
function toLength(value) {
  const number = Number(value);

  if (Number.isNaN(number) || number <= 0) {
    return 0;
  }

  if (number === Infinity) {
    return Number.MAX_SAFE_INTEGER;
  }

  return Math.min(
    Math.floor(number),
    Number.MAX_SAFE_INTEGER
  );
}
```

Replace `source.length >>> 0` with:

```js
const length = toLength(source.length);
```

This better represents the specification's `ToLength` behavior.

There are other important details:

| Edge case                                   | Native behavior                                                                |
| ------------------------------------------- | ------------------------------------------------------------------------------ |
| Null or undefined receiver                  | Throws `TypeError`                                                             |
| Non-function callback for map/filter/reduce | Throws `TypeError`                                                             |
| Sparse array                                | Skips missing indexes                                                          |
| Inherited numeric property                  | Treats it as present                                                           |
| Element appended during iteration           | Does not visit beyond initial length                                           |
| Upcoming element modified during iteration  | Reads its updated value when visited                                           |
| `map()`                                     | Preserves holes                                                                |
| `filter()`                                  | Produces a compact result                                                      |
| `reduce()`                                  | Skips holes and finds first existing element when no initial value is supplied |
| `flat()`                                    | Removes holes at flattened levels                                              |

## **Why use **`index in source`** instead of checking **`source[i] !== undefined`**?**

Consider:

```js
const values = [10, undefined, 30];

console.log(1 in values);
// true

console.log(values[1]);
// undefined

console.log(10 in values);
// false
```

An explicitly stored `undefined` is a real array element. A hole is an absent property.

Therefore:

```text
if (i in source)
```

is the correct approach for matching the native methods' property-presence behavior, including inherited properties.

