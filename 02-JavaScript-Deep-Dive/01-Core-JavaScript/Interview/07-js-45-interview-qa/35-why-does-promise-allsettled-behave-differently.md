# Why does Promise.allSettled behave differently?

#### 35. Why does `Promise.allSettled` behave differently?

Unlike `Promise.all`, `Promise.allSettled` **never rejects**. It waits for every single Promise in the input array to either fulfill or reject, returning an array of outcome objects describing the status (`'fulfilled'` or `'rejected'`) and result of each Promise.

```javascript
const p1 = Promise.resolve('Success');
const p2 = Promise.reject('Ignored Error');

Promise.allSettled([p1, p2]).then((results) => console.log(results));

// Output:
// [
//   { status: 'fulfilled', value: 'Success' },
//   { status: 'rejected', reason: 'Ignored Error' }
// ]

```

---

