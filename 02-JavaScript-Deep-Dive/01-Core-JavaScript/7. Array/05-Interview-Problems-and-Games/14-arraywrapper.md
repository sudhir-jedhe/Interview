Create a class ArrayWrapper that accepts an array of integers in its constructor. This class should have two features:

When two instances of this class are added together with the + operator, the resulting value is the sum of all the elements in both arrays.

When the String() function is called on the instance, it will return a comma separated string surrounded by brackets. For example, [1,2,3].

Your solution is almost perfect! You correctly defined the class `ArrayWrapper` with the desired behavior for both the `+` operator and the `String()` function call. However, there's a slight issue regarding the `+` operator functionality, and the `valueOf` method's interaction with it.

### Key Observations

1. **`valueOf` Method**:
   The `valueOf` method works fine for summing the elements of the array when the object is used in arithmetic operations like `+`. This is because when JavaScript needs a primitive value for an object, it will call `valueOf` to obtain it.

2. **String Conversion**:
   The `toString` method works as expected, returning a string representation of the array in the desired format.

### The Issue

The key issue is that the `+` operator is not automatically summing the values of the two `ArrayWrapper` objects because of how JavaScript handles `+`. Specifically, when you perform `obj1 + obj2`, JavaScript calls `toString` (not `valueOf`) for both operands to convert them into strings, and then performs string concatenation.

<details><summary>Show Solution</summary>


To fix this, we need to ensure that when the `+` operator is used, it actually performs the sum by using `valueOf()`. JavaScript will use the `valueOf` method when performing arithmetic operations with objects, but since the `+` operator can trigger string conversion, we need to override `valueOf` correctly and use it when adding objects.

Here's the modified code:

```javascript
class ArrayWrapper {
    constructor(arr) {
        this.arr = arr;
    }

    // Override valueOf to return the sum of the array's elements.
    valueOf() {
        return this.arr.reduce((sum, num) => sum + num, 0);
    }

    // Override toString to return a comma-separated string surrounded by brackets.
    toString() {
        return `[${this.arr.join(',')}]`;
    }

    // Ensure the + operator uses the sum of elements
    [Symbol.toPrimitive](hint) {
        if (hint === 'number') {
            return this.valueOf();
        }
        return this.toString();
    }
}

// Example 1
const obj1 = new ArrayWrapper([1, 2]);
const obj2 = new ArrayWrapper([3, 4]);
console.log(obj1 + obj2); // Output: 10

// Example 2
const obj3 = new ArrayWrapper([23, 98, 42, 70]);
console.log(String(obj3)); // Output: "[23,98,42,70]"

// Example 3
const obj4 = new ArrayWrapper([]);
const obj5 = new ArrayWrapper([]);
console.log(obj4 + obj5); // Output: 0
```


</details>

### Explanation of Changes

1. **`[Symbol.toPrimitive]`**:
   - The `Symbol.toPrimitive` method is a special method in JavaScript that is called when JavaScript needs to convert an object to a primitive value (such as when performing `+` or other arithmetic operations).
   - By overriding this method with the `hint` parameter (which can be `'number'`, `'string'`, or `'default'`), we ensure that when the `+` operator is used, JavaScript gets the sum of the array's elements by invoking `valueOf()`.

2. **Behavior with `+` Operator**:
   - Now, when you add two `ArrayWrapper` instances, the `valueOf()` method is invoked, and the sum of both arrays' elements is returned.

<details><summary>Show Output</summary>


```javascript
10
"[23,98,42,70]"
0
```


</details>

### Conclusion

By overriding `[Symbol.toPrimitive]`, we ensure that the `+` operator correctly adds the values of the arrays, while still maintaining the desired behavior for `String()`. The solution now handles both the sum operation and the string conversion as required.

# **ArrayWrapper – JavaScript Interview Problem**

Your implementation is close, but there is one important JavaScript concept to correct: **the **`+`** operator uses the **`default`** primitive conversion hint, not the **`number`** hint.**

This means your current `Symbol.toPrimitive` implementation has a bug.

## **1. Correct implementation**

Recommended solution

```javascript
class ArrayWrapper {
    constructor(arr) {
        this.arr = arr;
    }

    valueOf() {
        return this.arr.reduce((sum, num) => sum + num, 0);
    }

    toString() {
        return `[${this.arr.join(",")}]`;
    }

    [Symbol.toPrimitive](hint) {
        if (hint === "string") {
            return this.toString();
        }

        // Handles both "number" and "default" hints
        return this.valueOf();
    }
}
```

### **Testing**

```javascript
const obj1 = new ArrayWrapper([1, 2]);
const obj2 = new ArrayWrapper([3, 4]);

console.log(obj1 + obj2);
// 10

const obj3 = new ArrayWrapper([23, 98, 42, 70]);

console.log(String(obj3));
// "[23,98,42,70]"

const obj4 = new ArrayWrapper([]);
const obj5 = new ArrayWrapper([]);

console.log(obj4 + obj5);
// 0
```

## **2. Why was your original implementation incorrect?**

Your original code:

```javascript
[Symbol.toPrimitive](hint) {
    if (hint === "number") {
        return this.valueOf();
    }

    return this.toString();
}
```

The problem is this condition:

```javascript
hint === "number"
```

When JavaScript evaluates:

```javascript
obj1 + obj2
```

The `+` operator requests primitive conversion using the **default hint**.

Therefore, your method effectively does:

```javascript
obj1[Symbol.toPrimitive]("default");
obj2[Symbol.toPrimitive]("default");
```

Your implementation returns strings for both objects, resulting in string concatenation instead of numeric addition.

For example, it would produce:

```javascript
"[1,2]" + "[3,4]"

// "[1,2][3,4]"
```

The corrected implementation handles the `"default"` hint as numeric conversion.

## **3. Understand JavaScript primitive conversion**

| Operation                 | Conversion hint |
| ------------------------- | --------------- |
| `String(obj)`             | `"string"`      |
| `Number(obj)`             | `"number"`      |
| `obj + anotherObj`        | `"default"`     |
| `obj * 2`                 | `"number"`      |
| Template literal `${obj}` | `"string"`      |

The important distinction:

- `Symbol.toPrimitive` has the highest priority when defined.
- Otherwise, JavaScript uses `valueOf()` and `toString()` according to the conversion hint.
- The `+` operator is special because it can perform either addition or string concatenation.

## **4. Alternative implementation without Symbol.toPrimitive**

You can also solve this problem using only `valueOf()` and `toString()`:

```javascript
class ArrayWrapper {
    constructor(arr) {
        this.arr = arr;
    }

    valueOf() {
        return this.arr.reduce((sum, num) => sum + num, 0);
    }

    toString() {
        return `[${this.arr.join(",")}]`;
    }
}
```

Why does this work?

For ordinary objects, the default primitive conversion hint uses `valueOf()` first.

Since `valueOf()` returns a number, JavaScript uses numeric addition.

`String(obj)` calls `toString()` through its string conversion process.

This is a simpler solution for this particular problem.

## **5. Advanced interview questions**

**Test your understanding**

10/10

1\. Why does JavaScript call Symbol.toPrimitive?

It provides explicit control over how an object converts into a primitive value.

2\. What are the three conversion hints?

string, number, and default.

3\. Which hint does the + operator use?

The default hint.

4\. What happens if Symbol.toPrimitive returns an object?

JavaScript throws a TypeError because the method must return a primitive.

5\. What is the difference between valueOf() and toString()?

valueOf() typically returns a primitive value representing the object; toString() returns a string representation.

6\. What happens when valueOf() returns an object?

JavaScript tries toString() for ordinary default or number conversion. If neither produces a primitive, it throws TypeError.

7\. What happens with obj \* 2?

JavaScript requests numeric conversion, so the number hint is used.

8\. Why does String(obj) return a bracketed string?

The string conversion hint causes the custom Symbol.toPrimitive implementation to call toString().

9\. Can two objects with custom primitive conversion be added?

Yes. Each object is converted to a primitive, then JavaScript chooses addition or concatenation based on the resulting primitive types.

10\. Does ArrayWrapper modify the original array?

No. The current implementation only reads its elements when calculating the sum or creating the string.

Hide all answers

## **6. Complexity analysis**

Let `n` be the number of elements in an ArrayWrapper instance.

| Operation     | Time     | Extra space    |
| ------------- | -------- | -------------- |
| Constructor   | O(1)     | O(1)           |
| `valueOf()`   | O(n)     | O(1)           |
| `toString()`  | O(n)     | O(n)           |
| `obj1 + obj2` | O(n + m) | O(1) auxiliary |

**Senior-level interview takeaway:** Understand the difference between `valueOf()`, `toString()`, and `Symbol.toPrimitive`. In particular, remember that `+` uses the `"default"` hint. This is the key concept being tested by this problem.
