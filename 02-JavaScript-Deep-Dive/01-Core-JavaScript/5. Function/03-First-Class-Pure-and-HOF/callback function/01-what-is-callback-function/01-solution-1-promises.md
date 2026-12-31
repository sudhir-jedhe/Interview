# Solution 1: Promises

### **Solution 1: Promises**

```javascript
getUser()
  .then((user) => getOrders(user.id))
  .then((orders) => getPayment(orders[0].id))
  .then((payment) => generateInvoice(payment))
  .then((invoice) => {
    console.log("Invoice:", invoice);
  })
  .catch((error) => {
    console.error("Workflow failed:", error);
  });
```

