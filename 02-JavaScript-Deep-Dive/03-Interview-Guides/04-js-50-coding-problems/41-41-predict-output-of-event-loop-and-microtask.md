## **41. Predict output of event loop and microtask queue questions**

**Question 1:**

```javascript
console.log("Start");

setTimeout(() => console.log("Timer"), 0);

Promise.resolve().then(() => {
  console.log("Promise");
});

console.log("End");
```

Output:

```plaintext
Start
End
Promise
Timer
```

**Question 2:**

```javascript
console.log("A");

setTimeout(() => console.log("B"), 0);

Promise.resolve().then(() => {
  console.log("C");

  Promise.resolve().then(() => {
    console.log("D");
  });
});

console.log("E");
```

Output:

```plaintext
A
E
C
D
B
```

**Question 3:**

```javascript
setTimeout(() => console.log(1), 0);

Promise.resolve().then(() => console.log(2));

queueMicrotask(() => console.log(3));

console.log(4);
```

Output:

```plaintext
4
2
3
1
```

**Interview takeaway:** Synchronous code runs first. Microtasks are drained before the event loop proceeds to another task, subject to the host environment's rendering and scheduling rules.

# **Part 5: Advanced browser and React coding**

