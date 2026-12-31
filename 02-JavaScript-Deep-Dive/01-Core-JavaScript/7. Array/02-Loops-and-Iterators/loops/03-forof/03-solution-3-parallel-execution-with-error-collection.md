# Solution 3: Parallel execution with error collection

### **Solution 3: Parallel execution with error collection**

```javascript
async function processUsers() {
  const results = await Promise.allSettled(
    users.map(id => fetchUser(id))
  );

  console.log(results);
}
```

`Promise.allSettled()` waits for every operation and reports whether each fulfilled or rejected.

| Requirement                                  | Recommended approach      |
| -------------------------------------------- | ------------------------- |
| Sequential API calls                         | `for...of` + `await`      |
| Parallel API calls                           | `Promise.all()` + `map()` |
| Parallel calls with individual error results | `Promise.allSettled()`    |
| Synchronous iteration with side effects      | `forEach()`               |

## **7. Sparse array behavior**

This is a useful senior-level edge case.

```javascript
const arr = [10, , 30];

console.log("for...of");

for (const value of arr) {
  console.log(value);
}

console.log("forEach");

arr.forEach(value => {
  console.log(value);
});
```

Output:

```plaintext
for...of
10
undefined
30

forEach
10
30
```

Why?

- `for...of` reads each array position. A missing position generally produces `undefined`.
- `forEach()` skips holes in sparse arrays.

This distinction also matters when using `map()`, `filter()`, and other array methods.

## **8. Advanced: Custom iterable using **`Symbol.iterator`

You can make a plain object iterable by implementing the iterable protocol.

```javascript
const customCollection = {
  values: [10, 20, 30],

  [Symbol.iterator]() {
    let index = 0;
    const values = this.values;

    return {
      next() {
        if (index < values.length) {
          return {
            value: values[index++],
            done: false,
          };
        }

        return { done: true };
      },
    };
  },
};

for (const value of customCollection) {
  console.log(value);
}
```

Output:

```plaintext
10
20
30
```

**Interview explanation:** `for...of` internally obtains an iterator by calling `[Symbol.iterator]()` and repeatedly calls `next()` until `done` becomes true.

Another useful detail: when a `for...of` loop exits early through `break`, JavaScript calls the iterator's `return()` method if one is provided. This allows custom iterators to perform cleanup.

## **9. Real-world React scenario**

Suppose you receive a list of users and need to process each user's permissions.

```javascript
const users = [
  { id: 1, name: "John", active: true },
  { id: 2, name: "David", active: false },
  { id: 3, name: "Alex", active: true },
];
```

To render the users, use `map()`:

```javascript
function UserList({ users }) {
  return (
    <ul>
      {users.map(user => (
        <li key={user.id}>
          {user.name}
        </li>
      ))}
    </ul>
  );
}
```

To process active users sequentially, use `for...of`:

```javascript
async function processActiveUsers(users) {
  for (const user of users) {
    if (!user.active) continue;

    await processUser(user);
  }
}
```

The distinction:

- React rendering: `map()`.
- Sequential asynchronous processing: `for...of`.
- Simple synchronous side effects: `forEach()`.

## **10. Senior JavaScript interview questions**

1\. Why does for...of work with Set but not with a plain object?2. Can we use break inside forEach()?3. How do you get an array index using for...of?4. What is the callback argument order for Map.forEach()?5. Why does forEach(async ...) not wait for API calls?6. How can you stop a for...of loop?7. What happens when you break from a custom for...of iterator?8. What is the difference between for...of and for...in?9. Does forEach() visit empty array slots?10. Can a plain object be made iterable?11. Does forEach() return a new array?12. How do you run multiple API requests concurrently and wait for all results?

## **Quick revision cheat sheet**

| Method          | Best use                            |
| --------------- | ----------------------------------- |
| `for...in`      | Object property keys                |
| `for...of`      | Iterable values                     |
| `forEach()`     | Synchronous side effects            |
| `map()`         | Transform array into a new array    |
| `filter()`      | Select matching elements            |
| `find()`        | Get the first matching element      |
| `some()`        | Check whether at least one matches  |
| `every()`       | Check whether all match             |
| `Promise.all()` | Run asynchronous tasks concurrently |

**Senior interview takeaway:** The most important distinction is not just what each loop iterates over. It is also how it handles control flow, asynchronous operations, sparse arrays, and iterator cleanup.
