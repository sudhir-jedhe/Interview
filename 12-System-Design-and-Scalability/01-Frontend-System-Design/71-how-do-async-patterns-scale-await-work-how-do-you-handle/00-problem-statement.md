# **How do async/await work in JavaScript? How do you handle errors?**

This is a very common Senior JavaScript and React interview question.

## **1. What is async/await?**

`async/await` is a way to write asynchronous JavaScript code that looks similar to synchronous code.

It makes working with Promises easier and improves code readability.

- `async` makes a function return a Promise.
- `await` pauses execution of the surrounding async function until the Promise settles.
- JavaScript's main thread is not blocked while waiting for the Promise.

### **Example without async/await (using Promises)**

```javascript
function getUser() {
  fetch("https://api.example.com/users/1")
    .then(response => response.json())
    .then(data => {
      console.log(data);
    })
    .catch(error => {
      console.error(error);
    });
}

getUser();
```

### **Same example using async/await**

```javascript
async function getUser() {
  try {
    const response = await fetch(
      "https://api.example.com/users/1"
    );

    const data = await response.json();

    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

getUser();
```

Both approaches handle asynchronous operations using Promises.

## **2. How does async/await work internally?**

Let's understand step by step.

```javascript
async function getData() {
  console.log("Step 1");

  const result = await fetchData();

  console.log("Step 2", result);
}

console.log("Start");

getData();

console.log("End");
```

Assume `fetchData()` returns a Promise that resolves after one second.

<details><summary>Show Output</summary>


```plaintext
Start
Step 1
End
Step 2 [result]
```

**Why does this happen?**

1. JavaScript executes `console.log("Start")`.
2. Calls `getData()`.
3. Prints `Step 1`.
4. Encounters `await` and suspends the async function.
5. JavaScript continues executing the remaining synchronous code.
6. Prints `End`.
7. When the Promise settles, the async function resumes through the microtask queue.
8. Prints `Step 2`.

**Execution flow**

1. Call async function.
2. Execute synchronous statements.
3. Encounter `await` and suspend the function.
4. Continue executing other JavaScript.
5. Promise settles.
6. Resume async function through the microtask queue.

**Interview point:** `await` does not block the JavaScript main thread. It suspends only the current async function.


</details>

## **3. How do you handle errors in async/await?**

There are three common approaches.

