# Why does debounce improve performance?

#### 30. Why does debounce improve performance?

Debouncing delays the execution of a function until a specified time delay has elapsed since the **last time the event was triggered**.

It prevents high-frequency events (such as keypresses in a search input) from triggering dozens of unnecessary network requests or expensive layout recalculations.

```javascript
function debounce(fn, delay) {
  let timer;
  return function (...args) {
    clearTimeout(timer); // Reset timer on every rapid event trigger
    timer = setTimeout(() => fn.apply(this, args), delay);
  };
}

const handleSearchInput = debounce((query) => {
  console.log('API call made for:', query);
}, 300);

```

---

