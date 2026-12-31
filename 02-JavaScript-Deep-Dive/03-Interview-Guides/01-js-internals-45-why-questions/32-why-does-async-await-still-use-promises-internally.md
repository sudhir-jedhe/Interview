# Why does async/await still use Promises internally?

## **32. Why does async/await still use Promises internally?**

`async` functions always return a Promise.

```javascript
async function getUser() {
  return { name: "React" };
}

console.log(getUser());
```

The returned value is wrapped in a fulfilled Promise.

Equivalent conceptual behavior:

```javascript
function getUser() {
  return Promise.resolve({
    name: "React",
  });
}
```

`await` pauses the surrounding async function until the Promise settles. It does not block the JavaScript main thread.

