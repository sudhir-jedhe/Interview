# What is the Difference Between Synchronous and Asynchronous Code?

### 21. **What is the Difference Between Synchronous and Asynchronous Code?**

- **Synchronous**: Executes one operation at a time, in order.
- **Asynchronous**: Allows multiple operations to run concurrently, without blocking the execution flow.

#### Example

```javascript
// Synchronous
console.log('Start');
console.log('End');

// Asynchronous (using setTimeout)
console.log('Start');
setTimeout(() => {
  console.log('Async task');
}, 1000);
console.log('End');
```

---

