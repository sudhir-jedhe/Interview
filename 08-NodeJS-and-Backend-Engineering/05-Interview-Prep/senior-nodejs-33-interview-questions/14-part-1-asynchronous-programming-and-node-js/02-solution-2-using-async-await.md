### **Solution 2: Using async/await**

```javascript
async function getBankingDetails(userId) {
  try {
    const user = await getUser(userId);

    const account = await getAccount(user.id);

    const transactions = await getTransactions(
      account.accountId
    );

    const details = await getTransactionDetails(
      transactions[0].id
    );

    console.log(details);
  } catch (error) {
    console.error("Something went wrong:", error);
  }
}

getBankingDetails(1);
```

### **Comparison**

| Callbacks                     | Promises                 | Async/await           |
| ----------------------------- | ------------------------ | --------------------- |
| Can create nested code        | Supports chaining        | More readable syntax  |
| Error handling often repeated | Centralized `.catch()`   | `try/catch`           |
| Difficult complex composition | Better composition       | Sequential code style |
| Common in older APIs          | Modern async abstraction | Built on Promises     |

**Senior-level follow-up: Does async/await make JavaScript synchronous?**

No. `async/await` is syntax built on Promises. When execution reaches an `await`, the async function suspends until the Promise settles, while the JavaScript thread remains available for other work.

## **2. Explain the concept of Stub in Node.js.**

<details><summary>Show Answer</summary>


A stub is a testing technique where we replace a real function, API or dependency with a controlled implementation that returns predefined data.

Stubs are commonly used in unit testing to isolate the function being tested.


</details>

### **Real-world scenario**

Suppose we have a banking service that retrieves account details from an external banking API.

We don't want to call the actual banking API every time we execute a unit test.

Instead, we use a stub to return predefined account information.

### **Example without a stub**

```javascript
async function getAccountDetails(accountId) {
  const response = await fetch(
    `https://bank-api.example.com/accounts/${accountId}`
  );

  return response.json();
}
```

Testing this function directly may depend on:

- Network availability.
- External API availability.
- Authentication credentials.
- Test data.
- API response time.

### **Example using dependency injection and a stub**

**accountService.js**

```javascript
function createAccountService(bankApi) {
  async function getAccount(accountId) {
    return bankApi.getAccount(accountId);
  }

  return {
    getAccount
  };
}

module.exports = createAccountService;
```

**accountService.test.js**

```javascript
const createAccountService = require("./accountService");

test("should return account details", async () => {
  const bankApiStub = {
    getAccount: async (accountId) => ({
      accountId,
      balance: 50000,
      status: "ACTIVE"
    })
  };

  const accountService = createAccountService(
    bankApiStub
  );

  const result = await accountService.getAccount(101);

  expect(result).toEqual({
    accountId: 101,
    balance: 50000,
    status: "ACTIVE"
  });
});
```

### **Using Sinon stubs**

Sinon is a popular JavaScript testing library.

Install:

```bash
npm install --save-dev sinon
```

Example:

```javascript
const sinon = require("sinon");

const bankApi = {
  getBalance: async () => 1000
};

const stub = sinon.stub(bankApi, "getBalance");

stub.resolves(50000);

async function testAccount() {
  const balance = await bankApi.getBalance();

  console.log(balance);
}

testAccount();
```

Output:

```plaintext
50000
```

### **Stub vs Mock vs Spy**

| Concept | Purpose                                                |
| ------- | ------------------------------------------------------ |
| Stub    | Replaces a dependency with controlled behavior or data |
| Mock    | Defines expected interactions and verifies them        |
| Spy     | Observes function calls, arguments and behavior        |

**Senior-level interview point:** Stubs help isolate unit tests, but they should not replace integration testing. Integration tests are still required to verify that real services and databases work correctly together.

## **3. Describe the exit codes of Node.js.**

<details><summary>Show Answer</summary>


An exit code is a numeric value returned when a Node.js process terminates.

It indicates whether the application completed successfully or encountered an error.

Conventionally:

- `0` means successful execution.
- A non-zero exit code indicates an error or abnormal termination.


</details>

### **Common Node.js exit codes**

| Exit code | Meaning                                                   |
| --------- | --------------------------------------------------------- |
| `0`       | Successful termination                                    |
| `1`       | Uncaught fatal exception or general failure               |
| `2`       | Traditionally unused by Node.js                           |
| `3`       | Internal JavaScript parse error in older Node.js versions |
| `4`       | Internal JavaScript evaluation failure in older versions  |
| `5`       | Fatal V8 error                                            |
| `6`       | Non-function internal exception handler                   |
| `7`       | Internal exception handler failure                        |
| `9`       | Invalid argument                                          |
| `10`      | Internal JavaScript runtime failure in older versions     |
| `12`      | Invalid debug argument                                    |

Some of these are historical Node.js exit codes and are not typical application-level codes in modern Node.js.

### **Example 1: Successful exit**

```javascript
console.log("Application completed");

process.exit(0);
```

### **Example 2: Error exit**

```javascript
console.error("Application failed");

process.exitCode = 1;
```

### **Difference between **`process.exit()`** and **`process.exitCode`

`process.exit()`

Immediately terminates the process. It can interrupt pending asynchronous operations and buffered output.

```javascript
process.exit(1);
```

`process.exitCode`

Sets the exit status for when the process naturally exits.

```javascript
async function main() {
  try {
    console.log("Processing application");
  } catch (error) {
    console.error(error);
    process.exitCode = 1;
  }
}

main();
```

### **Real-world CI/CD example**

Suppose Jenkins executes:

```bash
npm test
```

If tests fail, the process should return a non-zero exit code.

The CI/CD pipeline then identifies the build as failed and prevents deployment.

**Senior-level point:** Avoid using `process.exit()` unnecessarily in application error handlers. Prefer setting `process.exitCode` and allowing cleanup and output flushing to complete. For an unrecoverable failure, a process supervisor or orchestrator should restart the process according to the deployment strategy.

## **4. Why does Node.js use Google's V8 engine?**

<details><summary>Show Answer</summary>


Node.js uses Google's V8 JavaScript engine because V8 is a high-performance JavaScript engine that compiles and executes JavaScript.

V8 was originally developed for the Google Chrome browser.


</details>

### **What does V8 do?**

V8 is responsible for:

- Parsing JavaScript.
- Compiling JavaScript.
- Executing JavaScript.
- Optimizing frequently executed code.
- Managing memory.
- Garbage collection.

### **How does V8 execute JavaScript?**

[V8 Design History - CTF Wiki](https://images.openai.com/static-rsc-4/h5KVVmJRqkFR-ypRT6S8xtSjdUitpdgXRmZsIqXmJlJP7aHAKKrFCxzIW_QxQwSpTiuFA8G_EKpiD1teT-vwTZTKaTv0wqG8PBo7uwTT8ejvOqk7QdkNsCOzA77fEmEXCZTx2s8YibtruSI63zjL56dLE-ZlX4SadmmNsCDhOjY?purpose=inline)

[ctf-wiki.org](https://ctf-wiki.org/pwn/browser/chrome/js-engine/history/?utm_source=chatgpt.com)

At a high level:

1. JavaScript source code is parsed.
2. V8 generates internal representations such as bytecode.
3. The Ignition interpreter executes bytecode.
4. Frequently executed code may be optimized by the TurboFan compiler.
5. Garbage collection manages memory.

The precise optimization pipeline can evolve between V8 versions.

### **Example**

```javascript
function calculateTotal(price, quantity) {
  return price * quantity;
}

for (let i = 0; i < 100000; i++) {
  calculateTotal(100, 5);
}
```

V8 can identify frequently executed functions and optimize their execution where appropriate.

### **Why is V8 useful for Node.js?**

- High-performance JavaScript execution.
- JIT compilation and optimization.
- Efficient memory management.
- Modern JavaScript language support.
- Continuous performance improvements.

### **Is V8 responsible for the event loop?**

No.

This is an important interview distinction:

| V8                                | Libuv                                               |
| --------------------------------- | --------------------------------------------------- |
| Executes JavaScript               | Provides event-loop and asynchronous infrastructure |
| Manages JavaScript heap           | Provides thread pool and I/O coordination           |
| Compiles and optimizes JavaScript | Handles timers and asynchronous callback scheduling |

**Interview answer:** Node.js uses V8 because it provides a high-performance JavaScript execution environment with compilation, optimization and garbage collection. Libuv complements V8 by providing the event loop and asynchronous I/O infrastructure.

