### **Approach 4: Generator**

```javascript
function* range(n) {
    for (let i = 0; i < n; i++) {
        yield i;
    }
}

console.log([...range(5)]);
// [0, 1, 2, 3, 4]
```

The generator is lazy until consumed. It does not create the entire array unless you use something like `[...range(5)]`.

**Recommendation:** Use `Array.from()` for straightforward initialization, loops for complex logic, and generators when lazy iteration is useful.

## **6. Conditional initialization: Fibonacci sequence**

Your `initializeArrayWhile()` example is an interesting functional approach.

A simpler implementation is:

```javascript
function fibonacciUntil(limit) {
    const result = [];

    let a = 1;
    let b = 1;

    while (a < limit) {
        result.push(a);

        [a, b] = [b, a + b];
    }

    return result;
}

console.log(fibonacciUntil(10));
// [1, 1, 2, 3, 5, 8]
```

**Complexity:**

- Time: O(k), where k is the number of generated elements.
- Space: O(k) for the returned array.

### **Alternative: Generator-based Fibonacci**

```javascript
function* fibonacciUntil(limit) {
    let a = 1;
    let b = 1;

    while (a < limit) {
        yield a;

        [a, b] = [b, a + b];
    }
}

console.log([...fibonacciUntil(10)]);
// [1, 1, 2, 3, 5, 8]
```

This allows consumers to stop early without generating the remaining sequence.

## **7. Unfold: Functional sequence generation**

Your `unfold()` example uses a seed to generate successive values.

A clearer implementation:

```javascript
function unfold(fn, seed) {
    const result = [];
    let current = seed;

    while (true) {
        const next = fn(current);

        if (next === null) {
            break;
        }

        result.push(next.value);
        current = next.seed;
    }

    return result;
}
```

Usage:

```javascript
const result = unfold(
    n => n > 50
        ? null
        : { value: -n, seed: n + 10 },
    10
);

console.log(result);
// [-10, -20, -30, -40, -50]
```

Here:

- `value` is the item to add to the output.
- `seed` is the input for the next iteration.
- `null` indicates completion.

Unlike a normal `map()`, unfold generates values based on the previous state.

## **8. Lazy initialization using generators**

A generator produces values only when requested.

```javascript
function* generateArray(n) {
    for (let i = 0; i < n; i++) {
        yield i;
    }
}

const generator = generateArray(5);

console.log(generator.next());
// { value: 0, done: false }

console.log(generator.next());
// { value: 1, done: false }
```

Convert it into an array:

```javascript
const result = [...generateArray(5)];

console.log(result);
// [0, 1, 2, 3, 4]
```

**Important distinction:**

| Array                  | Generator                              |
| ---------------------- | -------------------------------------- |
| Eager evaluation       | Lazy evaluation                        |
| Stores all values      | Produces values on demand              |
| Supports random access | Sequential consumption                 |
| Useful for collections | Useful for large or infinite sequences |

# **9. Real-world React interview scenarios**

### **Scenario 1: Initialize a grid of 100 cells**

```javascript
const cells = Array.from(
    { length: 100 },
    (_, index) => ({
        id: index,
        value: "",
        isSelected: false
    })
);
```

Each cell has a separate object reference.

### **Scenario 2: Initialize a 2D matrix**

```javascript
function createMatrix(rows, cols, initialValue = 0) {
    return Array.from(
        { length: rows },
        () => Array(cols).fill(initialValue)
    );
}

console.log(createMatrix(3, 3));
```

Output:

```javascript
[
    [0, 0, 0],
    [0, 0, 0],
    [0, 0, 0]
]
```

Notice that each row is independently created.

Avoid:

```javascript
const matrix = Array(3).fill(Array(3).fill(0));
```

All three rows reference the same inner array.

### **Scenario 3: Initialize React form fields dynamically**

```javascript
const fields = ["name", "email", "phone"];

const initialValues = Object.fromEntries(
    fields.map(field => [field, ""])
);

const [formData, setFormData] = useState(initialValues);
```

Output:

```javascript
{
    name: "",
    email: "",
    phone: ""
}
```

### **Scenario 4: Initialize checkbox selections**

```javascript
const [selected, setSelected] = useState(
    () => Array.from({ length: 5 }, () => false)
);
```

Update one checkbox immutably:

```javascript
function toggleCheckbox(index) {
    setSelected(previous =>
        previous.map((value, i) =>
            i === index ? !value : value
        )
    );
}
```

# **10. Advanced interview questions**

**Interview practice**

10/10 revealed

1\. What is the difference between Array(5) and Array.from({ length: 5 })?

Array(5) creates five empty slots. Array.from creates five actual elements containing undefined.

2\. Why does map() not work directly on Array(5)?

Because map skips empty slots, so its callback is never invoked.

3\. What is the difference between fill() and Array.from()?

fill() assigns the same value to every position. Array.from() can invoke a mapping function separately for each position.

4\. Why is Array(3).fill({}) dangerous?

Every position stores the same object reference. Mutating one object is visible through all positions.

5\. How do you initialize a 2D array without shared references?

Use Array.from({length: rows}, () => Array(cols).fill(0)).

6\. How do you create an array of indexes from 0 to n-1?

Array.from({length: n}, (\_, i) => i), or a loop/generator.

7\. What is lazy initialization?

Values are generated only when requested rather than constructing the entire collection immediately.

8\. What is the difference between a generator and an array?

An array stores all values and supports indexing; a generator produces values sequentially on demand.

9\. How would you generate Fibonacci numbers until a condition is met?

Use a loop or generator while maintaining the previous two values.

10\. When would you choose a generator over Array.from()?

When the sequence is large, potentially infinite, or should be consumed incrementally.

Hide all answers

## **Final interview cheat sheet**

| Requirement                       | Best approach                            |
| --------------------------------- | ---------------------------------------- |
| Create array of undefined         | `Array.from({ length: n })`              |
| Create array of indexes           | `Array.from({ length: n }, (_, i) => i)` |
| Fill with same primitive          | `new Array(n).fill(0)`                   |
| Create separate objects           | `Array.from({ length: n }, () => ({}))`  |
| Create 2D matrix                  | Nested `Array.from()`                    |
| Generate conditional sequence     | `while` loop                             |
| Generate lazy sequence            | Generator                                |
| Generate state-dependent sequence | Loop or `unfold()`                       |

**Most important senior interview concept:** Understand sparse arrays, object reference sharing, eager versus lazy generation, and immutable initialization in React.
