# Method 3: Using async/await and Promises

### Method 3: Using `async/await` and Promises

```javascript
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function countdown() {
  for (let i = 10; i >= 1; i--) {
    await sleep(1000);
    console.log(i);
  }
}

countdown();

```
