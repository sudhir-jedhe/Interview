# **Part 1: Asynchronous Programming and Node.js Internals**

## **1. What do you understand by Callback Hell?**

<details><summary>Show Answer</summary>


Callback Hell is a situation where multiple asynchronous operations are nested inside one another, making code difficult to read, maintain and debug.

It is also called the **Pyramid of Doom** because the code becomes deeply nested.


</details>

### **Example: Callback Hell**

Imagine a banking application where we need to:

1. Fetch customer details.
2. Fetch the customer's account.
3. Fetch account transactions.
4. Fetch transaction details.

```javascript
function getUser(userId, callback) {
  setTimeout(() => {
    callback(null, {
      id: userId,
      name: "John"
    });
  }, 500);
}

function getAccount(userId, callback) {
  setTimeout(() => {
    callback(null, {
      accountId: 101,
      userId
    });
  }, 500);
}

function getTransactions(accountId, callback) {
  setTimeout(() => {
    callback(null, [
      { id: 1, accountId },
      { id: 2, accountId }
    ]);
  }, 500);
}

function getTransactionDetails(transactionId, callback) {
  setTimeout(() => {
    callback(null, {
      transactionId,
      amount: 5000
    });
  }, 500);
}
```

Using nested callbacks:

```javascript
getUser(1, (error, user) => {
  if (error) return console.error(error);

  getAccount(user.id, (error, account) => {
    if (error) return console.error(error);

    getTransactions(account.accountId, (error, transactions) => {
      if (error) return console.error(error);

      getTransactionDetails(
        transactions[0].id,
        (error, details) => {
          if (error) return console.error(error);

          console.log(details);
        }
      );
    });
  });
});
```

### **Problems with Callback Hell**

- Deeply nested code.
- Difficult error handling.
- Difficult debugging.
- Poor readability.
- Difficult to reuse functions.
- Difficult to maintain complex asynchronous workflows.

