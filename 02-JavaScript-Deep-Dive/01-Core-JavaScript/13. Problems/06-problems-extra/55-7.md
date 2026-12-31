# Verbatim Code from the Image

This snippet compares **`Promise.all()` + `Array.from()`** against **`Array.fromAsync()`** for transforming an array of promises.

### Verbatim Code from the Image

````js
const wait = (ms = 1000) =>
  new Promise((resolve) => setTimeout(() => resolve(ms), ms));

// Solution 1
// Cannot mutate the value if any promise resolved I had to wait for all :/
const promises = [wait(1000), wait(2000), wait(3000)];
const response = await Promise.all(promises);
const newResponse = Array.from(response, (item) => item * 2);
console.log(newResponse); // [2000,4000,6000]

// Solution 2
// I can mutate the value as soon as each promise resolved <3
const promises = [wait(1000), wait(2000), wait(3000)];
const response = await Array.fromAsync(promises, (element) => element * 2);
console.log(response); // [2000,4000,6000]
```[cite: 6]

*(Note: If you run both solutions in the same scope, rename the second `promises` and `response` variables to avoid a `SyntaxError` for redeclaring `const`.)*

---

### How They Differ
* **Solution 1 (`Promise.all` + `Array.from`):** Waits for **all** promises in the array to settle before `Array.from` runs the mapping callback `(item) => item * 2` on the resolved values[cite: 6]. Total time is ~3 seconds (the slowest promise), and the mapping function only executes after the 3rd second.
* **Solution 2 (`Array.fromAsync`):** Iterates through the iterable **sequentially** (`for await...of`-style under the hood), awaiting each promise in order and invoking the `mapFn` `(element) => element * 2` as soon as that element resolves[cite: 6]. Because all three `wait()` calls were already started when the array was created, total wall-clock time is still ~3 seconds—not 6 seconds—and the final output is `[2000, 4000, 6000]`[cite: 6].

---

### Senior-Level Nuances Worth Knowing
1. **Sequential order, not completion order:** In the snippet, `wait(1000)` happens to be first, so it resolves and maps at 1s, `wait(2000)` at 2s, and `wait(3000)` at 3s[cite: 6]. If the array were reversed (`[wait(3000), wait(2000), wait(1000)]`), `Array.fromAsync` would still wait for index `0` (3s) before invoking the mapper on indices `1` and `2`—so it maps *in array order*, not strictly "as soon as whichever promise resolves first."
2. **Async `mapFn` support:** Unlike `Array.from`, `Array.fromAsync` also awaits a **Promise returned by the mapping callback** itself.
3. **Rejection handling difference:** `Promise.all` fails fast on the first rejection (even if it's at the last index), while `Array.fromAsync` handles errors sequentially as it reaches each index—which can leave later rejections unhandled if you're not careful.
4. **Best use case for `Array.fromAsync`:** It really shines when consuming **async iterables** (like streams, paginated API generators, or `for await` sources) where you don't have a fixed array of promises upfront.

Would you like a follow-up example showing how `Array.fromAsync` behaves with an **async generator** or a reversed `[wait(3000), wait(1000)]` order?

````

Your explanation is mostly correct. However, there are a few important senior-level details worth correcting.

## **1. Is the comparison correct?**

**Yes.** Both approaches produce:

```javascript
[2000, 4000, 6000];
```

But their execution differs.

### **Solution 1:&#x20;**`Promise.all()`**&#x20;+&#x20;**`Array.from()`

```javascript
const promises = [wait(1000), wait(2000), wait(3000)];

const response = await Promise.all(promises);

const newResponse = Array.from(response, (item) => item * 2);

console.log(newResponse);
```

Execution:

| Time | Event                                        |
| ---- | -------------------------------------------- |
| 0s   | All three promises start                     |
| 1s   | First promise resolves                       |
| 2s   | Second promise resolves                      |
| 3s   | Third promise resolves                       |
| 3s   | `Promise.all()` completes and mapping starts |

**Important:** `Array.from()` receives resolved values, not promises.

### **Solution 2:&#x20;**`Array.fromAsync()`

```javascript
const promises = [wait(1000), wait(2000), wait(3000)];

const response = await Array.fromAsync(promises, (item) => item * 2);

console.log(response);
```

Execution:

| Time | Event                            |
| ---- | -------------------------------- |
| 0s   | All three promises start         |
| 1s   | First promise resolves and maps  |
| 2s   | Second promise resolves and maps |
| 3s   | Third promise resolves and maps  |
| 3s   | Final array is returned          |

**Important:** `Array.fromAsync()` processes values in iteration order and awaits each value before invoking its mapping callback.

## **2. Important correction: completion order vs iteration order**

Consider:

```javascript
const promises = [wait(3000), wait(1000), wait(2000)];

const result = await Array.fromAsync(promises, (item) => {
  console.log("Mapped:", item);
  return item * 2;
});

console.log(result);
```

Output:

```plaintext
Mapped: 3000
Mapped: 1000
Mapped: 2000

[6000, 2000, 4000]
```

Although the second promise resolves first, the mapper waits for the first promise because `Array.fromAsync()` processes elements in iteration order.

This is an important interview point.

## **3. Important correction: rejection handling**

| Feature        | Promise.all                    | Array.fromAsync                                       |
| -------------- | ------------------------------ | ----------------------------------------------------- |
| Processing     | Concurrent promise observation | Sequential iteration                                  |
| Result order   | Input order                    | Iteration order                                       |
| Rejection      | Rejects when an input rejects  | Rejects when iteration or mapping encounters an error |
| Async mapper   | Not applicable directly        | Supported                                             |
| Async iterable | No                             | Yes                                                   |

One subtle issue: `Promise.all()` attaches rejection handlers to all input promises immediately. `Array.fromAsync()` processes the promises sequentially, so a later promise can reject while an earlier one is still pending. That later rejection might be reported as unhandled before iteration reaches it.

## **4. When should we use each?**

**Use&#x20;**`Promise.all()`**&#x20;when:**

- You have multiple independent API requests.
- You want to execute them concurrently.
- You need all successful results before continuing.

**Use&#x20;**`Array.fromAsync()`**&#x20;when:**

- You are consuming an async iterable.
- You need sequential asynchronous mapping.
- Your mapping callback itself returns a Promise.

Example with an async mapper:

```javascript
const numbers = [1, 2, 3];

const result = await Array.fromAsync(numbers, async (num) => {
  await wait(100);
  return num * 10;
});

console.log(result);
```

Output:

```javascript
[10, 20, 30];
```

The mapper is awaited sequentially.

## **5. Senior React / JavaScript interview takeaway**

Remember these three distinctions:

1. `Promise.all()` – waits for all input promises to fulfill before returning the result array; promises execute concurrently.
2. `Array.fromAsync()` – asynchronously converts an iterable into an array, awaiting values and mapping sequentially.
3. `Promise.all()`**&#x20;vs&#x20;**`Array.fromAsync()` – neither is universally better; choose based on whether concurrent processing or sequential asynchronous iteration is required.

**One important clarification:** Neither approach mutates the original array. Both create a new result array.
