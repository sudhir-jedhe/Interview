# 2. Forced Synchronous Layout

## Definition

A forced synchronous layout occurs when JavaScript asks the browser for layout information before the browser planned to calculate it.

Normally:

```text
JS
↓
Style
↓
Layout
↓
Paint
```

Browser batches everything.

But this code breaks batching:

```javascript
element.style.width = "500px";

console.log(element.offsetWidth);
```

The browser must immediately stop:

```text
JavaScript
↓
Force Layout NOW
↓
Return Width
↓
Continue JS
```

This is called:

```text
Forced Reflow
Forced Synchronous Layout
```

[3](https://www.debugbear.com/blog/forced-reflows)[5](https://gist.github.com/paulirish/5d52fb081b3570c81e3a)

---

## Common APIs That Force Layout

```javascript
offsetWidth;
offsetHeight;
offsetTop;
offsetLeft;

clientWidth;
clientHeight;

scrollWidth;
scrollHeight;

getBoundingClientRect();

scrollTop;
scrollLeft;
```

Many layout metrics force recalculation. [5](https://gist.github.com/paulirish/5d52fb081b3570c81e3a)[3](https://www.debugbear.com/blog/forced-reflows)

---

