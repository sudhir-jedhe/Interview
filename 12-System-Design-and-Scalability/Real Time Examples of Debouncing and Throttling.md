# **Debouncing vs Throttling – Real-Time JavaScript Examples**

Both techniques control how frequently a function executes when events happen repeatedly.

The main difference:

- **Debouncing:** Execute after the user stops triggering events for a specified time.
- **Throttling:** Execute at most once during a specified time interval.

## **1. Debouncing – Real-world examples**

[Auto-Complete and Predictive Search Features: Enhancing User Experience in Digital Interfaces - Page One Formula](https://images.openai.com/static-rsc-4/2em3KqeU7L7s2jbRvmS-2fYjcfGE0zoX-KQi20O0t1ThJGs60V74HM_G76wpmKQ9RZMbU3R9sNPs0DKV07Ak9MiLx4rp63sfmcJatKFaZ_OFlKL1n-_xdrqf5ZOLmrl_b-m0qZZF3XQ2-jikwbM4NIXXqFXRc4orPm0TFEeTuUk?purpose=inline)

[pageoneformula.com](https://pageoneformula.com/auto-complete-and-predictive-search-features/?utm_source=chatgpt.com)

Imagine a user searching for React tutorials.

They type:

```plaintext
R → Re → Rea → Reac → React
```

Without debouncing, five API requests might be sent.

With a 500ms debounce:

```plaintext
R       → No API call
Re      → No API call
Rea     → No API call
Reac    → No API call
React   → Wait 500ms
        → API call
```

### **Common real-world use cases**

1. Search autocomplete.
2. Form validation after typing.
3. Window resize calculations.
4. Saving drafts automatically.
5. Filtering large datasets.
6. Checking username availability.
7. Search suggestions.
8. Preventing repeated button-triggered actions.

### **JavaScript implementation**

```javascript
function debounce(callback, delay) {
  let timer;

  return function (...args) {
    clearTimeout(timer);

    timer = setTimeout(() => {
      callback.apply(this, args);
    }, delay);
  };
}
```

Usage:

```javascript
function searchAPI(value) {
  console.log("API called:", value);
}

const debouncedSearch = debounce(searchAPI, 500);

debouncedSearch("R");
debouncedSearch("Re");
debouncedSearch("Rea");
debouncedSearch("React");
```

Only the final call executes if no new call occurs during the 500ms waiting period.

## **2. Throttling – Real-world examples**

[Lenovo Yoga Slim 7x review: This is now my favorite Copilot+ PC | Tom's Guide](https://images.openai.com/static-rsc-4/FTot4Oq_RQ8ywfCkAJR1XkaqVRANT7ZxGBWj4dDaXPACMSZ36j_b5lkTm2K2RsQoDcdYoP2RtQaCT1Vp12KFAyOxl4rdXpPNH2uQoyCPA15N2Y-KsWl7fXoVKX8oMMSe_IDhiwxNzoXBqxZvNhjpxh5nZhRSROuR-tlvykYR7ws?purpose=inline)

[tomsguide.com](https://www.tomsguide.com/computing/laptops/lenovo-yoga-slim-7x-review?utm_source=chatgpt.com)

Imagine a user continuously scrolling a webpage.

The scroll event can fire many times per second.

Without throttling:

```plaintext
Scroll event → Function
Scroll event → Function
Scroll event → Function
Scroll event → Function
Scroll event → Function
```

With a 1-second throttle:

```plaintext
0 sec → Execute
1 sec → Execute
2 sec → Execute
3 sec → Execute
```

The function executes at most once per interval.

### **Common real-world use cases**

1. Scroll event handling.
2. Mouse movement tracking.
3. GPS location updates.
4. Window resize handling.
5. Analytics event reporting.
6. Continuous game input.
7. Periodic UI updates.
8. Monitoring dashboard updates.

### **JavaScript implementation**

```javascript
function throttle(callback, delay) {
  let lastExecution = 0;

  return function (...args) {
    const now = Date.now();

    if (now - lastExecution >= delay) {
      lastExecution = now;

      callback.apply(this, args);
    }
  };
}
```

Usage:

```javascript
function handleScroll() {
  console.log("Scroll handler executed");
}

const throttledScroll = throttle(handleScroll, 1000);

window.addEventListener("scroll", throttledScroll);
```

The function executes at most once per second while scrolling continues.

## **3. Debouncing vs Throttling – Visual comparison**

**Debouncing – Wait for inactivity**

Repeated events

One final execution

E

E

E

E

E

**Execute once**

**Throttling – Execute periodically**

Repeated events

Limited executions

—

—

—

—

Green = function execution. Grey = event ignored during the interval.

| Feature           | Debouncing              | Throttling                  |
| ----------------- | ----------------------- | --------------------------- |
| Execution         | After inactivity        | At controlled intervals     |
| Continuous events | Waits                   | Executes periodically       |
| API search        | Excellent               | Usually unsuitable          |
| Scroll handling   | Sometimes               | Excellent                   |
| Resize handling   | Often useful            | Often useful                |
| Main objective    | Reduce unnecessary work | Control execution frequency |

## **4. React example – Debounced search**

```typescript
import { useEffect, useState } from "react";

function Search() {
  const [query, setQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(query);
    }, 500);

    return () => clearTimeout(timer);
  }, [query]);

  useEffect(() => {
    if (!debouncedQuery.trim()) return;

    console.log("API request:", debouncedQuery);

    // Fetch API here
  }, [debouncedQuery]);

  return (
    <input
      value={query}
      onChange={(e) => setQuery(e.target.value)}
      placeholder="Search products..."
    />
  );
}

export default Search;
```

**Senior-level improvement:** Add `AbortController` to cancel the previous API request and protect against stale responses. Debouncing controls when requests start; cancellation controls requests already in progress.

## **5. React example – Throttled scroll**

```typescript
import { useEffect, useState } from "react";

function ScrollTracker() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    let lastExecution = 0;

    function handleScroll() {
      const now = Date.now();

      if (now - lastExecution >= 500) {
        lastExecution = now;
        setScrollY(window.scrollY);
      }
    }

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return <p>Scroll position: {scrollY}</p>;
}
```

For visual animations, consider `requestAnimationFrame()` instead of a timer-based throttle because it aligns updates with browser rendering.

## **6. Senior-level interview scenarios**

| Scenario                  | Best choice    | Why                                                     |
| ------------------------- | -------------- | ------------------------------------------------------- |
| Search autocomplete       | Debounce       | Wait until typing pauses                                |
| Scroll progress indicator | Throttle / RAF | Limit frequent updates                                  |
| Username availability     | Debounce       | Avoid requests per character                            |
| Resize calculations       | Debounce       | Calculate after resizing stops                          |
| GPS tracking              | Throttle       | Periodic updates                                        |
| Autosave editor           | Debounce       | Save after typing pauses                                |
| Mouse movement analytics  | Throttle       | Sample events                                           |
| Submit payment            | Neither        | Use synchronous in-flight guard and backend idempotency |

## **7. Test your understanding**

**Choose the correct technique**

**1. User types 10 characters quickly in a search box. You want one API request after typing stops.**

Debounce

Throttle

**2. A user continuously scrolls a page. You want to update progress at most every 200ms.**

Debounce

Throttle

**3. An editor should save a draft after the user pauses typing for one second.**

Debounce

Throttle

**4. A GPS tracker should publish location updates periodically while moving.**

Debounce

Throttle

Check answers

**Interview one-liner:**

- Debouncing: _I execute a function only after a specified period of inactivity._
- Throttling: _I limit a function to execute at most once within a specified time interval._
