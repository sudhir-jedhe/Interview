# What are Promises, and what problem do they solve with asynchronous code?

### 11. What are Promises, and what problem do they solve with asynchronous code?

Promises are objects representing the eventual completion (`resolve`) or failure (`reject`) of an asynchronous task. They eliminate deeply nested "callback hell" by providing chainable `.then()` and `.catch()` pipelines.

```javascript
// Callback Hell:
// stepOne(data, (err, r1) => {
//   stepTwo(r1, (err, r2) => {
//     stepThree(r2, (err, r3) => { ... })
//   });
// });

// Clean Promise Chain:
function fetchRecord(id) {
  return new Promise((resolve, reject) => {
    if (id <= 0) return reject(new Error('Invalid ID'));
    resolve({ id, title: 'Sample Record' });
  });
}

fetchRecord(10)
  .then(record => record.title)
  .then(title => console.log('Found:', title))
  .catch(err => console.error('Error encountered:', err.message));

```

---

