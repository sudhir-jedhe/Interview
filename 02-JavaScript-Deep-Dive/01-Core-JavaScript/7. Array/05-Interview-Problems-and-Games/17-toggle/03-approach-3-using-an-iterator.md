# Approach 3: Using an iterator

### **Approach 3: Using an iterator**

JavaScript generators provide another way to maintain iteration state.

```javascript
function* toggle(arr) {
    if (!Array.isArray(arr) || arr.length === 0) {
        throw new Error("Array cannot be empty.");
    }

    let index = 0;

    while (true) {
        yield arr[index];
        index = (index + 1) % arr.length;
    }
}

const iterator = toggle(["A", "B", "C"]);

console.log(iterator.next().value); // A
console.log(iterator.next().value); // B
console.log(iterator.next().value); // C
console.log(iterator.next().value); // A
```

**When useful:** When you want to integrate cyclic values with JavaScript's iterator protocol.

