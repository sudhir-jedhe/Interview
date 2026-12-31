# 1. Direct DOM Updates

## Example

```javascript
const div = document.getElementById("app");

div.textContent = "Hello";
```

---

## How It Works

```text
JavaScript
    ↓
Real DOM
    ↓
Style Recalc
    ↓
Layout
    ↓
Paint
```

Every change immediately touches the live DOM.

---

## Advantages

### Fastest for Small Changes

```javascript
button.textContent = "Save";
```

No abstraction.

No diffing.

No extra memory.

---

### Minimal Memory Usage

```text
Only Real DOM exists
```

No duplicate tree.

---

### Predictable

What you change:

```javascript
element.style.color = "red";
```

is exactly what happens.

---

## Disadvantages

### Frequent Updates Become Expensive

Bad:

```javascript
for (let i = 0; i < 1000; i++) {
  list.appendChild(item);
}
```

Many DOM insertions can trigger repeated browser work. [2](https://dev.to/alex_aslam/optimizing-dom-updates-in-javascript-for-better-performance-90k)[3](https://blog.carlosrojas.dev/performance-optimization-in-dom-manipulation-6669ae153847)

---

### Layout Thrashing Risk

```javascript
read;
write;
read;
write;
```

Example:

```javascript
el.style.width = "300px";

console.log(el.offsetWidth);
```

Can force synchronous layouts repeatedly. [2](https://dev.to/alex_aslam/optimizing-dom-updates-in-javascript-for-better-performance-90k)[3](https://blog.carlosrojas.dev/performance-optimization-in-dom-manipulation-6669ae153847)

---

## Best For

```text
Simple Websites
Small Components
One-off Updates
Widget Libraries
```

---

