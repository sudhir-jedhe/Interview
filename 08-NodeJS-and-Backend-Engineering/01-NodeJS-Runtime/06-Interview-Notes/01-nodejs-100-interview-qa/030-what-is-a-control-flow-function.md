# What is a control flow function?

### 30. What is a control flow function?

A control flow function orchestrates the order in which multiple asynchronous tasks execute (sequential, parallel, race, or pipeline).

```javascript
// Sequential control flow using async/await
async function runSequence(tasks) {
  for (const task of tasks) {
    const result = await task();
    console.log('Completed step:', result);
  }
}

```

---

## Part 2: Mid-Level Questions

