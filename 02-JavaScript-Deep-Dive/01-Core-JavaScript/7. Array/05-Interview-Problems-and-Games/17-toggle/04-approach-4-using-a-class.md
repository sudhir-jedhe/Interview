# Approach 4: Using a class

### **Approach 4: Using a class**

A class is useful when the toggle needs additional operations, such as reset, previous, or current.

```javascript
class Toggle {
    constructor(arr) {
        if (!Array.isArray(arr) || arr.length === 0) {
            throw new Error("Array cannot be empty.");
        }

        this.arr = arr;
        this.index = 0;
    }

    next() {
        const value = this.arr[this.index];
        this.index = (this.index + 1) % this.arr.length;
        return value;
    }

    reset() {
        this.index = 0;
    }
}

const toggle = new Toggle(["A", "B", "C"]);

console.log(toggle.next());  // A
console.log(toggle.next());  // B

toggle.reset();

console.log(toggle.next());  // A
```

**When useful:** When state management becomes more complex than a single closure.

## **3. Important edge cases and improvements**

Your original implementation works, but there are a few details worth discussing in a senior-level interview.

### **A. Empty array**

```javascript
toggle([]); // Throws an error
```

Correctly handled by your validation.

### **B. Single-element array**

```javascript
const next = toggle(["A"]);

console.log(next()); // A
console.log(next()); // A
console.log(next()); // A
```

The index always wraps back to zero.

### **C. Array containing **`undefined`

```javascript
const next = toggle(["A", undefined, "C"]);

console.log(next()); // A
console.log(next()); // undefined
console.log(next()); // C
```

This is valid. Do not use a truthiness check to determine whether an array element exists.

### **D. Array mutation after creating the toggle**

Consider:

```javascript
const options = ["A", "B", "C"];
const next = toggle(options);

options.push("D");
```

Your original implementation uses the array's current length on every invocation, so it will include `"D"`.

If you want a fixed set of options, make a shallow copy:

```javascript
function toggle(arr) {
    if (!Array.isArray(arr) || arr.length === 0) {
        throw new Error("Input must be a non-empty array.");
    }

    const items = [...arr];
    let index = 0;

    return () => {
        const value = items[index];
        index = (index + 1) % items.length;
        return value;
    };
}
```

This protects the toggle from changes to the original array's structure. It does not deep-copy objects inside the array.

### **E. Multiple independent toggle instances**

```javascript
const first = toggle(["A", "B", "C"]);
const second = toggle(["A", "B", "C"]);

console.log(first());  // A
console.log(first());  // B

console.log(second()); // A
```

Each call to `toggle()` creates a separate closure with its own index.

## **4. Real-world React scenario**

**Scenario:** You are building a product gallery. A user clicks a Next button to view the next product image. After the last image, navigation should return to the first image.

A React implementation:

```javascript
import { useState } from "react";

function ProductGallery({ images }) {
    const [index, setIndex] = useState(0);

    if (!images || images.length === 0) {
        return <p>No images available.</p>;
    }

    const nextImage = () => {
        setIndex(current => (current + 1) % images.length);
    };

    const previousImage = () => {
        setIndex(current =>
            (current - 1 + images.length) % images.length
        );
    };

    return (
        <div>
            <img src={images[index]} alt="Product" />

            <button onClick={previousImage}>Previous</button>
            <button onClick={nextImage}>Next</button>

            <p>
                Image {index + 1} of {images.length}
            </p>
        </div>
    );
}
```

**Senior-level point:** Use the functional state updater (`current => ...`) so rapid clicks calculate from the latest queued state rather than a potentially stale render value.

## **5. Complexity analysis**

| Approach                    | Time per call | Auxiliary space |
| --------------------------- | ------------- | --------------- |
| Closure + modulo            | O(1)          | O(1)            |
| Closure + conditional reset | O(1)          | O(1)            |
| Generator                   | O(1)          | O(1)            |
| Class                       | O(1)          | O(1)            |

These figures exclude the input array. Copying the input array adds O(n) initialization time and O(n) space.

## **6. Senior JavaScript interview questions**

Try answering these before revealing the answers.

**Interview practice**

15/15 revealed

1.What JavaScript concept makes this implementation work?

A closure. The returned function retains access to \`currentIndex\` even after the outer \`toggle()\` function has completed.

2.Why is \`currentIndex\` declared with \`let\`?

Because its value changes after every invocation. A \`const\` binding cannot be reassigned.

3.Why do we use the modulo operator?

It wraps the index back to zero when it reaches the array length: \`(index + 1) % length\`.

4.What happens when two toggle instances are created?

Each instance has an independent closure and maintains its own index.

5.What is the time complexity of each invocation?

O(1), because retrieving an array element and updating the index are constant-time operations.

6.What happens if the input array contains only one element?

The same element is returned every time because the index always resets to zero.

7.What happens if the input array is empty?

The recommended implementation throws an error before returning the function, preventing modulo-by-zero behavior.

8.What is the difference between a closure and a global variable here?

A closure keeps the index private to each toggle instance. A global variable could be shared and modified by unrelated code.

9.What happens if the original array is modified after creating the toggle?

In the original implementation, the closure references the same array, so changes to its elements and length can affect subsequent calls. Copy the array if a fixed snapshot is required.

10\. Can we implement this using a generator?

Yes. A generator can use \`yield\` inside an infinite loop and preserve its execution state between \`.next()\` calls.

11\. How would you implement previous navigation?

Use \`index = (index - 1 + length) % length\`. Adding the length prevents a negative remainder for valid indices.

12\. How would you reset the toggle?

Return an object with \`next()\` and \`reset()\` methods, or use a class with a reset method.

13\. Is this implementation safe for sparse arrays?

It does not throw, but accessing an empty slot returns \`undefined\`. If sparse arrays are invalid for the use case, validate the elements.

14\. How would you use this pattern in React?

Use \`useState\` for the current index and a functional updater such as \`setIndex(i => (i + 1) % items.length)\`. This integrates the state change with React rendering.

15\. Is this technically a toggle function?

It is more precisely a cyclic iterator or cyclic selector. A conventional toggle usually switches between two states, such as \`true\` and \`false\`. The name can be retained if the requirement defines it this way.

Hide all answers

## **7. Final interview takeaway**

If an interviewer asks you to implement a cyclic toggle function, explain:

1. Use a closure to preserve the current index.
2. Return the current element.
3. Increment the index.
4. Use modulo to wrap around to the beginning.
5. Validate the input array.

**Recommended approach:** Closure + modulo. It is simple, efficient, and demonstrates a strong understanding of JavaScript closures and state management.
