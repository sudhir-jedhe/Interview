# Method 1: Using the Iterator Protocol Directly

### Method 1: Using the Iterator Protocol Directly

```javascript
const range = {
  from: 1,
  to: 3,
  [Symbol.iterator]() {
    let current = this.from;
    let last = this.to;
    return {
      next() {
        if (current <= last) {
          return { value: current++, done: false };
        }
        return { done: true };
      }
    };
  }
};

for (const num of range) {
  console.log(num); 
}
// Output: 1, 2, 3

```

