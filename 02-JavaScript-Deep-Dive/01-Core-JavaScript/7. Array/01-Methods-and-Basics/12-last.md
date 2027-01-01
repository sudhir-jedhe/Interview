Your solution for **LeetCode #2619 – Array Prototype Last** is correct. There are a few important JavaScript edge cases worth adding to make the explanation interview-ready.

## **1. Problem statement**

Implement `Array.prototype.last()` so that:

- If the array is empty, return `-1`.
- Otherwise, return the last element.
- Do not modify the original array.
- Support any element type, including `null`, `undefined`, `false`, `0`, and objects.

## **2. Recommended implementation**

```javascript
Array.prototype.last = function () {
  if (this.length === 0) {
    return -1;
  }

  return this[this.length - 1];
};
```

**Complexity:**

- Time: O(1)
- Auxiliary space: O(1)
- Mutation: No

## **3. Important correction to your&#x20;**`at()`**&#x20;alternative**

You suggested:

```javascript
Array.prototype.last = function () {
  return this.at(-1) ?? -1;
};
```

This is not equivalent to the original implementation.

Consider:

```javascript
const arr = [1, undefined];

console.log(arr.last()); // undefined
```

But:

```javascript
console.log(arr.at(-1) ?? -1); // -1
```

The nullish coalescing operator replaces both `null` and `undefined` with `-1`, even when they are legitimate array elements.

A better implementation is:

```javascript
Array.prototype.last = function () {
  return this.length === 0 ? -1 : this.at(-1);
};
```

This preserves `null` and `undefined` when they are actual last elements.

## **4. Important edge cases**

```javascript
Array.prototype.last = function () {
  return this.length === 0 ? -1 : this[this.length - 1];
};

console.log([1, 2, 3].last()); // 3
console.log([].last()); // -1
console.log([0].last()); // 0
console.log([false].last()); // false
console.log([""].last()); // ""
console.log([null].last()); // null
console.log([undefined].last()); // undefined
console.log([{}].last()); // {}
console.log([[1, 2]].last()); // [1, 2]
```

## **5. Senior-level edge cases: Sparse arrays**

Remember your previous sparse-array questions.

```javascript
const arr = new Array(3);

console.log(arr.length); // 3
console.log(arr.last()); // undefined
console.log(2 in arr); // false
```

Why does it return `undefined` instead of `-1`?

Because the array is not empty. Its length is `3`, even though its last index is a hole.

This is an important distinction:

| Array            | Length | `.last()` |
| ---------------- | ------ | --------- |
| `[]`             | 0      | -1        |
| `[1, 2, 3]`      | 3      | 3         |
| `[1, undefined]` | 2      | undefined |
| `[1, ,]`         | 2      | undefined |
| `new Array(3)`   | 3      | undefined |

## **6. Why should you avoid&#x20;**`pop()`**?**

```javascript
const arr = [10, 20, 30];

console.log(arr.pop()); // 30
console.log(arr); // [10, 20]
```

`pop()` modifies the original array, so it does not satisfy the non-mutating requirement.

Your copy-based approach works:

```javascript
Array.prototype.last = function () {
  return this.length ? [...this].pop() : -1;
};
```

However, it takes O(n) time and O(n) additional space, making it less efficient than direct indexing.

## **7. More interview follow-up questions**

Try predicting the output.

**Question 1:**

```javascript
const arr = [1, 2, 3];

console.log(arr.last());
console.log(Array.prototype.last.call("hello"));
```

**Question 2:**

```javascript
const arr = new Array(3);

console.log(arr.last());
console.log(arr.at(-1));
console.log(arr.includes(undefined));
```

**Question 3:**

```javascript
const arr = [1, undefined];

console.log(arr.last());
console.log(arr.at(-1) ?? -1);
console.log(arr.at(-1) || -1);
```

**Question 4:**

```javascript
const arr = [10, 20, 30];

const result = arr.last();

console.log(result);
console.log(arr);
```

**Question 5:**

Implement `Array.prototype.first()` with the same requirements, returning `-1` only when the array is empty.

**Final interview takeaway:** For this problem, checking `this.length === 0` is essential. Never use truthiness or nullish coalescing to determine whether the array is empty, because `undefined`, `null`, `0`, and `false` can all be legitimate array elements.
