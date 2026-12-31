# Approach 5 – Using every() (De Morgan's law)

### **Approach 5 – Using **`every()`** (De Morgan's law)**

```javascript
function customSome(arr, callback) {
  return !arr.every(item => !callback(item));
}
```

This demonstrates the logical relationship:

\\[ \text{some}(P) = \neg \text{every}(\neg P) \\]

Both methods short-circuit, but this simplified version does not pass the index, array, or `thisArg` to the callback.

## **5. Difference between some(), every(), find(), and includes()**

This is a very common JavaScript interview question.

| Method        | Returns              | Purpose                         |
| ------------- | -------------------- | ------------------------------- |
| `some()`      | Boolean              | At least one element matches    |
| `every()`     | Boolean              | All elements match              |
| `find()`      | Element or undefined | First matching element          |
| `findIndex()` | Index or -1          | Index of first matching element |
| `includes()`  | Boolean              | Checks whether a value exists   |

Example:

```javascript
const numbers = [10, 20, 30, 40];

console.log(numbers.some(x => x > 25));
// true

console.log(numbers.every(x => x > 25));
// false

console.log(numbers.find(x => x > 25));
// 30

console.log(numbers.findIndex(x => x > 25));
// 2

console.log(numbers.includes(30));
// true
```

### **When should you use each method?**

- Use `some()` when you only need to know whether something exists.
- Use `every()` when all elements must satisfy a condition.
- Use `find()` when you need the actual matching object or value.
- Use `findIndex()` when you need its position.
- Use `includes()` when checking for a specific value.

## **6. Practical real-world scenarios**

### **Scenario 1 – Check whether a user has admin access**

```javascript
const users = [
  { id: 1, role: "user" },
  { id: 2, role: "admin" },
  { id: 3, role: "user" }
];

const hasAdmin = users.some(
  user => user.role === "admin"
);

console.log(hasAdmin); // true
```

### **Scenario 2 – Check whether a form has validation errors**

```javascript
const fields = [
  { name: "email", valid: true },
  { name: "password", valid: false },
  { name: "phone", valid: true }
];

const hasErrors = fields.some(field => !field.valid);

console.log(hasErrors); // true
```

### **Scenario 3 – Check whether a shopping cart contains an out-of-stock product**

```javascript
const cart = [
  { name: "Laptop", stock: 5 },
  { name: "Mouse", stock: 0 },
  { name: "Keyboard", stock: 3 }
];

const hasOutOfStockProduct = cart.some(
  product => product.stock === 0
);

console.log(hasOutOfStockProduct); // true
```

### **Scenario 4 – React: Check whether a user has selected any items**

```javascript
function ProductList({ products }) {
  const hasSelectedProduct = products.some(
    product => product.selected
  );

  return (
    <div>
      {hasSelectedProduct
        ? "You have selected products."
        : "Please select a product."}
    </div>
  );
}
```

### **Scenario 5 – Check whether API data contains a particular status**

```javascript
const orders = [
  { id: 101, status: "completed" },
  { id: 102, status: "pending" },
  { id: 103, status: "completed" }
];

const hasPendingOrder = orders.some(
  order => order.status === "pending"
);

console.log(hasPendingOrder); // true
```

## **7. Time and space complexity**

Let `n` be the array length.

| Scenario               | Time complexity                                 |
| ---------------------- | ----------------------------------------------- |
| Match at first element | O(1)                                            |
| Match at middle        | O(n) worst-case bound, approximately n/2 checks |
| Match at last element  | O(n)                                            |
| No matching element    | O(n)                                            |
| Empty array            | O(1)                                            |

- **Time:** O(n) worst case.
- **Auxiliary space:** O(1), excluding callback-created allocations.

The main performance benefit of `some()` is short-circuiting. It stops as soon as the first matching element is found.

## **8. Important interview edge cases**

**1. Empty array**

```javascript
console.log([].some(x => x > 10));
// false
```

**2. Array with all falsy values**

```javascript
console.log([0, false, "", null].some(Boolean));
// false
```

**3. Array containing **`undefined`

```javascript
console.log([undefined].some(x => x === undefined));
// true
```

**4. Sparse array**

```javascript
const arr = [1, , 3];

console.log(arr.some(x => x === undefined));
// false
```

**5. Short-circuit behavior**

```javascript
const arr = [1, 2, 3, 4, 5];

const result = arr.some(x => {
  console.log(x);
  return x === 2;
});

// Logs: 1, 2
// Result: true
```

**6. Using **`thisArg`

```javascript
const checker = {
  minimum: 10
};

const numbers = [2, 5, 12, 15];

const result = numbers.some(function (num) {
  return num > this.minimum;
}, checker);

console.log(result); // true
```

Note: Arrow functions do not receive their `this` value from `thisArg`; they use lexical `this`.

**7. Modifying the array during iteration**

Native `some()` captures the array length when it starts. Elements added beyond that original length are not visited. Deleted elements and holes are skipped when their turn arrives.

## **9. Senior JavaScript interview questions**

**Interview practice**

12/12 revealed

1.Why does some() return false for an empty array?

Because no element satisfies the condition. This is the existential logic of some(): at least one matching element must exist.

2.What is short-circuit evaluation?

Stopping iteration as soon as a result is known. some() stops at the first truthy callback result.

3.What is the difference between some() and find()?

some() returns a boolean. find() returns the first matching element or undefined.

4.Does some() skip empty slots in sparse arrays?

Yes. Native some() checks whether each index exists before invoking the callback.

5.Does some() mutate the original array?

No. The method itself does not mutate the array, although the callback can mutate it.

6.What does thisArg do?

It supplies the this value for a regular callback function. It does not change this inside an arrow function.

7.Can some() work on array-like objects?

Yes. Array.prototype.some is generic and can be called using Array.prototype.some.call(arrayLike, callback).

8.What is the time complexity of some()?

O(n) in the worst case and O(1) auxiliary space.

9.Can we implement some() using reduce()?

Yes, but reduce() does not stop early just because the accumulated result is true. A loop or native some() is more efficient.

10.What happens if the callback is not a function?

Native some() throws a TypeError.

11.What is the difference between some() and every()?

some() checks whether at least one element matches. every() checks whether all elements match.

12.How can you implement none() using some()?

Use \`!arr.some(predicate)\`. It returns true when no element satisfies the predicate.

Hide all answers

## **10. Final interview takeaway**

Remember these three implementations:

```javascript
// 1. At least one element matches
arr.some(x => x > 10);

// 2. No element matches
!arr.some(x => x > 10);

// 3. At least one truthy element
arr.some(Boolean);
```

**Senior-level interview answer:**

> The `some()` method is an iterative array method that checks whether at least one element satisfies a predicate. It returns a boolean and short-circuits as soon as a match is found. It skips empty slots in sparse arrays, does not mutate the array itself, and has O(n) worst-case time complexity with O(1) auxiliary space.

**Important:** For production code, prefer native `some()` over adding custom methods to `Array.prototype`.
