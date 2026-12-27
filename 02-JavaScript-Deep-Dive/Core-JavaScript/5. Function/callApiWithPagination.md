***callApiWithPagination.md***

You're tasked with implementing a recursive approach that will fetch a set number of items from a paginated API, using various patterns like recursion, async/await loops, async iterators, and async generators. Let's break down the possible approaches and provide solutions for each.

### **Problem Understanding:**

- The `fetchList` function is available, which fetches a paginated list of items from an API.
- It can accept a parameter (`since`) which, if provided, tells the API to start fetching from the item with that ID.
- The API returns at most 5 items per request, and if no items are returned, it indicates that the paginated data has been exhausted.

### **Goal:**

- You need to fetch a specified amount (`amount`) of items, combining multiple paginated responses. The result should only contain the requested number of items, and if fewer items are returned, the process should stop.

### **Approach:**

### 1. **Using Recursion:**

This solution leverages recursion to continuously fetch items until the desired amount is reached.

```javascript
const fetchListWithAmount = async (amount = 5) => {
  const results = [];

  // Recursive helper function to make API requests
  async function makeRequestHelper(id) {
    if (results.length >= amount) return; // Stop if we've fetched enough items

    const { items } = await fetchList(id);

    if (items.length === 0) return; // Stop if no more items are available

    results.push(...items); // Add new items to the results

    const lastId = results[results.length - 1].id; // Get the last item's ID

    await makeRequestHelper(lastId); // Recursively fetch the next page
  }

  await makeRequestHelper(); // Start the fetching process

  return results.slice(0, amount); // Return the desired number of items
};

// Example usage
fetchListWithAmount(5).then(res => console.log(res));
```

### Explanation

- `makeRequestHelper(id)` is a recursive function that calls `fetchList(id)` to fetch items starting from a specific ID.
- It adds the fetched items to the `results` array and continues the process if fewer than `amount` items are fetched.
- When the required number of items is fetched, or no more items are returned, the recursion stops.
- `results.slice(0, amount)` ensures that only the required number of items are returned.

### 2. **Using Async/Await Loop:**

This approach uses an `async/await` loop to fetch and accumulate items until the required amount is met.

```javascript
const fetchListWithAmount = async (amount = 5) => {
  const results = [];
  let lastItemId; // Start without an initial ID

  while (results.length < amount) {
    const { items } = await fetchList(lastItemId);

    if (items.length === 0) break; // Stop if no items are returned

    results.push(...items); // Add new items to the results

    lastItemId = items[items.length - 1].id; // Set the ID for the next request
  }

  return results.slice(0, amount); // Return only the required number of items
};

// Example usage
fetchListWithAmount(5).then(res => console.log(res));
```

### Explanation

- This approach uses a `while` loop to keep fetching items until the desired amount is reached.
- The loop keeps track of the last item ID (`lastItemId`) to fetch the next page of items.
- If no items are returned (`items.length === 0`), the loop stops.
- Finally, the result is sliced to ensure the exact number of items requested is returned.

### 3. **Using Async Iterator:**

This solution uses an `async` iterator to fetch items in a paginated manner. It's more declarative and uses the `for await...of` loop.

```javascript
const fetchListWithAmount = async (amount = 5) => {
  const results = [];

  for await (const items of fetchListIterator()) {
    results.push(...items);
    if (results.length >= amount) break; // Stop once we have enough items
  }

  return results.slice(0, amount); // Return only the required number of items

  // Async iterator function to handle pagination
  function fetchListIterator() {
    let lastItemId;

    return {
      [Symbol.asyncIterator]() {
        return this;
      },
      async next() {
        const { items } = await fetchList(lastItemId);

        if (items.length === 0) {
          return { done: true }; // Stop when no more items are available
        }

        lastItemId = items[items.length - 1].id; // Set ID for the next fetch

        return { done: false, value: items }; // Return the current page of items
      },
    };
  }
};

// Example usage
fetchListWithAmount(5).then(res => console.log(res));
```

### Explanation

- This approach uses an `async` iterator to handle the paginated fetch.
- The `for await...of` loop iterates over the items fetched by the iterator, accumulating them in `results`.
- The iterator itself handles the pagination logic and stops when there are no more items.
- Once enough items have been fetched, the loop exits, and the `results` are sliced to return only the requested number of items.

### 4. **Using Async Generator:**

This is a more flexible and reusable approach, using an `async` generator function to yield the items one page at a time.

```javascript
const fetchListWithAmount = async (amount = 5) => {
  const results = [];

  for await (const items of fetchListGenerator()) {
    results.push(...items);
    if (results.length >= amount) break; // Stop once we have enough items
  }

  return results.slice(0, amount); // Return only the required number of items

  // Async generator function to handle pagination
  async function* fetchListGenerator() {
    let lastItemId;

    while (true) {
      const { items } = await fetchList(lastItemId);

      if (items.length === 0) {
        return; // Stop when no more items are available
      }

      lastItemId = items[items.length - 1].id; // Set ID for the next fetch
      yield items; // Yield the current page of items
    }
  }
};

// Example usage
fetchListWithAmount(5).then(res => console.log(res));
```

### Explanation

- This approach uses an `async` generator to yield pages of items as they are fetched.
- The `for await...of` loop consumes the items yielded by the generator and accumulates them in `results`.
- The generator fetches items in a loop, yielding pages of items one by one.
- The loop stops once the required number of items is fetched, and the results are sliced to return the requested amount.

### **Conclusion:**

- All the approaches effectively handle the pagination logic and allow you to accumulate a specified number of items.
- The recursive approach is straightforward but can be more challenging to manage with large numbers of pages due to the deep call stack.
- The `async/await` loop and `async` iterator offer clean, readable solutions, while the `async` generator provides a flexible, reusable pattern.

***********************

# `callApiWithPagination.md`**&#x20;– Fetching Data from a Paginated API**

This problem tests several important JavaScript concepts:

1. Recursion
2. Async/await
3. Promise handling
4. Async iterators
5. Async generators
6. API pagination
7. Early termination

The goal is to fetch a specific number of items from an API, even when the API returns data in multiple pages.

Let's understand all four approaches, their execution flow, and the differences.

## **1. Understand the problem**

Assume the API returns a maximum of **5 items per request**.

The API accepts a `since` parameter, which tells it where to continue fetching.

For example:

```javascript
async function fetchList(since) {
  // Simulated API response
  const allItems = [
    { id: 1, name: "A" },
    { id: 2, name: "B" },
    { id: 3, name: "C" },
    { id: 4, name: "D" },
    { id: 5, name: "E" },
    { id: 6, name: "F" },
    { id: 7, name: "G" },
    { id: 8, name: "H" },
    { id: 9, name: "I" },
    { id: 10, name: "J" },
    { id: 11, name: "K" },
    { id: 12, name: "L" }
  ];

  const startIndex = since
    ? allItems.findIndex(item => item.id === since) + 1
    : 0;

  return {
    items: allItems.slice(startIndex, startIndex + 5)
  };
}
```

Suppose we call:

```javascript
fetchListWithAmount(8);
```

Expected API requests:

**Request 1**

since = undefined

Returns items 1–5

**1**

**2**

**3**

**4**

**5**

Continue from last ID: 5

**Request 2**

since = 5

Returns items 6–10

**6**

**7**

**8**

**9**

**10**

Stop after collecting 8 items

**Final result**

**1**

**2**

**3**

**4**

**5**

**6**

**7**

**8**

Exactly 8 items returned from 2 API requests.

## **2. Approach 1 – Using recursion**

### **Implementation**

```javascript
async function fetchListWithAmount(amount = 5) {
  const results = [];

  async function makeRequestHelper(lastItemId) {
    // Stop when requested amount is reached.
    if (results.length >= amount) return;

    const { items } = await fetchList(lastItemId);

    // Stop when API has no more data.
    if (items.length === 0) return;

    results.push(...items);

    const lastId = items[items.length - 1].id;

    // Fetch next page.
    await makeRequestHelper(lastId);
  }

  await makeRequestHelper();

  return results.slice(0, amount);
}
```

### **How recursion works**

The function calls itself until one of the stopping conditions is satisfied.

For `amount = 8`:

| Recursive call | Request cursor | Items received | Total collected |
| -------------- | -------------- | -------------- | --------------- |
| 1              | undefined      | 1–5            | 5               |
| 2              | 5              | 6–10           | 10              |
| Stop           | —              | —              | 10              |

Finally:

```javascript
results.slice(0, 8);
```

Returns items 1–8.

### **Important concepts**

- A recursive function calls itself.
- Each recursive call waits for the next API request using `await`.
- The shared `results` array accumulates data.
- The base condition prevents infinite recursion.

**Potential limitation:** Deep recursion can create a long chain of pending async function calls. Although async recursion does not necessarily create a traditional synchronous stack overflow, an iterative loop is generally easier to manage for large pagination workloads.

## **3. Approach 2 – Using async/await loop**

This is generally the simplest approach for sequential API pagination.

### **Implementation**

```javascript
async function fetchListWithAmount(amount = 5) {
  const results = [];
  let lastItemId;

  while (results.length < amount) {
    const { items } = await fetchList(lastItemId);

    if (items.length === 0) {
      break;
    }

    results.push(...items);

    lastItemId = items[items.length - 1].id;
  }

  return results.slice(0, amount);
}
```

### **How it works**

The `while` loop keeps executing until:

1. The required amount is collected.
2. The API returns an empty response.

Execution:

```javascript
let lastItemId;

while (results.length < 8) {
  const { items } = await fetchList(lastItemId);

  results.push(...items);

  lastItemId = items[items.length - 1].id;
}
```

One important point: `await` pauses this function until the current API request settles. It does not block the entire JavaScript thread.

**Advantages:**

- Simple and readable.
- No recursive call chain.
- Easy to handle errors.
- Easy to add retry logic and cancellation.

## **4. Approach 3 – Using an async iterator**

Before understanding this approach, understand what an iterator does.

An iterator is an object that provides values one at a time using a `next()` method.

A normal iterator returns:

```javascript
{
  value: "some data",
  done: false
}
```

When iteration finishes:

```javascript
{
  value: undefined,
  done: true
}
```

An async iterator works similarly, but its `next()` method returns a Promise.

### **Implementation**

```javascript
async function fetchListWithAmount(amount = 5) {
  const results = [];

  for await (const items of fetchListIterator()) {
    results.push(...items);

    if (results.length >= amount) {
      break;
    }
  }

  return results.slice(0, amount);

  function fetchListIterator() {
    let lastItemId;

    return {
      [Symbol.asyncIterator]() {
        return this;
      },

      async next() {
        const { items } = await fetchList(lastItemId);

        if (items.length === 0) {
          return { done: true, value: undefined };
        }

        lastItemId = items[items.length - 1].id;

        return {
          done: false,
          value: items
        };
      }
    };
  }
}
```

### **Understand the important parts**

**1.&#x20;**`Symbol.asyncIterator`

```javascript
[Symbol.asyncIterator]() {
  return this;
}
```

This tells JavaScript that the returned object is an async iterable.

**2.&#x20;**`next()`

```javascript
async next() {
  const { items } = await fetchList(lastItemId);
}
```

Each call to `next()` fetches another page.

**3.&#x20;**`done`

```javascript
return {
  done: true,
  value: undefined
};
```

This tells the `for await...of` loop that iteration has finished.

**4.&#x20;**`for await...of`

```javascript
for await (const items of fetchListIterator()) {
  results.push(...items);
}
```

It automatically calls `next()`, waits for its Promise, and extracts the returned `value`.

### **Important detail**

When `break` exits a `for await...of` loop, JavaScript calls the iterator's optional `return()` method for cleanup.

Your original iterator does not define one, which is acceptable here because there are no resources to release. If it managed a stream or other resource, implementing `return()` would be important.

## **5. Approach 4 – Using an async generator**

An async generator is a simpler way to create an async iterator.

Instead of manually implementing:

- `Symbol.asyncIterator`
- `next()`
- `done`
- `value`

JavaScript handles those details for us.

### **Implementation**

```javascript
async function* fetchListGenerator() {
  let lastItemId;

  while (true) {
    const { items } = await fetchList(lastItemId);

    if (items.length === 0) {
      return;
    }

    lastItemId = items[items.length - 1].id;

    yield items;
  }
}

async function fetchListWithAmount(amount = 5) {
  const results = [];

  for await (const items of fetchListGenerator()) {
    results.push(...items);

    if (results.length >= amount) {
      break;
    }
  }

  return results.slice(0, amount);
}
```

### **Understand&#x20;**`yield`

The most important keyword here is `yield`.

```javascript
yield items;
```

It returns the current page to the consumer and pauses the generator.

When the consumer requests the next value, the generator continues from where it stopped.

For example:

```javascript
async function* numbers() {
  yield 10;
  yield 20;
  yield 30;
}

for await (const number of numbers()) {
  console.log(number);
}
```

Output:

```plaintext
10
20
30
```

### **Why async generators are useful**

Imagine an API has 100 pages, but the UI only needs the first 10 items.

An async generator allows you to request pages on demand rather than fetching everything upfront.

It also makes the pagination logic reusable in different consumers.

## **6. Comparison of all four approaches**

| Feature           | Recursion                       | Async loop                      | Async iterator    | Async generator |
| ----------------- | ------------------------------- | ------------------------------- | ----------------- | --------------- |
| Implementation    | Function calls itself           | `while` loop                    | Manual `next()`   | `yield`         |
| Pagination        | Yes                             | Yes                             | Yes               | Yes             |
| Reusable          | Moderate                        | Moderate                        | Yes               | Yes             |
| Lazy fetching     | No, when called for full result | No, when called for full result | Yes               | Yes             |
| Complexity        | Medium                          | Low                             | Higher            | Medium          |
| Early termination | Base condition                  | `break`                         | Consumer controls | `break`         |

**My recommendation:** Use an async/await loop for a straightforward API pagination task. Use an async generator when you want a reusable, lazy pagination interface.

## **7. Important corrections and edge cases in your original code**

Your approaches are conceptually correct, but there are some production-level considerations.

### **A. Handle&#x20;**`amount = 0`

Without validation, the recursive version makes an unnecessary API request.

Use:

```javascript
if (amount <= 0) {
  return [];
}
```

### **B. Validate API response**

The API might return `null`, an invalid response, or an object without an `items` array.

```javascript
const response = await fetchList(lastItemId);

if (!Array.isArray(response?.items)) {
  throw new Error("Invalid API response");
}

const { items } = response;
```

### **C. Avoid infinite pagination**

Suppose the API repeatedly returns the same last ID. The loop may continue indefinitely.

You can detect that:

```javascript
const nextId = items[items.length - 1].id;

if (nextId === lastItemId) {
  throw new Error("Pagination cursor did not advance");
}
```

This assumes IDs are unique and the API uses the last item's ID as its cursor.

### **D. Handle API errors**

A rejected API request will automatically reject the outer async function.

```javascript
try {
  const result = await fetchListWithAmount(10);
  console.log(result);
} catch (error) {
  console.error("Pagination failed:", error);
}
```

### **E. Avoid unnecessary API requests**

If `amount = 5` and the API returns exactly 5 items, no second request should happen.

The loop condition handles this correctly.

## **8. Production-ready async/await implementation**

Here is a consolidated version with validation, error handling, and cursor protection.

```javascript
async function fetchListWithAmount(amount = 5) {
  if (!Number.isInteger(amount) || amount < 0) {
    throw new TypeError("Amount must be a non-negative integer");
  }

  if (amount === 0) {
    return [];
  }

  const results = [];
  let lastItemId;

  while (results.length < amount) {
    const response = await fetchList(lastItemId);

    if (!Array.isArray(response?.items)) {
      throw new Error("Invalid API response");
    }

    const { items } = response;

    if (items.length === 0) {
      break;
    }

    const lastItem = items[items.length - 1];

    if (lastItem.id === lastItemId) {
      throw new Error("Pagination cursor did not advance");
    }

    results.push(...items);

    lastItemId = lastItem.id;
  }

  return results.slice(0, amount);
}
```

Usage:

```javascript
fetchListWithAmount(8)
  .then(items => console.log(items))
  .catch(error => console.error(error));
```

This implementation assumes the API returns items in stable order and that the last item's ID is a valid cursor for the next request.

## **9. Senior JavaScript interview questions**

1. What is the difference between recursion and iteration for API pagination?
2. Why do we use `await` inside a `while` loop?
3. What is the difference between an iterator and an iterable?
4. What is the purpose of `Symbol.asyncIterator`?
5. What is the difference between `yield` and `return` in an async generator?
6. How does `for await...of` internally consume an async iterator?
7. What happens when `break` is used inside `for await...of`?
8. How would you implement retry logic for a failed API page?
9. How would you cancel pagination when a React component unmounts?
10. How would you prevent duplicate items across pages?
11. What happens if the API returns the same cursor repeatedly?
12. When would you choose an async generator over a normal async function?

## **10. Interview practice – Check your understanding**

**Pagination interview quiz**

5/5 answered

**1. Which approach uses Symbol.asyncIterator?**

Recursion

Async iterator

Async generator

Correct — A manually implemented async iterable uses Symbol.asyncIterator.

**2. What does yield do inside an async generator?**

Ends the generator permanently

Produces a value and suspends execution

Starts another API request immediately

Correct — yield produces a value and pauses until the next request.

**3. What does for await...of wait for?**

A synchronous callback

The iterator's next() Promise

All API pages in parallel

Incorrect — It awaits each iterator result before processing the next value.

**4. Which approach is usually simplest for ordinary sequential pagination?**

Async/await loop

Manual async iterator

Deep recursion

Incorrect — A while loop is straightforward and easy to maintain.

**5. What happens when break exits a for await...of loop?**

It ignores iterator cleanup

It calls the iterator's return() method if available

It automatically cancels every network request

Incorrect — The iterator gets an opportunity to clean up; an in-flight fetch needs separate cancellation.

# **2/5 correct**

Try again

**Senior interview takeaway:** Recursion, loops, async iterators, and async generators can all solve pagination. The important difference is how they manage control flow and expose results. Async generators are particularly useful when consumers need to process paginated data lazily, one page at a time, and stop early without fetching unnecessary pages.
