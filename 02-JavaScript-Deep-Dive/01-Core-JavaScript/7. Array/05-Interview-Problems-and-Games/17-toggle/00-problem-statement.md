The `toggle` function you've created is designed to return a function that cycles through the values in a given array in a cyclic manner. Each time the returned function is called, it returns the next element in the array, and when it reaches the end of the array, it starts from the beginning again.

### How the function works

1. **Input validation**: It first checks if the input is a non-empty array. If not, an error is thrown.
2. **Index tracking**: It keeps track of the current index (starting from 0).
3. **Cyclic behavior**: Each time the returned function is invoked, it:
   - Retrieves the current value from the array using the `currentIndex`.
   - Increments the index and uses the modulo operator `%` to ensure that once the index reaches the end of the array, it wraps back to the start.

### Code Example

```javascript
function toggle(inputArray) {
    if (!Array.isArray(inputArray) || inputArray.length === 0) {
        throw new Error('Input must be a non-empty array.');
    }
  
    let currentIndex = 0;
  
    return function () {
        const currentValue = inputArray[currentIndex];
        currentIndex = (currentIndex + 1) % inputArray.length;
        return currentValue;
    };
}
  
// Example usage:
const myToggle = toggle(['Option A', 'Option B', 'Option C']);
  
console.log(myToggle());  // Output: 'Option A'
console.log(myToggle());  // Output: 'Option B'
console.log(myToggle());  // Output: 'Option C'
console.log(myToggle());  // Output: 'Option A'
console.log(myToggle());  // Output: 'Option B'
```

<details><summary>Show Output</summary>


```javascript
'Option A'
'Option B'
'Option C'
'Option A'
'Option B'
```


</details>

### Explanation

- The function `myToggle` is created by invoking the `toggle` function with the array `['Option A', 'Option B', 'Option C']`.
- Each time `myToggle()` is called:
  - The first call returns `'Option A'` (at index 0).
  - The second call returns `'Option B'` (at index 1).
  - The third call returns `'Option C'` (at index 2).
  - After that, it loops back to `'Option A'`, as the modulo operation ensures the index wraps around.

### Practical Use Cases

- **Cycling through choices**: This can be used in scenarios where you need to toggle between several options or modes, such as in a game for switching between different levels or states.
- **UI Components**: It can also be helpful in creating cyclic navigation buttons in a UI (e.g., "Next" and "Previous" buttons that cycle through a list of items).
  
Let me know if you'd like further explanations or improvements!

# `toggle.md`** — Cyclic Toggle Function in JavaScript**

Your implementation is **correct** for cycling through a non-empty array. It uses a **closure** to preserve `currentIndex` between function calls.

This is a useful JavaScript interview problem because it tests closures, modulo arithmetic, state management, input validation, and functional programming.

## **1. Recommended implementation**

```javascript
function toggle(inputArray) {
    if (!Array.isArray(inputArray) || inputArray.length === 0) {
        throw new Error("Input must be a non-empty array.");
    }

    let currentIndex = 0;

    return function () {
        const value = inputArray[currentIndex];

        currentIndex = (currentIndex + 1) % inputArray.length;

        return value;
    };
}

const nextOption = toggle(["Option A", "Option B", "Option C"]);

console.log(nextOption()); // Option A
console.log(nextOption()); // Option B
console.log(nextOption()); // Option C
console.log(nextOption()); // Option A
console.log(nextOption()); // Option B
```

### **How the closure works**

- `currentIndex` is declared inside `toggle()`.
- The returned function retains access to that variable even after `toggle()` finishes.
- Each invocation reads the current element and advances the index.
- `% inputArray.length` wraps the index back to zero.

For example:

| Call | Index before | Returned value | Index after |
| ---- | ------------ | -------------- | ----------- |
| 1    | 0            | Option A       | 1           |
| 2    | 1            | Option B       | 2           |
| 3    | 2            | Option C       | 0           |
| 4    | 0            | Option A       | 1           |
| 5    | 1            | Option B       | 2           |

## **2. Alternative approaches**

