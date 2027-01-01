# Solution 3: Using async/await

### **Solution 3: Using async/await**

```javascript
const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function printNumbers() {
  for (let i = 1; i <= 10; i++) {
    console.log(i);

    if (i < 10) {
      await delay(1000);
    }
  }
}

printNumbers();
```

**Interview comparison:**

| Approach               | Explanation                                        |
| ---------------------- | -------------------------------------------------- |
| `setInterval`          | Repeats at a specified interval                    |
| Recursive `setTimeout` | Schedules the next execution after the current one |
| `async/await`          | Makes asynchronous sequential logic easier to read |

Note: These timers schedule callbacks; they do not guarantee execution at exactly one-second intervals.

