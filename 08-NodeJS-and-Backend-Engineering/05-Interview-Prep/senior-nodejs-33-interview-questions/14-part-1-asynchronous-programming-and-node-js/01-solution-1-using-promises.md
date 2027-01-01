# Solution 1: Using Promises

### **Solution 1: Using Promises**

```javascript
getUser(1)
  .then(user => getAccount(user.id))
  .then(account => getTransactions(account.accountId))
  .then(transactions => getTransactionDetails(transactions[0].id))
  .then(details => console.log(details))
  .catch(error => console.error(error));
```

