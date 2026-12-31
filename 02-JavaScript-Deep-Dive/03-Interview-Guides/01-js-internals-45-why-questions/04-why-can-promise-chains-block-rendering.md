# Why can Promise chains block rendering?

## **4. Why can Promise chains block rendering?**

Promise callbacks execute as microtasks.

If a Promise chain continuously schedules more microtasks, the browser may not get an opportunity to render.

```javascript
function blockWithMicrotasks() {
  Promise.resolve().then(() => {
    blockWithMicrotasks();
  });
}

blockWithMicrotasks();
```

This continuously schedules microtasks and can starve rendering.

Better approach for large workloads:

```javascript
function processItems(items) {
  let index = 0;

  function processChunk() {
    const end = Math.min(index + 100, items.length);

    while (index < end) {
      processItem(items[index]);
      index++;
    }

    if (index < items.length) {
      setTimeout(processChunk, 0);
    }
  }

  processChunk();
}
```

For production applications, consider a Web Worker for CPU-intensive work.

