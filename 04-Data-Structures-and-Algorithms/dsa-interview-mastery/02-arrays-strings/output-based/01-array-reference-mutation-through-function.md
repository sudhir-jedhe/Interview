# What's the Output? — Array Passed by Reference

```js
function addItem(list, item) {
  list.push(item);
  return list;
}

const original = [1, 2, 3];
const result = addItem(original, 4);

console.log(original === result);
console.log(original);
```

**Answer:**

```
true
[1, 2, 3, 4]
```

**Why:** Arrays are reference types in JS. `list` inside `addItem` isn't a copy of `original` — it's a reference to the _same_ array object in memory. `list.push(item)` mutates that shared array directly, so `original` reflects the change even though `addItem` never explicitly reassigns `original`. Returning `list` at the end simply returns the same reference back out, which is why `original === result` is `true` — they're the identical object, not two equal-but-distinct arrays. This is a very common source of bugs when a function is assumed to be "pure" (non-mutating) but actually mutates its input as a side effect.

Correct — all outputs are right

Your explanation is accurate. One important senior-level clarification: **JavaScript passes arguments by value, including object references.** It does not technically pass arrays by reference.

## **1. Output**

```javascript
function addItem(list, item) {
  list.push(item);
  return list;
}

const original = [1, 2, 3];
const result = addItem(original, 4);

console.log(original === result); // true
console.log(original); // [1, 2, 3, 4]
```

## **2. How memory references work**

**original**

# **Reference A**

**Same array object**

# **[1, 2, 3, 4]**

**list**

**result**

All three variables refer to the same array object after the function call.

## **3. Important interview follow-ups**

**Q1. What if we reassign&#x20;**`list`**&#x20;instead of mutating it?**

```javascript
function addItem(list, item) {
  list = [...list, item];
  return list;
}

const original = [1, 2, 3];
const result = addItem(original, 4);

console.log(original); // [1, 2, 3]
console.log(result); // [1, 2, 3, 4]
console.log(original === result); // false
```

Why? The local parameter `list` now points to a new array. The caller's `original` variable is unchanged.

**Q2. What if we mutate a nested object?**

```javascript
function updateUser(user) {
  user.address.city = "Mumbai";
}

const original = {
  name: "Alex",
  address: {
    city: "Pune",
  },
};

updateUser(original);

console.log(original.address.city);
// "Mumbai"
```

The nested object is shared, so the mutation is visible to the caller.

**Q3. How do you prevent accidental mutation?**

Return a new array:

```javascript
function addItem(list, item) {
  return [...list, item];
}
```

Or freeze the input during development when appropriate:

```javascript
const original = Object.freeze([1, 2, 3]);

// original.push(4); // TypeError in strict mode
```

Remember that freezing is shallow.

## **4. Test your understanding**

**Quick knowledge check**

0/3 answered

**1. What is the output?**

const a = [1, 2];\
const b = a;\
b.push(3);\
console.log(a === b);

true

false

undefined

**2. What is the output?**

const a = [1, 2];\
let b = a;\
b = [...b, 3];\
console.log(a);

[1, 2, 3]

[1, 2]

Error

**3. What is the output?**

function update(obj) {\
&#x20; obj.value = 20;\
&#x20; obj = { value: 30 };\
}\
const data = { value: 10 };\
update(data);\
console.log(data.value);

10

20

30

**Interview takeaway:** JavaScript uses pass-by-value semantics. For objects and arrays, the copied argument value is a reference to the same object. That is why mutations are shared, but parameter reassignment is not.
