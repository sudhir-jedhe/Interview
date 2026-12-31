# Why does async/await still use Promises internally?

#### 32. Why does `async/await` still use Promises internally?

`async/await` is syntactic sugar built directly on top of native **JavaScript Promises and Generators**.

An `async` function always returns a Promise implicitly, and the `await` keyword pauses execution of the async function body until the awaited Promise resolves or rejects, placing subsequent lines into the Microtask Queue.

```javascript
async function fetchData() {
  return 'Data';
}

// Under the hood, fetchData returns a resolved Promise:
fetchData().then((val) => console.log(val)); // Output: "Data"

```

---

