# **6. How do you measure the duration of asynchronous operations?**

<details><summary>Show Answer</summary>


We can measure the duration of asynchronous operations using Node.js's built-in `perf_hooks` module.

The most useful API for measuring elapsed time is:

```javascript
performance.now()
```

It provides a high-resolution timestamp in milliseconds.


</details>

### **Example 1: Measure API execution time**

```javascript
const {
  performance
} = require("node:perf_hooks");

async function fetchUser() {
  const startTime = performance.now();

  try {
    const response = await fetch(
      "https://jsonplaceholder.typicode.com/users/1"
    );

    const user = await response.json();

    return user;

  } finally {
    const endTime = performance.now();

    console.log(
      `Execution time: ${(endTime - startTime).toFixed(2)} ms`
    );
  }
}

fetchUser().catch(console.error);
```

Here, we measure the complete elapsed time, including waiting for the HTTP response and parsing the JSON.

### **Example 2: Create a reusable function to measure async operations**

Instead of writing timing logic repeatedly, we can create a reusable utility.

```javascript
const {
  performance
} = require("node:perf_hooks");

async function measureExecutionTime(name, operation) {
  const startTime = performance.now();

  try {
    return await operation();
  } finally {
    const duration = performance.now() - startTime;

    console.log(`${name}: ${duration.toFixed(2)} ms`);
  }
}
```

Usage:

```javascript
async function getAccountDetails() {
  return measureExecutionTime(
    "Get Account Details",
    async () => {
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/users/1"
      );

      if (!response.ok) {
        throw new Error("API request failed");
      }

      return response.json();
    }
  );
}

getAccountDetails();
```

### **Example 3: Using performance marks and measures**

Node.js also supports `performance.mark()` and `performance.measure()`.

```javascript
const {
  performance,
  PerformanceObserver
} = require("node:perf_hooks");

const observer = new PerformanceObserver((list) => {
  for (const entry of list.getEntries()) {
    console.log(
      `${entry.name}: ${entry.duration.toFixed(2)} ms`
    );
  }
});

observer.observe({
  entryTypes: ["measure"]
});

async function processPayment() {
  performance.mark("payment-start");

  await new Promise((resolve) => {
    setTimeout(resolve, 500);
  });

  performance.mark("payment-end");

  performance.measure(
    "Payment Processing",
    "payment-start",
    "payment-end"
  );

  performance.clearMarks();
  performance.clearMeasures();
}

processPayment();
```

### **Real-world banking scenario**

Suppose an account dashboard calls three services:

- Customer profile API.
- Account balance API.
- Transaction history API.

We can measure each operation separately and also measure the total dashboard duration.

```javascript
async function getDashboard(userId) {
  const start = performance.now();

  const [
    profile,
    balance,
    transactions
  ] = await Promise.all([
    measureExecutionTime(
      "Profile API",
      () => getProfile(userId)
    ),
    measureExecutionTime(
      "Balance API",
      () => getBalance(userId)
    ),
    measureExecutionTime(
      "Transactions API",
      () => getTransactions(userId)
    )
  ]);

  console.log(
    "Dashboard total:",
    (performance.now() - start).toFixed(2),
    "ms"
  );

  return {
    profile,
    balance,
    transactions
  };
}
```

### **Important distinction**

When operations execute concurrently, their individual durations overlap.

For example:

| Operation        | Duration                           |
| ---------------- | ---------------------------------- |
| Profile API      | 300 ms                             |
| Balance API      | 500 ms                             |
| Transactions API | 700 ms                             |
| Dashboard total  | Approximately 700 ms plus overhead |

The total duration is not necessarily the sum of all individual durations.

**Senior-level interview answer:**

I use `performance.now()` from `node:perf_hooks` to measure elapsed time for asynchronous operations. I generally wrap operations in `try/finally` so that timing is recorded even when they fail. For larger applications, I use performance marks, structured logs and distributed tracing to identify slow services and bottlenecks.

Reference: [Node.js Performance Hooks documentation](https://nodejs.org/api/perf_hooks.html?utm_source=chatgpt.com).

