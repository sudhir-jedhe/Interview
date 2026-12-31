# 1. Event Loop, Microtasks vs Macrotasks

JavaScript is **single-threaded**, meaning it executes one task at a time using:

```text
Call Stack
↓
Microtask Queue
↓
Macrotask Queue
↓
Event Loop
```

The event loop continuously checks whether the call stack is empty and then processes queued work. Microtasks have higher priority than macrotasks. [\[dev.to\]](https://dev.to/satishjaiswal/javascript-event-loop-explained-macrotasks-microtasks-and-asyncawait-made-simple-22cd), [\[developer....ozilla.org\]](https://developer.mozilla.org/en-US/docs/Web/API/HTML_DOM_API/Microtask_guide), [\[tutorialre...erence.com\]](https://tutorialreference.com/javascript/browser-and-events/miscellaneous-browser/javascript-event-loop-microtasks-macrotasks)

---

## Execution Flow

```text
Sync Code
↓
Microtasks
↓
Rendering
↓
Macrotasks
```

After a task finishes, the browser drains the microtask queue before moving to the next macrotask. [\[developer....ozilla.org\]](https://developer.mozilla.org/en-US/docs/Web/API/HTML_DOM_API/Microtask_guide), [\[tutorialre...erence.com\]](https://tutorialreference.com/javascript/browser-and-events/miscellaneous-browser/javascript-event-loop-microtasks-macrotasks)

---

## Microtasks

Examples:

```js
Promise.then()
catch()
finally()

queueMicrotask()

async/await continuation
```

Promise callbacks, `queueMicrotask`, and code after `await` run in the microtask queue. [\[dev.to\]](https://dev.to/satishjaiswal/javascript-event-loop-explained-macrotasks-microtasks-and-asyncawait-made-simple-22cd), [\[developer....ozilla.org\]](https://developer.mozilla.org/en-US/docs/Web/API/HTML_DOM_API/Microtask_guide)

---

## Macrotasks

Examples:

```js
setTimeout()

setInterval()

DOM Events

Network callbacks
```

These are scheduled in the task (macrotask) queue. [\[dev.to\]](https://dev.to/satishjaiswal/javascript-event-loop-explained-macrotasks-microtasks-and-asyncawait-made-simple-22cd), [\[developer....ozilla.org\]](https://developer.mozilla.org/en-US/docs/Web/API/HTML_DOM_API/Microtask_guide)

---

## Interview Example

```js
console.log("1");

setTimeout(() => {
  console.log("2");
}, 0);

Promise.resolve().then(() => {
  console.log("3");
});

console.log("4");
```

Output:

```text
1
4
3
2
```

Why?

```text
Sync Code:
1
4

Microtasks:
3

Macrotasks:
2
```

Microtasks run before macrotasks. [\[dev.to\]](https://dev.to/antonov_mike/event-loop-call-stack-web-api-task-queue-microtask-queue-1eb2), [\[dev.to\]](https://dev.to/satishjaiswal/javascript-event-loop-explained-macrotasks-microtasks-and-asyncawait-made-simple-22cd)

---

