# What are Microtasks vs Macrotasks in JavaScript?

## **What are Microtasks vs Macrotasks in JavaScript?**

JavaScript uses an **Event Loop** to manage asynchronous operations. It handles two important types of queued tasks:

- **Microtasks:** High-priority tasks that execute immediately after the current synchronous code finishes.
- **Macrotasks (tasks):** Tasks that execute in a later event-loop iteration, after the microtask queue has been drained.

### **1. Microtasks**

Microtasks are queued for execution after the current call stack becomes empty, before the browser moves on to the next task.

**Common examples:**

- `Promise.then()`
- `Promise.catch()`
- `Promise.finally()`
- `queueMicrotask()`
- `MutationObserver` callbacks

### **2. Macrotasks**

Macrotasks are scheduled as regular event-loop tasks. The browser selects a task, executes it, and then performs a microtask checkpoint before moving on.

**Common examples:**

- `setTimeout()`
- `setInterval()`
- DOM events such as `click`
- Initial script execution
- Message events

### **3. Real JavaScript example**

```javascript
console.log("1. Start");

setTimeout(() => {
  console.log("2. setTimeout");
}, 0);

Promise.resolve().then(() => {
  console.log("3. Promise");
});

queueMicrotask(() => {
  console.log("4. queueMicrotask");
});

console.log("5. End");
```

Output

```plaintext
1. Start
5. End
3. Promise
4. queueMicrotask
2. setTimeout
```

**Why does this happen?**

## **Execution order**

1. **Synchronous code executes first**

   `Start` and `End` are printed.
2. **Microtask queue executes**

   Promise callback runs, followed by `queueMicrotask()`.
3. **Macrotask queue executes**

   The `setTimeout()` callback runs.

**Important:** `setTimeout(callback, 0)` does not mean the callback executes immediately. It means the callback becomes eligible to run after its delay, when the event loop can process it.

### **4. Real-world React scenario**

Imagine a banking dashboard where a user clicks a button to fetch account details.

```javascript
function fetchAccountDetails() {
  console.log("1. Button clicked");

  Promise.resolve().then(() => {
    console.log("2. Update UI state");
  });

  setTimeout(() => {
    console.log("3. Show notification");
  }, 0);

  console.log("4. Request initiated");
}
```

Output:

```plaintext
1. Button clicked
4. Request initiated
2. Update UI state
3. Show notification
```

Here:

- Synchronous code runs first.
- Promise callback executes as a microtask.
- Timer callback executes as a macrotask.

In a real React application, state updates may be batched and scheduled by React, so don't assume every state update produces an immediate DOM update.

### **5. Microtasks vs Macrotasks**

| Feature        | Microtasks               | Macrotasks                           |
| -------------- | ------------------------ | ------------------------------------ |
| Priority       | Higher                   | Lower relative to pending microtasks |
| Execution      | After current stack      | In a later task                      |
| Examples       | Promise, queueMicrotask  | setTimeout, setInterval              |
| Queue behavior | Drained before next task | One task selected at a time          |
| Common use     | Promise callbacks        | Timers, user events                  |

### **6. Important interview question**

**What happens if a microtask continuously schedules another microtask?**

```javascript
function repeat() {
  queueMicrotask(repeat);
}

repeat();

setTimeout(() => {
  console.log("Timer executed");
}, 0);
```

The timer may never execute because the microtask queue never becomes empty. This can starve the event loop and prevent the browser from processing other tasks or rendering updates.

### **7. Interview-ready answer**

"Microtasks and macrotasks are two types of asynchronous work managed by the JavaScript event loop. Synchronous code executes first. Once the call stack is empty, JavaScript drains the microtask queue, which includes Promise callbacks and queueMicrotask. After that, the event loop can process another macrotask, such as setTimeout or a click event. This is why Promise callbacks generally execute before setTimeout callbacks, even when the timer delay is zero."

### **Quick interview quiz**

**1. Which executes first after synchronous code finishes?**

setTimeout

Promise.then()

Both at the same time

Correct — Promise callbacks are microtasks and run before the next timer task.

**2. What is the output order?**

A, C, B

A, B, C

B, A, C

Incorrect — Synchronous A runs first, Promise microtask C next, then timer B.

**3. Can an endless chain of microtasks delay a timer?**

Yes

No

Correct — The event loop drains microtasks before moving to the next task.

Submit answers

**Your score: 2/3**
