# 1. Layout Thrashing

## Definition

Layout thrashing occurs when JavaScript repeatedly alternates between:

```text
DOM Writes
↓
DOM Reads
↓
DOM Writes
↓
DOM Reads
```

Each read forces the browser to recalculate layout before continuing execution. [1](https://www.css-animation.com/core-css-animation-fundamentals/hardware-accelerated-properties/avoiding-layout-thrashing-in-css-animations/)[2](https://web.dev/articles/avoid-large-complex-layouts-and-layout-thrashing)

---

## Bad Example

```javascript
for (let i = 0; i < 1000; i++) {
  element.style.width = i + "px"; // Write

  console.log(element.offsetWidth); // Read
}
```

Flow:

```text
Write
↓
Layout
↓
Read

Write
↓
Layout
↓
Read
```

1000 times.

Result:

❌ High CPU

❌ Dropped frames

❌ Slow scrolling

❌ Input lag

[1](https://www.css-animation.com/core-css-animation-fundamentals/hardware-accelerated-properties/avoiding-layout-thrashing-in-css-animations/)[3](https://www.debugbear.com/blog/forced-reflows)

---

<details><summary>Show Solution</summary>


Separate reads from writes.

```javascript
const width = element.offsetWidth; // Read

for (let i = 0; i < 1000; i++) {
  element.style.width = width + i + "px";
}
```

```text
Read Once
↓
Write Many
```

Much more efficient. [4](https://stackoverflow.com/questions/3397161/should-i-use-document-createdocumentfragment-or-document-createelement)[1](https://www.css-animation.com/core-css-animation-fundamentals/hardware-accelerated-properties/avoiding-layout-thrashing-in-css-animations/)

---


</details>

