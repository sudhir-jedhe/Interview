# 6. Avoiding Layout Thrashing

The biggest performance killer is:

```text
Read
Write
Read
Write
Read
Write
```

Example:

```javascript
for (let i = 0; i < 1000; i++) {
  div.style.width = i + "px";

  console.log(div.offsetWidth);
}
```

Every:

```javascript
offsetWidth;
```

forces the browser to flush pending layout work immediately. [4](https://blog.carlosrojas.dev/performance-optimization-in-dom-manipulation-6669ae153847)[5](https://www.softwarepatternslexicon.com/patterns-js/13/4/)

Called:

```text
Forced Synchronous Layout
```

or

```text
Layout Thrashing
```

---

