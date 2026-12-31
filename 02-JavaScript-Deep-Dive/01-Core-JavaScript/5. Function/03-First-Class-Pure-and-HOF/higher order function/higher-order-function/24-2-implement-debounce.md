# **2. Implement **`debounce()`

## **What is debounce?**

Debounce delays function execution until a specified amount of time has passed without another call.

**Real-world React scenario:** Search API integration.

When a user types:

```plaintext
R
Re
Rea
Reac
React
```

You don't want to call the search API five times.

You want to call it once after the user stops typing.

### **Implementation**

```javascript
function debounce(fn, delay) {
  let timer;

  return function (...args) {
    const context = this;

    clearTimeout(timer);

    timer = setTimeout(() => {
      fn.apply(context, args);
    }, delay);
  };
}
```

### **Example**

```javascript
function searchAPI(searchText) {
  console.log("API called:", searchText);
}

const debouncedSearch = debounce(searchAPI, 500);

debouncedSearch("R");
debouncedSearch("Re");
debouncedSearch("Rea");
debouncedSearch("Reac");
debouncedSearch("React");
```

Output after 500 ms without another call:

```plaintext
API called: React
```

### **Execution flow**

```plaintext

User types R
     |
     v
Start 500ms timer
     |
User types Re
     |
     v
Cancel previous timer
Start new timer
     |
User types React
     |
     v
Cancel previous timer
Start new timer
     |
500ms without typing
     |
     v
Execute searchAPI("React")

```

### **React example**

```javascript
import { useMemo, useEffect } from "react";

function SearchBox() {
  const search = useMemo(
    () =>
      debounce((value) => {
        console.log("Searching:", value);
      }, 500),
    []
  );

  useEffect(() => {
    return () => {
      clearTimeout(search.timer);
    };
  }, [search]);

  return (
    <input
      placeholder="Search products"
      onChange={(event) => search(event.target.value)}
    />
  );
}
```

The preceding example needs an exposed cancellation method to clear the timer properly. Here is the improved implementation:

```javascript
function debounce(fn, delay) {
  let timer;

  function debounced(...args) {
    const context = this;

    clearTimeout(timer);

    timer = setTimeout(() => {
      timer = undefined;
      fn.apply(context, args);
    }, delay);
  }

  debounced.cancel = () => {
    clearTimeout(timer);
    timer = undefined;
  };

  return debounced;
}
```

Now cleanup works:

```javascript
useEffect(() => {
  return () => search.cancel();
}, [search]);
```

**Important:** In production React applications, also consider aborting an in-flight search request when a newer search begins. Debouncing prevents excess request starts; it does not automatically cancel requests already sent.

### **Senior-level follow-up: Leading and trailing debounce**

- Leading: Execute immediately on the first call.
- Trailing: Execute after calls stop.
- Leading + trailing: Support both behaviors.

These options are common in utility libraries such as Lodash.

**Complexity:** O(1) additional state and O(1) work per invocation, excluding the callback.

