These seven topics cover the **JavaScript Promise and Async/Await concepts** that are important for a Senior React Developer interview.

I recommend learning them in this order, with practical coding examples and output-based interview questions.

## **JavaScript Promise – Interview Preparation Roadmap**

| #   | Topic            | What you should understand                                                              |
| --- | ---------------- | --------------------------------------------------------------------------------------- |
| 1   | Promise basics   | What is a Promise? Pending, fulfilled, rejected states; creating and consuming promises |
| 2   | Promise chaining | `.then()`, returning values, returning promises, chaining multiple API calls            |
| 3   | Error handling   | `.catch()`, `.finally()`, error propagation, handling errors in a chain                 |
| 4   | Promise API      | `Promise.all()`, `Promise.allSettled()`, `Promise.race()`, `Promise.any()`              |
| 5   | Promisification  | Converting callback-based functions into Promise-based functions                        |
| 6   | Microtask queue  | Event loop, call stack, microtasks vs macrotasks, execution order                       |
| 7   | Async/Await      | `async`, `await`, try/catch, sequential vs parallel API calls                           |

## **Practical examples you should be able to explain**

1. Fetch user details, then fetch that user's transactions using Promise chaining.
2. Call three independent banking APIs using `Promise.all()`.
3. Handle one failed API without losing successful API responses using `Promise.allSettled()`.
4. Implement an API timeout using `Promise.race()`.
5. Convert a callback-based function into a Promise.
6. Explain the output of code involving `setTimeout`, Promise and `console.log`.
7. Compare `async/await` with `.then()` chaining.
8. Handle API errors using `try/catch/finally`.
9. Explain why `await` inside a loop can make API calls slower.
10. Execute multiple API calls in parallel using `Promise.all()`.

## **Let's start with interview questions**

**Choose a topic to practise**

**1. What is a Promise in JavaScript, and what are its three states?**

Promise basics

**2. What is the difference between returning a value and returning a Promise inside .then()?**

Promise chaining

**3. How does error propagation work in a Promise chain?**

Error handling

**4. What is the difference between Promise.all() and Promise.allSettled()?**

Promise API

**5. How would you convert a callback-based function into a Promise?**

Promisification

**6. Why do Promise callbacks execute before setTimeout callbacks?**

Microtasks

**7. What is the difference between sequential and parallel execution using async/await?**

Async/await

Start this topic

**My recommendation:** Master Promise chaining, error handling, Promise APIs and microtasks first. These are especially important for senior-level JavaScript interviews and output-based coding rounds.

# **JavaScript Promise – In-depth Interview Preparation**

**Interview question: What is a Promise in JavaScript, and what are its three states?**

A Promise is one of the most important JavaScript concepts for handling asynchronous operations. It is particularly useful when working with REST APIs, database operations, authentication, payment processing and other operations that don't complete immediately.

Let's understand it from a Senior React Developer perspective using a banking application.

## **1. What is a Promise?**

A **Promise is a JavaScript object that represents the eventual completion or failure of an asynchronous operation.**

In simple words:

Imagine a user opens a banking dashboard and requests their account balance.

1. React sends an API request to the backend.
2. The backend processes the request.
3. The backend returns the account balance.
4. React displays the balance.

The API response doesn't arrive immediately. A Promise represents the operation while JavaScript continues executing other work.

A Promise can be in one of three states:

## **Three states of a Promise**

**1. Pending**

Initial state

The asynchronous operation is still in progress. It hasn't succeeded or failed.

**2. Fulfilled**

Success

The operation completed successfully. The Promise has a result value.

**3. Rejected**

Failure

The operation failed. The Promise has a rejection reason, usually an Error.

A Promise starts as pending and settles into either fulfilled or rejected. Once settled, its state cannot change.

Important interview point:

- Pending → Fulfilled: possible.
- Pending → Rejected: possible.
- Fulfilled → Rejected: impossible.
- Rejected → Fulfilled: impossible.

Once a Promise is settled, it cannot change its state again.

## **2. How do you create a Promise?**

JavaScript provides a built-in `Promise` constructor.

Syntax:

```javascript
const promise = new Promise((resolve, reject) => {
  // Asynchronous operation

  if (success) {
    resolve("Operation successful");
  } else {
    reject(new Error("Operation failed"));
  }
});
```

Two important functions:

| Function    | Purpose                           |
| ----------- | --------------------------------- |
| `resolve()` | Fulfills the Promise with a value |
| `reject()`  | Rejects the Promise with a reason |

## **3. Real-world banking application example**

**Scenario:** A customer opens their banking dashboard and requests their account balance.

Let's simulate an API request.

```javascript
const getAccountBalance = () => {
  return new Promise((resolve, reject) => {

    console.log("Fetching account balance...");

    setTimeout(() => {

      const success = true;

      if (success) {
        resolve({
          accountNumber: "XXXX1234",
          balance: 75000,
          currency: "INR"
        });
      } else {
        reject(new Error("Unable to fetch balance"));
      }

    }, 2000);
  });
};
```

Consume the Promise:

```javascript
getAccountBalance()
  .then((response) => {
    console.log("Account Details:", response);
  })
  .catch((error) => {
    console.log("Error:", error.message);
  })
  .finally(() => {
    console.log("API request completed");
  });
```

### **Execution flow**

1. **Promise created**

   `getAccountBalance()` returns a Promise in the pending state.
2. **API operation is in progress**

   The simulated 2-second timer is running.
3. **Promise fulfilled or rejected**

   `resolve()` or `reject()` is called depending on the result.
4. **Promise handler executes**

   `.then()` handles success; `.catch()` handles failure.
5. **Finally executes**

   `.finally()` executes after the Promise settles, regardless of success or failure.

Expected output when `success = true`:

```plaintext
Fetching account balance...

Account Details: {
  accountNumber: "XXXX1234",
  balance: 75000,
  currency: "INR"
}

API request completed
```

Notice that the Promise doesn't block JavaScript for two seconds. Other JavaScript work can continue while the timer is pending.

## **4. How does a Promise work internally?**

Consider this example:

```javascript
console.log("1. Start");

const balancePromise = new Promise((resolve, reject) => {
  console.log("2. Promise executor");

  resolve("Balance received");
});

console.log("3. After Promise");

balancePromise.then((result) => {
  console.log("4.", result);
});

console.log("5. End");
```

<details><summary>Show Output</summary>


```plaintext
1. Start
2. Promise executor
3. After Promise
5. End
4. Balance received
```

Why?

There are two important execution rules:

1. The Promise constructor's executor function runs synchronously.
2. The `.then()` callback runs asynchronously through the microtask queue, even if the Promise is already fulfilled.

This is a very common senior JavaScript interview question.


</details>

## **5. Using Promise in a React banking dashboard**

Consider a React component that displays a customer's account balance.

```javascript
import { useEffect, useState } from "react";

function AccountBalance() {
  const [balance, setBalance] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchBalance = async () => {
      try {
        const response = await fetch("/api/accounts/balance");

        if (!response.ok) {
          throw new Error("Failed to fetch account balance");
        }

        const data = await response.json();

        setBalance(data.balance);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchBalance();
  }, []);

  if (loading) return <p>Loading account balance...</p>;

  if (error) return <p>{error}</p>;

  return <h2>Balance: ₹{balance}</h2>;
}

export default AccountBalance;
```

**What is happening here?**

| Code              | Purpose                                                               |
| ----------------- | --------------------------------------------------------------------- |
| `fetch()`         | Returns a Promise                                                     |
| `await`           | Waits for the Promise to settle before continuing this async function |
| `response.json()` | Returns another Promise                                               |
| `setBalance()`    | Updates React state after successful response parsing                 |
| `catch`           | Handles rejected Promises and thrown errors                           |
| `finally`         | Stops the loading indicator                                           |

Senior-level observation: `fetch()` does not automatically reject for HTTP errors such as 400 or 500. That's why we check `response.ok`.

Also, in production, consider cancelling or ignoring stale requests when a component unmounts or the user changes accounts.

## **6. Common mistakes in Promise handling**

**Mistake 1: Thinking the Promise constructor is asynchronous**

```javascript
const promise = new Promise((resolve) => {
  console.log("Inside Promise");
  resolve("Done");
});

console.log("Outside Promise");
```

Output:

```plaintext
Inside Promise
Outside Promise
```

The executor runs immediately.

**Mistake 2: Thinking a Promise can change its state after fulfillment**

```javascript
const promise = new Promise((resolve, reject) => {
  resolve("Success");
  reject("Failure");
});

promise.then(console.log);
```

Output:

```plaintext
Success
```

The first settlement wins. The later `reject()` has no effect.

**Mistake 3: Assuming an API error always rejects a fetch Promise**

```javascript
fetch("/api/accounts")
  .then((response) => {
    console.log(response.status);
  });
```

Even an HTTP 500 response normally fulfills the fetch Promise. You must check `response.ok`.

**Mistake 4: Forgetting to return a Promise**

```javascript
getUser()
  .then((user) => {
    getTransactions(user.id);
  })
  .then((transactions) => {
    console.log(transactions);
  });
```

Here, the second `.then()` does not wait for `getTransactions()` because the first callback doesn't return it.

Correct version:

```javascript
getUser()
  .then((user) => {
    return getTransactions(user.id);
  })
  .then((transactions) => {
    console.log(transactions);
  });
```

This is a Promise chaining issue, but it is essential to understand Promise basics.

## **7. Senior-level concepts to remember**

| Concept          | Interview explanation                                            |
| ---------------- | ---------------------------------------------------------------- |
| Settled Promise  | A Promise that is fulfilled or rejected                          |
| Immutable state  | A settled Promise cannot change its outcome                      |
| Executor         | Function passed to `new Promise()`, executed synchronously       |
| Resolve          | Fulfills the Promise, or adopts another Promise's eventual state |
| Reject           | Rejects the Promise                                              |
| `.then()`        | Registers fulfillment and optionally rejection handlers          |
| `.catch()`       | Handles rejection                                                |
| `.finally()`     | Runs after settlement                                            |
| Promise chaining | Each `.then()` returns a new Promise                             |

One subtle distinction: calling `resolve()` with another Promise does not necessarily fulfill the outer Promise immediately. It adopts that Promise's eventual outcome.

For example:

```javascript
const promise = new Promise((resolve) => {
  resolve(Promise.resolve("Banking data"));
});

promise.then(console.log);
```

Output:

```plaintext
Banking data
```

## **8. Interview-ready answer (how to explain verbally)**

A Promise in JavaScript is an object that represents the eventual result of an asynchronous operation.

For example, in a banking application, when a customer requests their account balance, the API request takes some time to complete. Instead of blocking the application, JavaScript returns a Promise representing that operation.

A Promise has three states:

1. Pending – The operation is still in progress.
2. Fulfilled – The operation completed successfully and returned a result.
3. Rejected – The operation failed and returned an error.

We create a Promise using the Promise constructor, which accepts an executor function with two callbacks: resolve and reject.

We use `.then()` to handle successful results, `.catch()` to handle errors and `.finally()` for cleanup operations.

In React applications, I commonly use Promises through fetch or Axios with async/await to handle API requests, loading states, successful responses and errors.

## **9. Senior React Developer – Follow-up interview questions**

Try answering these without looking at the explanations.

Test your understanding
8/8 revealed

1. Can a Promise move from fulfilled to rejected?
ANSWER
No. A Promise can settle only once. Its first settlement determines its outcome.

2. Is the Promise executor synchronous or asynchronous?
ANSWER
Synchronous. The executor runs immediately when the Promise is constructed.

3. Does .then() execute synchronously if the Promise is already resolved?
ANSWER
No. Its callback is scheduled as a microtask.

4. What happens if you call resolve() twice?
ANSWER
Only the first settlement takes effect. Later resolve or reject calls are ignored.

5. What is the difference between resolve(value) and return value inside .then()?
ANSWER
resolve(value) settles the Promise being constructed. Returning a value inside .then() fulfills the new Promise returned by then().

6. Does fetch reject when the server returns HTTP 404?
ANSWER
No, not normally. Check response.ok and throw an error yourself.

7. Can we create a Promise without using new Promise()?
ANSWER
Yes. APIs such as fetch, Promise.resolve(), Promise.reject() and async functions return Promises.

8. Can a Promise be cancelled?
ANSWER
A native Promise has no built-in cancellation method. The underlying operation may support cancellation, such as fetch with AbortController.

Reset answers

## **10. Coding exercise**

Predict the output before running this code:

```javascript
console.log("A");

const promise = new Promise((resolve, reject) => {
  console.log("B");

  resolve("C");

  console.log("D");
});

promise.then((result) => {
  console.log(result);
});

console.log("E");
```

**What is the correct output?**

A → B → C → D → E

A → B → D → E → C

A → E → B → D → C

B → A → D → C → E

Check answer

**Next topic in your learning sequence:** Promise chaining — how to execute dependent banking API calls, return Promises from `.then()`, and handle multiple asynchronous operations.

# **JavaScript Promise Chaining – Senior React Developer Interview**

**Interview topic:** How do you execute dependent banking API calls, return Promises from `.then()`, and handle multiple asynchronous operations?

Promise chaining allows us to execute multiple asynchronous operations in a specific sequence, where the result of one operation can be passed to the next operation.

This is particularly useful in banking applications where one API depends on the response of another API.

## **1. What is Promise chaining?**

Promise chaining means connecting multiple `.then()` methods so that asynchronous operations execute in sequence.

Basic syntax:

```javascript
getData()
  .then((response) => {
    return processData(response);
  })
  .then((result) => {
    return saveData(result);
  })
  .then((finalResult) => {
    console.log(finalResult);
  })
  .catch((error) => {
    console.log(error);
  });
```

**Important rule:** Every `.then()` returns a new Promise.

- If you return a normal value, the next `.then()` receives that value.
- If you return a Promise, the next `.then()` waits for it to settle.
- If you throw an error or return a rejected Promise, control moves to the next rejection handler.

## **2. Real-world banking example: Fetch customer details and transactions**

**Scenario:**

A customer logs into a banking dashboard.

You need to:

1. Fetch customer profile.
2. Get the customer ID from the profile.
3. Fetch their bank accounts.
4. Get the account ID from the accounts response.
5. Fetch transactions for that account.
6. Display the transactions.

**API execution flow**

**API 1: Get customer profile**

GET /api/customer/profile

Returns customerId

**API 2: Get bank accounts**

GET /api/accounts?customerId=123

Returns accountId

**API 3: Get transactions**

GET /api/transactions?accountId=456

Returns transaction list

**Display transactions in React**

These API calls are dependent because the second API requires the customer ID returned by the first, and the third requires the account ID returned by the second.

## **3. Implement Promise chaining with JavaScript**

Let's create three API functions.

```javascript
function getCustomerProfile() {
  return fetch("/api/customer/profile")
    .then((response) => {
      if (!response.ok) {
        throw new Error("Customer profile API failed");
      }
      return response.json();
    });
}

function getBankAccounts(customerId) {
  return fetch(`/api/accounts?customerId=${customerId}`)
    .then((response) => {
      if (!response.ok) {
        throw new Error("Accounts API failed");
      }
      return response.json();
    });
}

function getTransactions(accountId) {
  return fetch(`/api/transactions?accountId=${accountId}`)
    .then((response) => {
      if (!response.ok) {
        throw new Error("Transactions API failed");
      }
      return response.json();
    });
}
```

Now connect them using Promise chaining:

```javascript
getCustomerProfile()

  .then((customer) => {
    console.log("Customer:", customer);

    return getBankAccounts(customer.id);
  })

  .then((accounts) => {
    console.log("Accounts:", accounts);

    const accountId = accounts[0].id;

    return getTransactions(accountId);
  })

  .then((transactions) => {
    console.log("Transactions:", transactions);
  })

  .catch((error) => {
    console.error("Banking API error:", error.message);
  })

  .finally(() => {
    console.log("Banking dashboard API flow completed");
  });
```

### **Execution flow**

Suppose the API responses are:

**API 1 – Customer profile**

```javascript
{
  id: 123,
  name: "John"
}
```

**API 2 – Bank accounts**

```javascript
[
  {
    id: 456,
    accountType: "Savings",
    balance: 75000
  }
]
```

**API 3 – Transactions**

```javascript
[
  { id: 1, amount: 5000, type: "Credit" },
  { id: 2, amount: 2000, type: "Debit" }
]
```

Expected console output:

```plaintext
Customer: { id: 123, name: "John" }

Accounts: [
  { id: 456, accountType: "Savings", balance: 75000 }
]

Transactions: [
  { id: 1, amount: 5000, type: "Credit" },
  { id: 2, amount: 2000, type: "Debit" }
]

Banking dashboard API flow completed
```

**Important:** API 2 starts only after API 1 completes successfully. API 3 starts only after API 2 completes successfully.

## **4. Why is returning a Promise important inside **`.then()`**?**

This is one of the most frequently asked Promise interview questions.

Consider this incorrect code:

```javascript
getCustomerProfile()

  .then((customer) => {
    getBankAccounts(customer.id);
  })

  .then((accounts) => {
    console.log("Accounts:", accounts);
  });
```

What's the problem?

The first `.then()` doesn't return `getBankAccounts()`.

Therefore, its returned Promise fulfills with `undefined`, and the next `.then()` receives `undefined`.

The accounts request may still execute, but the chain does not wait for it.

Incorrect

**Without return**

```javascript
.then((customer) => {
  getBankAccounts(customer.id);
})
```

The next handler receives undefined and doesn't wait for the accounts request.

Correct

**With return**

```javascript
.then((customer) => {
  return getBankAccounts(customer.id);
})
```

The chain adopts the returned Promise's outcome and waits before executing the next handler.

### **What happens internally?**

When you write:

```javascript
.then((customer) => {
  return getBankAccounts(customer.id);
})
```

JavaScript:

1. Executes the callback.
2. Gets the Promise returned by `getBankAccounts()`.
3. Makes the Promise returned by `.then()` adopt its eventual state.
4. Executes the next `.then()` with the resolved accounts data.

This is called **Promise resolution or Promise adoption**.

## **5. What if multiple API calls are independent?**

Now consider another banking dashboard scenario.

You need to fetch:

- Account balance.
- Credit card details.
- Investment portfolio.
- Recent notifications.

These four APIs do not depend on one another.

Should you call them one by one?

You could, but it would unnecessarily increase the total waiting time.

Instead, use `Promise.all()`.

```javascript
const dashboardData = Promise.all([
  getAccountBalance(),
  getCreditCardDetails(),
  getInvestmentPortfolio(),
  getNotifications()
]);

dashboardData
  .then(([balance, cards, investments, notifications]) => {

    console.log("Balance:", balance);
    console.log("Cards:", cards);
    console.log("Investments:", investments);
    console.log("Notifications:", notifications);

  })
  .catch((error) => {
    console.error("Dashboard API failed:", error);
  });
```

### **Execution flow**

**Independent APIs execute concurrently**

**API 1**

Account balance

**API 2**

Credit cards

**API 3**

Investments

**API 4**

Notifications

**Promise.all()**

Waits for all four successful results.

**Render complete dashboard**

If all four APIs take approximately 2 seconds and are genuinely independent, the overall waiting time is approximately 2 seconds rather than 8 seconds.

This is concurrent execution, not necessarily simultaneous execution on separate CPU threads.

### **Important Promise API comparison**

| Method                 | Behaviour                                                      |
| ---------------------- | -------------------------------------------------------------- |
| `Promise.all()`        | Fulfills when all fulfill; rejects when any input rejects      |
| `Promise.allSettled()` | Waits for all to settle and returns every outcome              |
| `Promise.race()`       | Settles with the first input to settle                         |
| `Promise.any()`        | Fulfills with the first fulfilled input; rejects if all reject |

For a banking dashboard, `Promise.allSettled()` can be useful when individual widgets should work independently.

Example:

```javascript
Promise.allSettled([
  getAccountBalance(),
  getCreditCardDetails(),
  getInvestmentPortfolio()
])
.then((results) => {

  results.forEach((result, index) => {

    if (result.status === "fulfilled") {
      console.log("API success:", result.value);
    } else {
      console.log("API failed:", result.reason);
    }

  });

});
```

If the investment API fails, the account balance and credit card results are still available.

## **6. Combining dependent and independent API calls**

This is a more realistic senior-level scenario.

**Requirement:** First fetch the customer's profile. Then, using the customer ID, fetch their accounts. After receiving the accounts, fetch transactions and account statements independently for the selected account.

```javascript
getCustomerProfile()

  .then((customer) => {

    return getBankAccounts(customer.id);

  })

  .then((accounts) => {

    const accountId = accounts[0].id;

    return Promise.all([
      getTransactions(accountId),
      getAccountStatements(accountId)
    ]);

  })

  .then(([transactions, statements]) => {

    console.log("Transactions:", transactions);
    console.log("Statements:", statements);

  })

  .catch((error) => {

    console.error("Banking dashboard error:", error);

  });
```

This combines two concepts:

- Sequential execution for dependent APIs.
- Parallel execution for independent APIs.

This is a strong example to explain in a senior React interview.

## **7. How would you implement this in React?**

Suppose your banking dashboard needs customer profile, accounts and transactions.

```javascript
import { useEffect, useState } from "react";

function BankingDashboard() {
  const [dashboard, setDashboard] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function loadDashboard() {
      try {
        // API 1: Fetch customer
        const customerResponse = await fetch(
          "/api/customer/profile",
          { signal: controller.signal }
        );

        if (!customerResponse.ok) {
          throw new Error("Customer API failed");
        }

        const customer = await customerResponse.json();

        // API 2: Fetch accounts
        const accountsResponse = await fetch(
          `/api/accounts?customerId=${customer.id}`,
          { signal: controller.signal }
        );

        if (!accountsResponse.ok) {
          throw new Error("Accounts API failed");
        }

        const accounts = await accountsResponse.json();

        if (!accounts.length) {
          setDashboard({ customer, accounts, transactions: [] });
          return;
        }

        const accountId = accounts[0].id;

        // API 3 and 4: Independent requests
        const [transactionsResponse, statementsResponse] =
          await Promise.all([
            fetch(`/api/transactions?accountId=${accountId}`, {
              signal: controller.signal
            }),
            fetch(`/api/statements?accountId=${accountId}`, {
              signal: controller.signal
            })
          ]);

        if (!transactionsResponse.ok || !statementsResponse.ok) {
          throw new Error("Dashboard details API failed");
        }

        const [transactions, statements] = await Promise.all([
          transactionsResponse.json(),
          statementsResponse.json()
        ]);

        setDashboard({
          customer,
          accounts,
          transactions,
          statements
        });

      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadDashboard();

    return () => controller.abort();

  }, []);

  if (loading) return <p>Loading dashboard...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div>
      <h2>Welcome {dashboard.customer.name}</h2>
      <h3>Accounts: {dashboard.accounts.length}</h3>
      <h3>Transactions: {dashboard.transactions.length}</h3>
      <h3>Statements: {dashboard.statements.length}</h3>
    </div>
  );
}

export default BankingDashboard;
```

**Senior-level points demonstrated:**

- Dependent APIs use sequential `await`.
- Independent APIs use `Promise.all()`.
- HTTP errors are checked using `response.ok`.
- `AbortController` prevents unnecessary requests after cleanup.
- Loading and error states are managed separately.
- Empty account responses are handled safely.

In production, also consider extracting this logic into a custom hook or API service rather than keeping all request logic inside the component.

## **8. Common mistakes in Promise chaining**

| Mistake                                                    | Correct approach                                  |
| ---------------------------------------------------------- | ------------------------------------------------- |
| Forgetting `return` inside `.then()`                       | Return the Promise                                |
| Using `Promise.all()` for dependent APIs                   | Use sequential chaining                           |
| Using sequential calls for independent APIs                | Use `Promise.all()`                               |
| Not handling rejected Promises                             | Add `.catch()` or use `try/catch`                 |
| Assuming `Promise.all()` cancels other requests on failure | Use `AbortController` if cancellation is required |
| Assuming `Promise.all()` results follow completion order   | Results follow input order                        |
| Assuming `Promise.allSettled()` rejects if one API fails   | It fulfills with individual outcome objects       |

One important distinction: `Promise.all()` rejecting early does not cancel the other requests. They may continue running.

## **9. Senior-level follow-up interview questions**

Try answering these questions in your own words.

**Follow-up practice**

0/7

**1. What happens if you forget to return a Promise inside .then()?**

Show answer

**2. Can we return a Promise from another Promise's .then()?**

Show answer

**3. What is the difference between Promise.all() and sequential Promise chaining?**

Show answer

**4. If one API fails inside Promise.all(), what happens to the other APIs?**

Show answer

**5. How do you handle three APIs where two are independent and one depends on another?**

Show answer

**6. How do you prevent stale API responses from updating React state?**

Show answer

**7. Can we use Promise.all() when one API is optional?**

Show answer

## **10. Interview-ready answer**

In my React applications, I use Promise chaining when multiple API calls depend on each other's responses.

For example, in a banking dashboard, I may first call the customer profile API to get the customer ID. Then I use that ID to fetch the customer's bank accounts. After getting the account ID, I fetch the transaction details.

I use `.then()` to handle each response and return the next Promise so that the chain waits for the dependent API call to complete.

For independent API calls, such as fetching account balance, credit card details and investments, I prefer Promise.all() to execute them concurrently and reduce overall waiting time.

I also handle errors using `.catch()` or async/await with try/catch, and manage loading states using finally or React state.

This approach helps me organize asynchronous operations, avoid unnecessary sequential API calls and make the application more responsive.

## **11. Practical coding challenge**

**Scenario:** You have three APIs:

```javascript
getCustomer();       // Returns customer ID
getAccounts(id);     // Returns account list
getTransactions(id); // Returns transaction list
```

Write code that:

1. Calls `getCustomer()` first.
2. Uses its ID to call `getAccounts()`.
3. Uses the first account ID to call `getTransactions()`.
4. Handles errors using `.catch()`.
5. Prints `"Completed"` using `.finally()`.

**Write your Promise chain**

Review my answer Show hint

**Next topic:** Promise error handling — `.catch()`, error propagation, throwing errors, retry mechanisms and handling failures in banking API workflows.

# **JavaScript Promise Error Handling – Senior React Developer Interview**

**Interview question:** How do you handle errors in JavaScript Promises using `.catch()`, error propagation, `throw`, and retry mechanisms?

In real-world applications, especially banking applications, API failures are unavoidable.

For example:

- Customer profile API returns HTTP 500.
- Account balance API times out.
- Transaction history API returns unauthorized (401).
- Payment API fails due to a network issue.
- A backend returns an invalid response.
- An API returns incomplete or unexpected data.

As a Senior React Developer, you should know how to handle these failures without crashing the application or showing incorrect financial information.

Let's learn each concept with practical examples.

## **1. What is Promise error handling?**

Promise error handling is the mechanism used to catch and manage errors that occur during asynchronous operations.

JavaScript provides three commonly used methods:

| Method       | Purpose                                                 |
| ------------ | ------------------------------------------------------- |
| `.then()`    | Handles successful Promise fulfillment                  |
| `.catch()`   | Handles Promise rejection or errors thrown in the chain |
| `.finally()` | Executes cleanup logic regardless of success or failure |

Basic syntax:

```javascript
fetch("/api/account/balance")
  .then((response) => {
    return response.json();
  })
  .then((data) => {
    console.log("Balance:", data);
  })
  .catch((error) => {
    console.error("API Error:", error.message);
  })
  .finally(() => {
    console.log("Request completed");
  });
```

Important: `fetch()` does not automatically reject when the server responds with HTTP 400 or 500. We need to check `response.ok`.

## **2. How does **`.catch()`** work?**

`.catch()` handles a rejected Promise.

Example:

```javascript
const getAccountBalance = () => {
  return new Promise((resolve, reject) => {
    const success = false;

    if (success) {
      resolve(75000);
    } else {
      reject(new Error("Unable to fetch account balance"));
    }
  });
};

getAccountBalance()
  .then((balance) => {
    console.log("Balance:", balance);
  })
  .catch((error) => {
    console.log("Error:", error.message);
  });
```

Output:

```plaintext
Error: Unable to fetch account balance
```

Because `success` is false, the Promise is rejected, so `.then()` is skipped and `.catch()` executes.

### **Multiple **`.then()`** handlers with one **`.catch()`

Consider this example:

```javascript
getCustomer()
  .then((customer) => {
    console.log("Customer:", customer);
    return getAccounts(customer.id);
  })
  .then((accounts) => {
    console.log("Accounts:", accounts);
    return getTransactions(accounts[0].id);
  })
  .then((transactions) => {
    console.log("Transactions:", transactions);
  })
  .catch((error) => {
    console.error("Banking workflow failed:", error.message);
  });
```

If any operation rejects, the chain skips the remaining fulfillment handlers and moves to `.catch()`.

**Error propagation flow**

**getCustomer()**

**getAccounts()**

**getTransactions() fails**

**.catch() handles the error**

This behavior is called **error propagation**.

## **3. What is error propagation in Promise chaining?**

Error propagation means an error moves through the Promise chain until a rejection handler handles it.

Consider:

```javascript
Promise.resolve("Customer loaded")

  .then((result) => {
    console.log(result);

    throw new Error("Accounts API failed");
  })

  .then((result) => {
    console.log("Second then:", result);
  })

  .then((result) => {
    console.log("Third then:", result);
  })

  .catch((error) => {
    console.log("Caught:", error.message);
  });
```

Output:

```plaintext
Customer loaded
Caught: Accounts API failed
```

Why?

1. First `.then()` executes successfully.
2. `throw new Error()` rejects the Promise returned by that `.then()`.
3. The following fulfillment handlers are skipped.
4. `.catch()` handles the rejection.

**Senior-level point:** A `throw` inside a `.then()` callback is automatically converted into a rejected Promise.

## **4. How does error propagation work with multiple **`.catch()`** handlers?**

This is a very common interview question.

```javascript
Promise.reject(new Error("API failed"))

  .catch((error) => {
    console.log("First catch:", error.message);

    throw new Error("Something went wrong");
  })

  .catch((error) => {
    console.log("Second catch:", error.message);
  })

  .then(() => {
    console.log("Success");
  });
```

Output:

```plaintext
First catch: API failed
Second catch: Something went wrong
Success
```

Why does `Success` execute?

Because the second `.catch()` handles the error and returns normally. That makes the Promise returned by `.catch()` fulfilled with `undefined`.

Important distinction:

- If `.catch()` handles an error and returns a normal value, the chain recovers.
- If `.catch()` throws another error, the chain remains rejected.
- If `.catch()` returns a rejected Promise, the chain remains rejected.

## **5. Difference between handling an error and rethrowing an error**

Suppose your banking application has three API calls:

1. Fetch customer details.
2. Fetch account details.
3. Fetch transactions.

You want to handle the account API error locally, but you also want the overall dashboard to know that something went wrong.

You can use `catch()` and `throw`.

### **Example: Catch and rethrow**

```javascript
getCustomer()

  .then((customer) => {
    return getAccounts(customer.id);
  })

  .catch((error) => {
    console.log("Account fetching failed:", error.message);

    throw error; // Pass error to the next catch
  })

  .then((accounts) => {
    return getTransactions(accounts[0].id);
  })

  .catch((error) => {
    console.log("Dashboard error:", error.message);
  });
```

Here, the first `.catch()` logs the error and rethrows it.

The second `.catch()` handles the propagated error.

**Important:** If you don't rethrow the error, the Promise chain recovers and the next `.then()` can execute with `undefined`.

### **When should you use each approach?**

| Situation                              | Approach                  |
| -------------------------------------- | ------------------------- |
| Log error and continue with a fallback | Catch and return fallback |
| Log error and stop the workflow        | Catch and rethrow         |
| Handle one optional API independently  | Local catch with fallback |
| Handle overall application failure     | Central catch             |
| Release loading indicators             | Finally                   |

Example of fallback:

```javascript
getNotifications()
  .catch((error) => {
    console.error("Notifications unavailable:", error);

    return []; // Continue with empty notifications
  })
  .then((notifications) => {
    console.log("Notifications:", notifications);
  });
```

This is useful because notification failure shouldn't necessarily prevent a banking dashboard from displaying account balances.

## **6. How do you handle different types of API errors?**

In a banking application, not every error should be handled in the same way.

| HTTP status | Meaning               | Recommended handling                                           |
| ----------- | --------------------- | -------------------------------------------------------------- |
| 400         | Bad Request           | Show validation or request error                               |
| 401         | Unauthorized          | Handle session expiration or re-authentication                 |
| 403         | Forbidden             | Show access denied                                             |
| 404         | Resource not found    | Show appropriate empty/not-found state                         |
| 408         | Request Timeout       | Consider retrying safe requests                                |
| 429         | Too Many Requests     | Respect Retry-After and apply backoff                          |
| 500         | Internal Server Error | Show generic error; consider limited retry for safe operations |
| 503         | Service Unavailable   | Consider retry with backoff                                    |

### **Create a reusable API error handler**

```javascript
async function apiRequest(url, options = {}) {
  const response = await fetch(url, options);

  if (!response.ok) {
    const error = new Error(
      `API failed with status ${response.status}`
    );

    error.status = response.status;
    throw error;
  }

  return response.json();
}
```

Usage:

```javascript
apiRequest("/api/accounts/balance")
  .then((data) => {
    console.log("Balance:", data.balance);
  })
  .catch((error) => {
    if (error.status === 401) {
      console.log("Session expired");
    } else if (error.status === 403) {
      console.log("Access denied");
    } else if (error.status >= 500) {
      console.log("Banking service temporarily unavailable");
    } else {
      console.log("Request failed:", error.message);
    }
  });
```

For production, also handle network failures, invalid JSON responses, empty responses such as HTTP 204, and cancellation. Avoid exposing internal server messages to customers.

## **7. What is a retry mechanism in JavaScript?**

A retry mechanism means attempting an asynchronous operation again when it fails, usually because the failure may be temporary.

**Real-world scenario:**

A customer opens their banking dashboard. The account balance API fails because the banking service is temporarily unavailable.

Instead of immediately showing an error, we can retry the request a limited number of times.

For example:

- First attempt: Failed.
- Second attempt: Failed.
- Third attempt: Successful.
- Display the account balance.

### **Implement a reusable retry function**

```javascript
function retryPromise(
  apiFunction,
  retries = 3,
  delay = 1000
) {
  return apiFunction().catch((error) => {

    if (retries === 0) {
      throw error;
    }

    console.log("Retrying API request...");

    return new Promise((resolve) => {
      setTimeout(resolve, delay);
    }).then(() => {
      return retryPromise(
        apiFunction,
        retries - 1,
        delay * 2
      );
    });

  });
}
```

Usage:

```javascript
function getAccountBalance() {
  return fetch("/api/accounts/balance")
    .then((response) => {
      if (!response.ok) {
        throw new Error("Balance API failed");
      }

      return response.json();
    });
}

retryPromise(getAccountBalance, 3, 1000)
  .then((data) => {
    console.log("Balance:", data.balance);
  })
  .catch((error) => {
    console.error("All retry attempts failed:", error.message);
  });
```

### **How does this retry function work?**

**Exponential backoff execution**

1. **First attempt**

   Request immediately.
2. **First retry**

   Wait 1 second.
3. **Second retry**

   Wait 2 seconds.
4. **Third retry**

   Wait 4 seconds.
5. **Final result**

   Return successful data or reject after exhausting retries.

This technique is called **exponential backoff**.

The delay increases after each failed attempt to avoid putting additional pressure on an already struggling server.

### **Senior-level improvement: Add jitter**

If thousands of banking users retry at exactly the same time, they can overload the server again.

Jitter introduces a random variation into the retry delay.

```javascript
const baseDelay = 1000;
const maxDelay = 10000;

const delay = Math.min(
  maxDelay,
  baseDelay * Math.pow(2, attempt)
);

const jitteredDelay = Math.random() * delay;
```

In production, also consider:

- Retry only transient failures.
- Respect the server's `Retry-After` header for HTTP 429 or 503 when provided.
- Set a maximum retry count and overall timeout.
- Avoid retrying requests after user cancellation.
- Avoid retrying non-idempotent operations without appropriate safeguards.

**Critical banking example:** Never blindly retry a money transfer or payment request. The first request may have succeeded on the server even if the response was lost. Use a server-supported idempotency key and check transaction status before retrying.

## **8. How do you handle Promise errors in React?**

Consider a transaction history component.

```javascript
import { useEffect, useState } from "react";

function Transactions() {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function fetchTransactions() {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          "/api/transactions",
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error("Unable to load transactions");
        }

        const data = await response.json();

        setTransactions(data);

      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message);
        }

      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchTransactions();

    return () => controller.abort();

  }, []);

  if (loading) return <p>Loading transactions...</p>;

  if (error) {
    return (
      <div>
        <p>{error}</p>
        <button onClick={() => window.location.reload()}>
          Reload
        </button>
      </div>
    );
  }

  if (transactions.length === 0) {
    return <p>No transactions available.</p>;
  }

  return (
    <div>
      <h2>Transaction History</h2>

      {transactions.map((transaction) => (
        <div key={transaction.id}>
          {transaction.type}: ₹{transaction.amount}
        </div>
      ))}
    </div>
  );
}

export default Transactions;
```

For a production application, I would generally implement retry and manual refetch through a reusable API service or data-fetching library rather than reloading the whole page.

Also remember:

- Promise `.catch()` handles asynchronous Promise failures.
- React Error Boundaries handle rendering errors and errors in lifecycle methods.
- Error Boundaries do not automatically catch rejected Promises from event handlers or asynchronous operations.

## **9. Advanced scenario: One API fails, but the dashboard should continue**

**Requirement:** Your dashboard has three independent widgets:

- Account balance.
- Investments.
- Recent transactions.

If the investment API fails, the account balance and transaction widgets should still display.

Use `Promise.allSettled()`.

```javascript
Promise.allSettled([
  getAccountBalance(),
  getInvestments(),
  getTransactions()
])
.then(([balanceResult, investmentResult, transactionResult]) => {

  if (balanceResult.status === "fulfilled") {
    console.log("Balance:", balanceResult.value);
  } else {
    console.log("Balance unavailable");
  }

  if (investmentResult.status === "fulfilled") {
    console.log("Investments:", investmentResult.value);
  } else {
    console.log("Investments unavailable");
  }

  if (transactionResult.status === "fulfilled") {
    console.log("Transactions:", transactionResult.value);
  } else {
    console.log("Transactions unavailable");
  }

});
```

Why is this better than `Promise.all()` here?

Because `Promise.all()` rejects the aggregate as soon as one input rejects, whereas `Promise.allSettled()` gives you the outcome of every operation.

For independently rendered dashboard widgets, this often provides a better user experience.

## **10. Common mistakes in Promise error handling**

| Mistake                                             | Better approach                                    |
| --------------------------------------------------- | -------------------------------------------------- |
| Forgetting `.catch()`                               | Handle rejected Promises                           |
| Catching an error but not rethrowing when necessary | Rethrow to propagate failure                       |
| Retrying every HTTP error                           | Retry only appropriate transient failures          |
| Retrying payments blindly                           | Use idempotency keys and transaction-status checks |
| Using `Promise.all()` for optional APIs             | Consider `Promise.allSettled()`                    |
| Showing technical server errors to customers        | Display safe, user-friendly messages               |
| Ignoring loading cleanup                            | Use `.finally()`                                   |
| Ignoring request cancellation                       | Use `AbortController`                              |
| Using Error Boundaries for API errors               | Handle API errors with Promise rejection handlers  |

## **11. Senior-level interview questions**

Try answering these questions yourself.

**Senior interview practice**

8/8 answered

**1. What happens if an error occurs inside the second .then() of a Promise chain?**

The Promise returned by that .then() becomes rejected. Subsequent fulfillment handlers are skipped until a rejection handler catches the error.

**2. What is the difference between catch and finally?**

catch handles rejection and can recover from it. finally performs cleanup and normally preserves the original fulfillment value or rejection reason.

**3. Can we have multiple catch blocks in a Promise chain?**

Yes. Each catch handles rejections reaching that point. A catch can recover or throw another error.

**4. How do you retry an API request three times?**

Use a reusable retry function with a bounded attempt count, exponential backoff and jitter, and retry only transient failures.

**5. Should you retry a POST payment API request?**

Not blindly. Use an idempotency key supported by the backend and verify transaction status to avoid duplicate payments.

**6. What is the difference between Promise.all() and Promise.allSettled() for error handling?**

Promise.all rejects when an input rejects. Promise.allSettled waits for all inputs to settle and returns each result or rejection.

**7. Does React Error Boundary catch Promise rejections?**

Not ordinary asynchronous rejections from event handlers or effects. Handle those with try/catch or .catch().

**8. How do you prevent an API retry after a component unmounts?**

Use AbortController and ensure retry delays and subsequent attempts respect the abort signal.

## **12. Interview-ready answer**

In my React applications, I handle asynchronous errors using Promise catch handlers or async/await with try/catch.

For example, in a banking dashboard, if the account balance API fails, I catch the error and display an appropriate error message instead of allowing the component to fail.

I also understand error propagation in Promise chaining. If an error occurs in one of the then handlers, it propagates to the nearest catch handler. If I handle an error locally but still want the parent workflow to know about it, I rethrow the error.

For temporary API failures, I can implement a retry mechanism using exponential backoff, with a maximum retry count and jitter.

I don't retry every error. For example, I handle 401 and 403 differently from temporary server failures. For payment operations, I use backend-supported idempotency keys to prevent duplicate transactions.

For dashboards with independent APIs, I use Promise.allSettled when individual widgets should continue working even if another API fails.

Finally, I manage loading states, request cancellation and user-friendly error messages to provide a reliable user experience.

## **13. Practical coding challenge**

**Banking scenario:**

You are implementing a fund-transfer feature.

The API workflow is:

1. Validate the customer account.
2. Check the available balance.
3. Initiate the transfer.
4. If the transfer API fails temporarily, retry a maximum of two times.
5. If all attempts fail, show an error.
6. Always stop the loading indicator.

**Question:** How would you implement this using Promise chaining, `.catch()`, `throw`, and `.finally()`?

Try writing the solution. I can review it as a senior React interviewer, identify mistakes and provide an improved production-style implementation.

**Next topic in your JavaScript roadmap:** Promise API — `Promise.all()`, `Promise.allSettled()`, `Promise.race()` and `Promise.any()`, including real-world banking scenarios and output-based interview questions.

# **JavaScript Promise API – Senior React Developer Interview**

**Interview topic:** `Promise.all()`, `Promise.allSettled()`, `Promise.race()` and `Promise.any()`.

These four Promise methods are frequently asked in senior JavaScript and React interviews.

As a Senior React Developer, you should know:

- When to use each Promise method.
- How they behave when one API fails.
- Whether they wait for all API calls or return early.
- How to handle dependent and independent API calls.
- How to prevent unnecessary requests and duplicate banking transactions.

Let's use real-world banking dashboard scenarios.

## **1. Promise API – Quick comparison**

| Method                 | What it does                                              | When it is useful                           |
| ---------------------- | --------------------------------------------------------- | ------------------------------------------- |
| `Promise.all()`        | Fulfills when all fulfill; rejects on the first rejection | All dashboard APIs are required             |
| `Promise.allSettled()` | Waits for every Promise to settle                         | Independent dashboard widgets               |
| `Promise.race()`       | Settles with the first Promise to settle                  | Timeouts, fastest response                  |
| `Promise.any()`        | Fulfills with the first fulfilled Promise                 | Multiple read replicas or service endpoints |

**Understand the difference visually**

**Promise.all()**

API 1 ✓

API 2 ✓

API 3 ✓

All must fulfill for the combined Promise to fulfill.

**Promise.allSettled()**

API 1 ✓

API 2 ✕

API 3 ✓

Returns every result, whether fulfilled or rejected.

**Promise.race()**

API 1 first

API 2

API 3

The first Promise to settle determines the result.

**Promise.any()**

API 1 ✕

API 2 first success

API 3

The first successful Promise determines the result.

## **2. Promise.all() – Execute multiple APIs concurrently**

**Interview question:** How do you call multiple independent APIs simultaneously and wait until all API responses are available?

### **Real-world banking scenario**

Your banking dashboard needs four API responses:

1. Account balance.
2. Credit card details.
3. Investment portfolio.
4. Recent transactions.

All four APIs are independent.

You can execute them using `Promise.all()`.

### **Example**

```javascript
const accountAPI = fetch("/api/account");
const cardAPI = fetch("/api/cards");
const investmentAPI = fetch("/api/investments");
const transactionAPI = fetch("/api/transactions");

Promise.all([
  accountAPI,
  cardAPI,
  investmentAPI,
  transactionAPI
])
.then(async ([account, cards, investments, transactions]) => {

  const [accountData, cardData, investmentData, transactionData] =
    await Promise.all([
      account.json(),
      cards.json(),
      investments.json(),
      transactions.json()
    ]);

  console.log("Account:", accountData);
  console.log("Cards:", cardData);
  console.log("Investments:", investmentData);
  console.log("Transactions:", transactionData);

})
.catch((error) => {
  console.error("Dashboard loading failed:", error);
});
```

For production, check `response.ok` on each response before parsing JSON. `fetch()` does not reject automatically for HTTP 4xx or 5xx responses.

### **How does Promise.all() work?**

Suppose:

| API          | Response time |
| ------------ | ------------- |
| Account      | 1 second      |
| Cards        | 2 seconds     |
| Investments  | 3 seconds     |
| Transactions | 2 seconds     |

All requests start concurrently.

**Illustrative execution timeline**

Each bar represents the time an API takes to complete.

Account

1s

Cards

2s

Investments

3s

Transactions

2s

**Total waiting time**

# **\~3 sec**

The combined Promise fulfills after all four fulfill.

**Important interview points:**

- Results are returned in the same order as the input Promises, not completion order.
- If any input rejects, the combined Promise rejects.
- It does not automatically cancel the other requests.
- An empty array returns an already fulfilled Promise with `[]`.

### **Output-based question**

```javascript
const p1 = Promise.resolve("Account");
const p2 = Promise.resolve("Cards");
const p3 = Promise.resolve("Transactions");

Promise.all([p1, p2, p3])
  .then((result) => {
    console.log(result);
  });

console.log("Dashboard started");
```

Correct output

```plaintext
Dashboard started
["Account", "Cards", "Transactions"]
```

Why? The `.then()` callback executes as a microtask after synchronous code finishes.

## **3. Promise.allSettled() – Handle partial API failures**

**Interview question:** What if one API fails, but you still want to display data from the other successful APIs?

### **Real-world banking scenario**

Your dashboard has three independent widgets:

- Account balance.
- Investment portfolio.
- Transaction history.

Suppose:

- Account API succeeds.
- Investment API fails.
- Transaction API succeeds.

If you use `Promise.all()`, the combined Promise rejects.

But you don't want an investment API failure to prevent the customer from viewing their account balance and transactions.

Use `Promise.allSettled()`.

### **Example**

```javascript
const accountAPI = Promise.resolve({
  balance: 75000
});

const investmentAPI = Promise.reject(
  new Error("Investment service unavailable")
);

const transactionAPI = Promise.resolve([
  { id: 1, amount: 5000 },
  { id: 2, amount: 2000 }
]);

Promise.allSettled([
  accountAPI,
  investmentAPI,
  transactionAPI
])
.then((results) => {

  results.forEach((result, index) => {

    if (result.status === "fulfilled") {
      console.log(`API ${index + 1} Success:`, result.value);
    } else {
      console.log(`API ${index + 1} Failed:`, result.reason.message);
    }

  });

});
```

Output

```plaintext
API 1 Success: { balance: 75000 }

API 2 Failed: Investment service unavailable

API 3 Success: [
  { id: 1, amount: 5000 },
  { id: 2, amount: 2000 }
]
```

### **Understand the response structure**

A fulfilled result looks like this:

```javascript
{
  status: "fulfilled",
  value: {
    balance: 75000
  }
}
```

A rejected result looks like this:

```javascript
{
  status: "rejected",
  reason: Error("Investment service unavailable")
}
```

### **When should you use Promise.allSettled()?**

| Scenario                               | Why it helps                                         |
| -------------------------------------- | ---------------------------------------------------- |
| Banking dashboard widgets              | One widget failure doesn't block others              |
| Multiple independent reports           | Show available reports                               |
| Notification services                  | Display notifications that were successfully fetched |
| Bulk document uploads                  | Report individual upload results                     |
| Multiple independent validation checks | Collect every validation outcome                     |

**Senior-level point:** `Promise.allSettled()` waits until every input Promise has settled. It does not reject just because one of them fails.

Also, it doesn't cancel any failed or remaining requests.

## **4. Promise.race() – First Promise to settle wins**

**Interview question:** What is Promise.race(), and where would you use it in a real-world application?

`Promise.race()` returns a Promise that settles as soon as the first input Promise settles.

It can be either:

- Fulfilled.
- Rejected.

### **Real-world banking scenario: API timeout**

Suppose a banking dashboard requests account details.

Your requirement is:

**If the API doesn't respond within 5 seconds, show a timeout message.**

We can use `Promise.race()`.

### **Example**

```javascript
const accountAPI = fetch("/api/account");

const timeoutAPI = new Promise((resolve, reject) => {

  setTimeout(() => {
    reject(new Error("Request timed out"));
  }, 5000);

});

Promise.race([
  accountAPI,
  timeoutAPI
])
.then((response) => {
  console.log("API response received:", response);
})
.catch((error) => {
  console.log("Error:", error.message);
});
```

### **Execution flow**

**Two operations compete**

**API request**

Waiting for server response

**5-second timer**

Rejects if time expires

**Promise.race()**

Whichever settles first determines the result.

API wins

Show account data.

Timer wins

Show timeout error.

### **Important senior-level correction**

The above implementation has a limitation: if the timer wins, the original API request continues running.

`Promise.race()` does not cancel losing Promises.

For production, use `AbortController` to actually cancel the fetch when the timeout expires.

### **Production-style timeout example**

```javascript
async function fetchWithTimeout(url, timeout = 5000) {
  const controller = new AbortController();

  const timeoutId = setTimeout(() => {
    controller.abort();
  }, timeout);

  try {
    const response = await fetch(url, {
      signal: controller.signal
    });

    if (!response.ok) {
      throw new Error(`HTTP error: ${response.status}`);
    }

    return await response.json();

  } catch (error) {
    if (error.name === "AbortError") {
      throw new Error("Banking API request timed out");
    }

    throw error;

  } finally {
    clearTimeout(timeoutId);
  }
}
```

Usage:

```javascript
fetchWithTimeout("/api/account", 5000)
  .then((data) => console.log(data))
  .catch((error) => console.error(error.message));
```

This is a better approach when you want a timeout to stop the underlying HTTP request.

### **Output-based interview question**

```javascript
const p1 = new Promise((resolve) => {
  setTimeout(() => resolve("Account API"), 3000);
});

const p2 = new Promise((resolve) => {
  setTimeout(() => resolve("Card API"), 1000);
});

const p3 = new Promise((resolve) => {
  setTimeout(() => resolve("Investment API"), 2000);
});

Promise.race([p1, p2, p3])
  .then((result) => console.log(result));
```

Correct output

```plaintext
Card API
```

Because the Card API Promise fulfills first.

## **5. Promise.any() – First successful Promise wins**

**Interview question:** What is the difference between Promise.race() and Promise.any()?

This is one of the most important differences to remember.

- `Promise.race()` returns the first settled Promise, whether success or failure.
- `Promise.any()` returns the first fulfilled Promise, ignoring earlier rejections.

### **Real-world banking scenario: Multiple read endpoints**

Imagine a banking system has multiple read-only service endpoints that can provide the same account information.

- Primary read endpoint.
- Secondary read endpoint.
- Backup read endpoint.

You want to display account information from whichever endpoint successfully responds first.

```javascript
const primaryAPI = fetch("/api/primary/account")
  .then((response) => {
    if (!response.ok) throw new Error("Primary failed");
    return response.json();
  });

const secondaryAPI = fetch("/api/secondary/account")
  .then((response) => {
    if (!response.ok) throw new Error("Secondary failed");
    return response.json();
  });

const backupAPI = fetch("/api/backup/account")
  .then((response) => {
    if (!response.ok) throw new Error("Backup failed");
    return response.json();
  });

Promise.any([
  primaryAPI,
  secondaryAPI,
  backupAPI
])
.then((account) => {
  console.log("Account data:", account);
})
.catch((error) => {
  console.log("All endpoints failed:", error.errors);
});
```

Suppose:

| Endpoint  | Result                  |
| --------- | ----------------------- |
| Primary   | Rejected after 500 ms   |
| Secondary | Fulfilled after 1500 ms |
| Backup    | Fulfilled after 2000 ms |

Output

```plaintext
Account data: Secondary endpoint data
```

Why?

`Promise.any()` ignores the primary rejection and waits for the first successful response.

### **What happens if all Promises fail?**

```javascript
Promise.any([
  Promise.reject("Primary failed"),
  Promise.reject("Secondary failed"),
  Promise.reject("Backup failed")
])
.catch((error) => {
  console.log(error.name);
  console.log(error.errors);
});
```

Output:

```plaintext
AggregateError
[
  "Primary failed",
  "Secondary failed",
  "Backup failed"
]
```

The error is an `AggregateError`, containing all rejection reasons in its `errors` property.

**Senior-level point:** Only use multiple endpoints this way when they are genuinely interchangeable, consistent and safe to query. Read replicas may have replication lag, so the fastest response is not necessarily the freshest financial data.

## **6. Promise.race() vs Promise.any() – Most important comparison**

| Feature                                    | Promise.race()                   | Promise.any()                         |
| ------------------------------------------ | -------------------------------- | ------------------------------------- |
| First fulfilled Promise                    | Returns it                       | Returns it                            |
| First rejected Promise                     | Rejects immediately              | Ignores it                            |
| Waits for other Promises after a rejection | No                               | Yes, until one fulfills or all reject |
| If all reject                              | Rejects with the first rejection | Rejects with AggregateError           |
| If all remain pending                      | Remains pending                  | Remains pending                       |
| Typical use                                | Timeout and fastest settlement   | First successful endpoint             |

### **Remember this simple example**

```javascript
const promises = [
  Promise.reject("API 1 failed"),
  Promise.resolve("API 2 success"),
  Promise.resolve("API 3 success")
];

Promise.race(promises).catch(console.log);

Promise.any(promises).then(console.log);
```

Output:

```plaintext
API 1 failed
API 2 success
```

The first Promise is already rejected, so `race()` rejects. `any()` ignores that rejection and returns the first fulfilled Promise.

## **7. Senior-level comparison: What happens with empty arrays?**

This is a good question for experienced JavaScript developers.

```javascript
Promise.all([])
  .then((result) => console.log("ALL:", result));

Promise.allSettled([])
  .then((result) => console.log("ALL SETTLED:", result));

Promise.race([])
  .then((result) => console.log("RACE:", result));

Promise.any([])
  .catch((error) => console.log("ANY:", error.name));

console.log("END");
```

Output:

```plaintext
END
ALL: []
ALL SETTLED: []
ANY: AggregateError
```

Why?

| Method                   | Empty array result            |
| ------------------------ | ----------------------------- |
| `Promise.all([])`        | Fulfills with `[]`            |
| `Promise.allSettled([])` | Fulfills with `[]`            |
| `Promise.race([])`       | Remains pending forever       |
| `Promise.any([])`        | Rejects with `AggregateError` |

Notice that the `.then()` and `.catch()` callbacks execute asynchronously as microtasks.

## **8. Common mistakes in senior interviews**

| Mistake                                                  | Correct understanding                                          |
| -------------------------------------------------------- | -------------------------------------------------------------- |
| `Promise.all()` executes APIs one by one                 | It observes concurrently started Promises                      |
| `Promise.all()` cancels remaining requests after failure | It does not cancel them                                        |
| `Promise.allSettled()` rejects if one API fails          | It fulfills with all individual outcomes                       |
| `Promise.race()` returns the fastest successful response | It returns the first settled result, including rejection       |
| `Promise.any()` returns the first response               | It returns the first fulfilled result                          |
| Promise result order follows completion order            | Results from `all` and `allSettled` follow input order         |
| `Promise.any()` gives the first error                    | It waits until all inputs reject and then gives AggregateError |
| Passing functions to `Promise.all()` executes them       | It expects Promises or values, not function invocation         |

For example:

```javascript
Promise.all([
  getAccountBalance,
  getTransactions
]);
```

This does not call either function.

Correct:

```javascript
Promise.all([
  getAccountBalance(),
  getTransactions()
]);
```

The function calls start the operations.

## **9. Senior React Developer – Real-world interview scenarios**

Here are eight scenarios you should be able to solve.

1. Your banking dashboard has five independent APIs. One API fails, but the other four should still display data. Which Promise method would you use?
2. You need customer details from the primary and secondary read endpoints. The primary endpoint fails, but the secondary endpoint succeeds. Which method would you use?
3. You need to stop waiting for an API after five seconds. Which Promise method or API would you use?
4. You have three APIs, and all three responses are mandatory before rendering the dashboard. Which method would you use?
5. You have four API requests. The third API fails, but the first, second and fourth succeed. How do you retrieve all successful responses?
6. Your payment API times out, but the backend might already have processed the payment. Would you use `Promise.race()` and blindly retry?
7. You have two APIs where the second requires the response from the first. Would you use `Promise.all()`?
8. Your dashboard has optional widgets, but the main account balance is mandatory. How would you combine `Promise.all()` and `Promise.allSettled()`?

## **10. Output-based interview questions**

Try predicting the outputs before revealing the answers.

**JavaScript Promise API quiz**

0/5 attempted

**Question 1. What is the output?**

Promise.all([\n  Promise.resolve('A'),\n  Promise.resolve('B'),\n  Promise.resolve('C')\n]).then(console.log);

A B C

['A', 'B', 'C']

undefined

Error

**Question 2. What is the output?**

Promise.all([\n  Promise.resolve('A'),\n  Promise.reject('B'),\n  Promise.resolve('C')\n]).then(console.log).catch(console.log);

['A', 'B', 'C']

A

B

C

**Question 3. What is the output?**

Promise.race([\n  Promise.reject('Failed'),\n  Promise.resolve('Success')\n]).then(console.log).catch(console.log);

Success

Failed

['Failed', 'Success']

AggregateError

**Question 4. What is the output?**

Promise.any([\n  Promise.reject('A'),\n  Promise.resolve('B'),\n  Promise.resolve('C')\n]).then(console.log);

A

B

C

AggregateError

**Question 5. What is the output?**

Promise.allSettled([\n  Promise.resolve(10),\n  Promise.reject(20)\n]).then(results => {\n  console.log(results.map(x => x.status));\n});

['fulfilled', 'rejected']

[10, 20]

20

AggregateError

Submit answers

## **11. Interview-ready answer**

JavaScript provides four important Promise combinator methods: Promise.all(), Promise.allSettled(), Promise.race() and Promise.any().

In my banking dashboard, I use Promise.all() when multiple independent API responses are mandatory, such as account balance, cards and investments. It fulfills only when all the requests fulfill, and rejects if any one rejects.

I use Promise.allSettled() when dashboard widgets should work independently. Even if one API fails, I can still display the successful API responses.

I use Promise.race() when I need the first settled result, for example, implementing an API timeout. However, I understand that Promise.race() does not cancel the losing request, so I use AbortController when actual request cancellation is required.

I use Promise.any() when I have multiple interchangeable read endpoints and want the first successful response. It ignores individual failures and rejects with AggregateError only when all inputs reject.

I choose the method based on API dependencies, failure-handling requirements and the user experience expected by the business.

## **12. What should you learn next?**

Your Promise learning sequence is progressing like this:

1. **Promise basics**

   Covered
2. **Promise chaining**

   Covered
3. **Error handling**

   Covered
4. **Promise API**

   Covered
5. **Promisification**

   Convert callback-based APIs into Promise-based APIs.
6. **Microtask queue**

   Event loop, call stack, microtasks and macrotasks.
7. **Async/Await**

   Sequential vs parallel execution, error handling and practical React usage.

**My recommendation:** Before moving on, make sure you can explain the difference between `Promise.all()`, `Promise.allSettled()`, `Promise.race()` and `Promise.any()` without looking at notes. These four methods are common senior JavaScript interview topics.

All four methods are used to handle multiple Promises concurrently, but they differ in **when they complete and how they handle failures**.

## **1. Key differences**

| Method                 | When does it complete?                               | What does it return?                              |
| ---------------------- | ---------------------------------------------------- | ------------------------------------------------- |
| `Promise.all()`        | When all succeed, or immediately when one rejects    | Array of results, or first rejection              |
| `Promise.allSettled()` | After every Promise settles                          | Array containing each Promise's status and result |
| `Promise.race()`       | As soon as the first Promise settles                 | First fulfilled value or rejection                |
| `Promise.any()`        | As soon as the first Promise fulfills, or all reject | First fulfilled value, or `AggregateError`        |

## **2. Practical examples**

### **A. Promise.all()**

**Scenario:** A banking dashboard needs account details, transactions and card details. The dashboard requires all three APIs to succeed.

```javascript
const account = Promise.resolve("Account Details");
const transactions = Promise.resolve("Transaction Details");
const cards = Promise.resolve("Card Details");

Promise.all([account, transactions, cards])
  .then((results) => {
    console.log(results);
  })
  .catch((error) => {
    console.log("Something failed:", error);
  });
```

Output:

```plaintext
[
  "Account Details",
  "Transaction Details",
  "Card Details"
]
```

Important points:

- Resolves only when all Promises fulfill.
- Rejects as soon as one Promise rejects.
- Results maintain the original input order, not completion order.
- Other operations are not automatically cancelled if one rejects.

### **B. Promise.allSettled()**

**Scenario:** A dashboard has four independent widgets. Even if the investment API fails, the other widgets should display their data.

```javascript
const promises = [
  Promise.resolve("Account Details"),
  Promise.reject("Investment API Failed"),
  Promise.resolve("Transaction Details"),
  Promise.resolve("Card Details")
];

Promise.allSettled(promises).then((results) => {
  console.log(results);
});
```

Output:

```javascript
[
  { status: "fulfilled", value: "Account Details" },
  { status: "rejected", reason: "Investment API Failed" },
  { status: "fulfilled", value: "Transaction Details" },
  { status: "fulfilled", value: "Card Details" }
]
```

Important points:

- Waits for every Promise to settle.
- Does not reject just because an individual Promise rejects.
- Gives the status and value/reason for each operation.

**Use case:** Independent dashboard widgets, reports, notifications and bulk operations.

### **C. Promise.race()**

**Scenario:** A banking API must respond within five seconds. Whichever Promise settles first determines the result.

```javascript
const apiRequest = new Promise((resolve) => {
  setTimeout(() => resolve("API Response"), 3000);
});

const timeout = new Promise((_, reject) => {
  setTimeout(() => reject("Request Timeout"), 5000);
});

Promise.race([apiRequest, timeout])
  .then((result) => console.log(result))
  .catch((error) => console.log(error));
```

Output:

```plaintext
API Response
```

Important points:

- Returns the first settled Promise.
- The first result can be either fulfilled or rejected.
- Does not automatically cancel the losing Promise.

**Use case:** Timeout handling, competing requests and fastest-response selection.

For production API timeouts, use `AbortController` as well, so the underlying request can actually be cancelled.

### **D. Promise.any()**

**Scenario:** A banking application has three interchangeable read-only API replicas. It needs the first successful response.

```javascript
const api1 = Promise.reject("Server 1 Failed");

const api2 = new Promise((resolve) => {
  setTimeout(() => resolve("Server 2 Success"), 2000);
});

const api3 = new Promise((resolve) => {
  setTimeout(() => resolve("Server 3 Success"), 3000);
});

Promise.any([api1, api2, api3])
  .then((result) => console.log(result))
  .catch((error) => console.log(error));
```

Output:

```plaintext
Server 2 Success
```

Important points:

- Ignores rejected Promises while waiting for a successful one.
- Returns the first fulfilled Promise.
- If all Promises reject, it rejects with `AggregateError`.
- Does not cancel the remaining requests.

**Use case:** Redundant read-only services or interchangeable endpoints. Be careful with financial data: replicas must be sufficiently consistent so the fastest response isn't stale.

## **3. Important difference: race() vs any()**

This is a common senior React/JavaScript interview question.

```javascript
const promises = [
  Promise.reject("API 1 Failed"),
  Promise.resolve("API 2 Success"),
  Promise.resolve("API 3 Success")
];

Promise.race(promises)
  .catch(error => console.log("Race:", error));

Promise.any(promises)
  .then(result => console.log("Any:", result));
```

Output:

```plaintext
Race: API 1 Failed
Any: API 2 Success
```

**Why?**

- `race()` returns the first settled result, even if it is a rejection.
- `any()` returns the first fulfilled result, ignoring rejections unless all fail.

## **4. Quick visual comparison**

**Promise.all()**

API 1

API 2

API 3

All must succeed.

**Promise.allSettled()**

API 1

API 2

API 3

Wait for every result, successful or failed.

**Promise.race()**

API 1

First

API 2

Later

API 3

Later

First settled result wins.

**Promise.any()**

API 1

API 2

First success

API 3

Later

First successful result wins.

## **5. Interview-ready answer**

`Promise.all()` is used when all asynchronous operations must succeed. If any Promise rejects, the combined Promise rejects.

`Promise.allSettled()` is used when I want the result of every operation, regardless of whether it succeeds or fails.

`Promise.race()` returns the result of the first Promise that settles, whether fulfilled or rejected. It is useful for timeout handling.

`Promise.any()` returns the first successfully fulfilled Promise. It ignores individual rejections and throws an AggregateError only when all Promises reject.

For example, in a banking dashboard, I would use `Promise.all()` for mandatory API dependencies, `Promise.allSettled()` for independent widgets, `Promise.race()` for competing responses or timeout logic, and `Promise.any()` for interchangeable read-only API replicas.

## **6. Test your interview understanding**

**JavaScript Promise quiz**

0/4 answered

**1. Three APIs are called. One fails, but you still need the results of the other two. Which method?**

Promise.all()

Promise.allSettled()

Promise.race()

Promise.any()

**2. The first Promise rejects, but the second fulfills. Which method returns the second result?**

Promise.race()

Promise.all()

Promise.any()

Promise.allSettled()

**3. You need the first settled result, even if it is an error. Which method?**

Promise.any()

Promise.race()

Promise.all()

Promise.allSettled()

**4. Does Promise.race() cancel the remaining API requests?**

Yes, automatically

No, it does not

Check answers
