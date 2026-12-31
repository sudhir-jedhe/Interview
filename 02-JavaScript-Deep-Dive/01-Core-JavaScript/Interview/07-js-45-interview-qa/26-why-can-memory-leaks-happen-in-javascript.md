# Why can memory leaks happen in JavaScript?

#### 26. Why can memory leaks happen in JavaScript?

JavaScript manages memory automatically using a Garbage Collector.

However, if an application accidentally maintains **unintended references** to unused objects in a reachable path from the Global Root Object, the Garbage Collector cannot reclaim that memory, causing memory usage to climb over time.

```javascript
// Unintended Global Variable Leak
function leak() {
  leakedGlobal = new Array(1000000); // Forgotten 'var/let/const' creates window.leakedGlobal
}

leak();
console.log(window.leakedGlobal.length); // Memory cannot be garbage collected!

```

---

