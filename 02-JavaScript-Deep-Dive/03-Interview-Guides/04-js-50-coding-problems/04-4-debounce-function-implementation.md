# Debounce function implementation

## **4. Debounce function implementation**

**Problem:** Execute a function only after a specified period of inactivity.

```javascript
function debounce(callback, delay) {
  let timer;

  return function (...args) {
    const context = this;

    clearTimeout(timer);

    timer = setTimeout(() => {
      callback.apply(context, args);
    }, delay);
  };
}

function search(query) {
  console.log("API call:", query);
}

const debouncedSearch = debounce(search, 500);

debouncedSearch("R");
debouncedSearch("Re");
debouncedSearch("React");
```

Output after 500 ms:

```plaintext
API call: React
```

**Real-world usage:**

- Search input.
- Form validation.
- Autosave.
- Window resize.

**Senior-level optimization:** Support cancellation and immediate execution.

```javascript
function debounceAdvanced(callback, delay) {
  let timer;

  function debounced(...args) {
    clearTimeout(timer);

    timer = setTimeout(() => {
      callback.apply(this, args);
    }, delay);
  }

  debounced.cancel = () => {
    clearTimeout(timer);
    timer = undefined;
  };

  debounced.flush = function (...args) {
    clearTimeout(timer);
    timer = undefined;

    return callback.apply(this, args);
  };

  return debounced;
}
```

Note: `flush()` above invokes the callback with the arguments passed to `flush()`, not necessarily the last arguments supplied to the debounced function. A production implementation should retain those arguments and context.

**Complexity:** O(1) per invocation, excluding callback execution.

