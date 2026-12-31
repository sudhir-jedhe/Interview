# **9. What is the difference between process.nextTick() and setImmediate()?**

Both schedule callbacks, but they execute at different points in Node.js execution.

### **process.nextTick()**

Schedules a callback in Node.js's next-tick queue.

It runs after the current JavaScript operation completes, before the Event Loop continues to the next phase.

```javascript
console.log("Start");

process.nextTick(() => {
  console.log("Next Tick");
});

console.log("End");
```

Output:

```plaintext
Start
End
Next Tick
```

### **setImmediate()**

Schedules a callback for the Check phase of the Event Loop.

```javascript
console.log("Start");

setImmediate(() => {
  console.log("Immediate");
});

console.log("End");
```

Output:

```plaintext
Start
End
Immediate
```

### **Comparison**

| Feature         | process.nextTick()                             | setImmediate()                       |
| --------------- | ---------------------------------------------- | ------------------------------------ |
| Queue           | Next-tick queue                                | Check phase                          |
| Execution       | Before continuing to the next Event Loop phase | During Check phase                   |
| Typical use     | Small deferred operations                      | Work deferred until after poll       |
| Starvation risk | Recursive scheduling can starve I/O            | Generally allows Event Loop progress |

### **Real-world scenario: Event-loop starvation**

```javascript
function recursiveNextTick() {
  process.nextTick(recursiveNextTick);
}

recursiveNextTick();
```

This continually schedules more next-tick callbacks.

As a result, the Event Loop may never get an opportunity to process I/O callbacks or timers.

**Important:** `process.nextTick()` is not itself an Event Loop phase.

### **Interview answer**

process.nextTick schedules a callback in Node.js's next-tick queue, which is processed before the Event Loop continues to its next phase.

setImmediate schedules a callback in the Check phase of the Event Loop.

I use setImmediate when I want to defer work and allow the Event Loop to make progress. I avoid recursive process.nextTick calls because they can starve I/O and delay other callbacks.

