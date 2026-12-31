# Generic Currying Implementation

### 21. Generic Currying Implementation

Currying transforms a function $f(a, b, c)$ into $f(a)(b)(c)$. It returns a new function until the total expected arity (`fn.length`) is satisfied:

```javascript
function curry(fn) {
  return function curried(...args) {
    if (args.length >= fn.length) {
      return fn.apply(this, args);
    }
    return function(...nextArgs) {
      return curried.apply(this, args.concat(nextArgs));
    };
  };
}

// Usage:
function sum(a, b, c) {
  return a + b + c;
}

const curriedSum = curry(sum);
curriedSum(1)(2)(3);    // 6
curriedSum(1, 2)(3);    // 6
curriedSum(1)(2, 3);    // 6

```

#### [JS: Answer for Basics and Tricky Questions](http://www.thatjsdude.com/interview/js2.html)

## [css: Basics and Tricky Questions](http://www.thatjsdude.com/interview/css.html)

21+ questions and answers
____________

1. ### What does `float` do?

`float` removes an element from the normal document flow and shifts it to the left or right edge of its containing block (or another floated element). Inline content and surrounding text flow around its opposite side. It was originally introduced to wrap text around images, though it was historically repurposed for multi-column grid layouts before Flexbox and Grid.

---

### 1 & 2. How can you clear sides of a floating element?

* **`clear` property:** Set on the sibling following the floated element (`clear: left`, `clear: right`, or `clear: both`) to push it below the floating elements.
* **Clearfix Hack:** Applied to the floating elements' parent container:

```css
.container::after {
  content: "";
  display: table;
  clear: both;
}

```

* **Block Formatting Context (BFC):** Setting `overflow: hidden`, `overflow: auto`, or `display: flow-root` on the parent container forces it to contain its floated children without extra markup.

---

