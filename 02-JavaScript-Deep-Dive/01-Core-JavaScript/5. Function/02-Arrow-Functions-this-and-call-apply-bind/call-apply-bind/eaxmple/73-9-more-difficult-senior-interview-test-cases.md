# **9. More difficult senior interview test cases**

Try predicting each output before running the code.

### **Test 1: Hole versus **`undefined`

```js
const arr = [1, , undefined, 4];

console.log(arr.map(x => x));
// [1, empty, undefined, 4]

console.log(arr.filter(x => true));
// [1, undefined, 4]

console.log(arr.reduce((acc, x) => {
  return acc + 1;
}, 0));
// 3

console.log(arr.flat());
// [1, undefined, 4]
```

**Key lesson:** A hole is not the same as an explicitly stored `undefined`.

### **Test 2: Inherited array index**

```js
const prototype = {
  1: 100
};

const arr = [10, , 30];

Object.setPrototypeOf(arr, prototype);

console.log(arr.map(x => x * 2));
// [20, 200, 60]
```

Why does this happen?

The `in` operator checks both own properties and inherited properties. Native array methods use property-presence checks, so inherited indexed properties can be visited.

### **Test 3: Reduce without initial value and leading holes**

```js
const arr = [, , 10, 20, 30];

const result = arr.reduce((acc, value, index) => {
  console.log(index);
  return acc + value;
});

console.log(result);
```

Output:

```text
3
4
60
```

The first existing element (`10`) becomes the accumulator, so the callback starts at index `3`.

### **Test 4: Flat with fractional depth**

```js
const arr = [1, [2, [3, [4]]]];

console.log(arr.flat(1.9));
// [1, 2, [3, [4]]]
```

The depth is converted to an integer by truncating the fractional part.

### **Test 5: Array-like object**

```js
const arrayLike = {
  0: "React",
  1: "JavaScript",
  2: "Node",
  length: 3
};

console.log(Array.prototype.map.call(
  arrayLike,
  value => value.toUpperCase()
));

// ["REACT", "JAVASCRIPT", "NODE"]
```

`map()`, `filter()`, and `reduce()` are generic methods: they can operate on suitable array-like objects, not only actual arrays.

`flat()` is also generic for its outer receiver, although only nested arrays are recursively flattened.

