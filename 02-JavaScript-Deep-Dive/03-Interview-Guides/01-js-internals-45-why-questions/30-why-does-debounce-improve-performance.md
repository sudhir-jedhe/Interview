# Why does debounce improve performance?

## **30. Why does debounce improve performance?**

Debouncing delays execution until events stop occurring for a specified duration.

Example: Search box.

Without debounce:

```plaintext
r
re
rea
reac
react

5 API requests
```

With 400 ms debounce:

```plaintext
react

1 API request
```

Implementation:

```javascript
function debounce(fn, delay) {
  let timer;

  return function (...args) {
    clearTimeout(timer);

    timer = setTimeout(() => {
      fn.apply(this, args);
    }, delay);
  };
}
```

Useful for:

- Search.
- Autosave.
- Form validation.
- Resize handling.

