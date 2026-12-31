# Approach 4: Using delete

### **Approach 4: Using delete**

```javascript
const arr = [10, 20, 30, 40];

delete arr[1];

console.log(arr);
// [10, <1 empty item>, 30, 40]

console.log(arr.length); // 4
```

Important: `delete` removes the property but does not change the array length.

Compare:

```javascript
const arr1 = [10, 20, 30];

delete arr1[1];

console.log(arr1.length); // 3

const arr2 = [10, 20, 30];

arr2.splice(1, 1);

console.log(arr2.length); // 2
```

`delete` creates a hole; `splice()` removes the element and shifts subsequent elements.

## **5. Sparse arrays and React**

Sparse arrays can create unexpected UI behavior.

Consider:

```javascript
const users = [
    { id: 1, name: "John" },
    ,
    { id: 3, name: "David" }
];

return (
    <div>
        {users.map(user => (
            <div key={user.id}>
                {user.name}
            </div>
        ))}
    </div>
);
```

The `map()` callback skips the missing index, so no element is generated for that position.

However, if you use spread first:

```javascript
const copiedUsers = [...users];

console.log(copiedUsers);
// [{ id: 1, name: "John" }, undefined, { id: 3, name: "David" }]
```

Then this code can fail:

```javascript
copiedUsers.map(user => (
    <div key={user.id}>{user.name}</div>
));
```

Because `user` is `undefined` for the former hole.

A safer implementation:

```javascript
copiedUsers.map((user, index) => (
    user ? (
        <div key={user.id}>{user.name}</div>
    ) : null
));
```

In production, it is generally better to normalize API data before rendering.

## **6. Advanced interview example: Predict the output**

```javascript
const arr = [10, , 30];

console.log(arr.map(x => x * 2));

console.log(arr.filter(x => true));

console.log([...arr]);

console.log(arr.findIndex(x => x === undefined));

console.log(arr.indexOf(undefined));

console.log(arr.includes(undefined));
```

**Try predicting each result before revealing the answer.**

**map()**

Reveal

**filter()**

Reveal

**spread**

Reveal

**findIndex()**

Reveal

**indexOf()**

Reveal

**includes()**

Reveal

Reveal all answers

## **7. Complexity analysis**

For an array of length `n`:

| Operation      | Time complexity |
| -------------- | --------------- |
| `forEach()`    | O(n)            |
| `map()`        | O(n)            |
| `filter()`     | O(n)            |
| `reduce()`     | O(n)            |
| `for...of`     | O(n)            |
| Spread         | O(n)            |
| `Array.from()` | O(n)            |
| `includes()`   | O(n)            |
| `indexOf()`    | O(n)            |

These complexities are based on traversing the array's length. Sparse arrays may have fewer actual properties to process, so methods that skip holes can perform fewer callback invocations.

## **8. Senior JavaScript interview questions**

**Interview practice**

15/15 revealed

1.What is a sparse array?

An array containing missing indexes, also called holes.

2.What is the difference between a hole and undefined?

A hole means the indexed property does not exist. Explicit undefined means the property exists and its value is undefined.

3.Does map() skip holes?

Yes. It skips callback execution for holes and preserves the corresponding empty slots in the resulting array.

4.Does for...of skip holes?

No. It visits each array index and produces undefined when the index is a hole.

5.Does the spread operator preserve holes?

No. Spread reads each position and creates explicit undefined values for holes.

6.What is the difference between delete and splice()?

delete removes an indexed property without changing array length. splice() removes elements and shifts subsequent elements.

7.Why does indexOf(undefined) return -1 for [1, , 3]?

Because indexOf() skips missing properties rather than treating holes as explicit undefined values.

8.Why does includes(undefined) return true for [1, , 3]?

Because includes() uses behavior that treats missing array positions as undefined during the search.

9.Does reduce() execute its callback for holes?

No. It skips missing indexes.

10\. What happens when we use new Array(5)?

It creates an array with length five and five holes, not five explicit undefined elements.

11\. How can you check whether an array index is a hole?

Use \`index in array\` or \`Object.hasOwn(array, index)\` to check whether that indexed property exists.

12\. What does Object.keys() return for a sparse array?

It returns enumerable existing index keys, not keys for holes.

13\. How can you convert a sparse array into a dense array?

Use spread or Array.from(), both of which turn holes into explicit undefined values.

14\. How do sparse arrays affect React rendering?

map() skips holes, while spreading first converts them to undefined values. Rendering code must handle potentially missing values safely.

15\. Are sparse arrays recommended in production?

Usually not. They can cause surprising differences between array methods. Explicit values or separate data structures are often easier to reason about.

Hide all answers

## **9. Final interview takeaway**

Remember these distinctions:

| Behavior                   | Methods                                         |
| -------------------------- | ----------------------------------------------- |
| Skip holes                 | `forEach`, `map`, `filter`, `reduce`, `indexOf` |
| Visit holes as undefined   | `for...of`, `find`, `findIndex`, `includes`     |
| Convert holes to undefined | Spread, `Array.from()`                          |
| Preserve holes in result   | `map`, `slice`, `toReversed`                    |

**Most important interview point:** A hole is not the same as an explicit `undefined`. Knowing which JavaScript methods skip missing properties and which read them as `undefined` is essential for understanding sparse arrays.
  
