### **Solution 2: Use focusout and relatedTarget**

```javascript
autocomplete.addEventListener("focusout", (event) => {
  if (!autocomplete.contains(event.relatedTarget)) {
    hideSuggestions();
  }
});
```

This hides the suggestions only when focus moves outside the entire autocomplete component.

### **Which approach is better?**

Use both where appropriate:

- `pointerdown` prevents premature focus loss during selection.
- `focusout` handles focus leaving the entire component.

For touch and keyboard behavior, test the component across supported browsers and devices.

## **8. How would you implement pagination or infinite scrolling for suggestions?**

<details><summary>Show Answer</summary>


For large datasets, loading every suggestion at once is inefficient.

Instead, load suggestions in pages.

For example:

```plaintext
Page 1 → 10 suggestions
Page 2 → 10 suggestions
Page 3 → 10 suggestions
```


</details>

### **Pagination implementation**

```javascript
let currentPage = 1;
let hasMore = true;
let isLoading = false;
let currentQuery = "";

async function loadSuggestions(query, page = 1) {
  if (isLoading || !hasMore) {
    return;
  }

  isLoading = true;

  try {
    const response = await fetch(
      `/api/suggestions?q=${encodeURIComponent(query)}&page=${page}`
    );

    if (!response.ok) {
      throw new Error("Failed to load suggestions");
    }

    const data = await response.json();

    if (query !== currentQuery) {
      return;
    }

    appendSuggestions(data.items);

    currentPage = page;
    hasMore = data.hasMore;
  } catch (error) {
    console.error(error);
  } finally {
    isLoading = false;
  }
}
```

### **Infinite scrolling with IntersectionObserver**

```javascript
const observer = new IntersectionObserver(
  (entries) => {
    if (entries[0].isIntersecting) {
      loadSuggestions(currentQuery, currentPage + 1);
    }
  },
  {
    root: suggestionArea,
    threshold: 0.1,
  }
);

observer.observe(loadMoreElement);
```

Here, `loadMoreElement` is a sentinel element at the bottom of the suggestion list.

### **Important edge cases**

- Reset pagination when the search query changes.
- Prevent duplicate requests.
- Handle API failures.
- Stop when no more results are available.
- Ignore responses belonging to older queries.
- Avoid duplicate suggestions across pages.

**Interview takeaway:** Use `IntersectionObserver` rather than continuously checking scroll position when implementing infinite scrolling.

## **9. How would you cache previous search results?**

<details><summary>Show Answer</summary>


Use a JavaScript `Map` to store results by search query.

When the user searches for the same query again, return the cached response instead of calling the API.


</details>

### **Basic implementation**

```javascript
const cache = new Map();

async function fetchSuggestions(query) {
  const key = query.trim().toLowerCase();

  // Check cache
  if (cache.has(key)) {
    console.log("Returning cached results");
    return cache.get(key);
  }

  // Fetch from API
  const response = await getSuggestions(key);

  // Store results
  cache.set(key, response);

  return response;
}
```

Usage:

```javascript
const first = await fetchSuggestions("react");
// API request

const second = await fetchSuggestions("react");
// Cached response
```

### **Production considerations**

A simple cache can grow indefinitely and return stale data.

A more complete implementation can use TTL (time to live) and a maximum cache size.

```javascript
function createCache(maxSize = 100, ttl = 60_000) {
  const cache = new Map();

  return {
    get(key) {
      const entry = cache.get(key);

      if (!entry) return undefined;

      if (Date.now() - entry.timestamp > ttl) {
        cache.delete(key);
        return undefined;
      }

      // Refresh insertion order for LRU behavior
      cache.delete(key);
      cache.set(key, entry);

      return entry.value;
    },

    set(key, value) {
      cache.delete(key);

      cache.set(key, {
        value,
        timestamp: Date.now(),
      });

      if (cache.size > maxSize) {
        const oldestKey = cache.keys().next().value;
        cache.delete(oldestKey);
      }
    },
  };
}
```

Usage:

```javascript
const suggestionCache = createCache(100, 60_000);

async function fetchSuggestions(query) {
  const key = query.trim().toLowerCase();

  const cached = suggestionCache.get(key);

  if (cached !== undefined) {
    return cached;
  }

  const result = await getSuggestions(key);

  suggestionCache.set(key, result);

  return result;
}
```

**Interview takeaway:** A production cache should consider TTL, maximum size, stale data, and cache invalidation.

## **10. How would you make the component accessible to keyboard and screen-reader users?**

<details><summary>Show Answer</summary>


An autocomplete should support keyboard interaction and communicate its state to assistive technologies.

Important accessibility features:

| Attribute / key            | Purpose                                      |
| -------------------------- | -------------------------------------------- |
| `role="combobox"`          | Identifies the input as a combobox           |
| `aria-expanded`            | Communicates whether suggestions are visible |
| `aria-controls`            | Identifies the suggestion list               |
| `aria-autocomplete="list"` | Describes the autocomplete behavior          |
| `role="listbox"`           | Identifies the suggestion container          |
| `role="option"`            | Identifies each suggestion                   |
| `aria-selected`            | Communicates the active selection            |
| `aria-activedescendant`    | Identifies the active option                 |


</details>

### **Keyboard interactions**

| Key        | Expected behavior           |
| ---------- | --------------------------- |
| Arrow Down | Move to next suggestion     |
| Arrow Up   | Move to previous suggestion |
| Enter      | Select active suggestion    |
| Escape     | Close suggestions           |
| Tab        | Move focus normally         |

### **Example accessible HTML**

```html
<label for="search">Search products</label>

<input
  id="search"
  type="search"
  role="combobox"
  aria-autocomplete="list"
  aria-expanded="false"
  aria-controls="suggestion-list"
  aria-activedescendant=""
/>

<ul id="suggestion-list" role="listbox">
  <li id="option-1" role="option" aria-selected="false">
    React Developer
  </li>

  <li id="option-2" role="option" aria-selected="false">
    React Native Developer
  </li>
</ul>

<div role="status" aria-live="polite"></div>
```

### **Live announcements**

Use an `aria-live` region to announce loading, errors, and result counts.

```html
<div id="status" role="status" aria-live="polite"></div>
```

```javascript
function announce(message) {
  document.getElementById("status").textContent = message;
}

announce("Loading suggestions");

announce("5 suggestions available");

announce("No suggestions found");
```

**Interview takeaway:** Accessibility is not just adding ARIA attributes. The component must also support keyboard navigation, focus management, understandable announcements, and predictable behavior.

# **Final senior interview revision**

These are the main concepts the interviewer is testing:

| Topic            | Key concept                             |
| ---------------- | --------------------------------------- |
| DOM events       | `input` vs `keyup`                      |
| Async JavaScript | Promise execution and response ordering |
| Race conditions  | Request ID / AbortController            |
| Performance      | Debouncing and throttling               |
| Security         | XSS and `textContent`                   |
| DOM events       | Event delegation and bubbling           |
| Browser behavior | Focus, blur, pointerdown, click         |
| Large datasets   | Pagination and IntersectionObserver     |
| Data structures  | Map-based caching                       |
| Accessibility    | ARIA and keyboard navigation            |

## **Practice challenge**

Try implementing the following additional requirement without looking at the earlier solution:

**Scenario:** The user types `react`, selects a suggestion, then immediately types `redux`. The old `react` API response arrives after the `redux` response.

Your implementation must:

- Display only `redux` suggestions.
- Cancel the previous request where possible.
- Clear the previous active keyboard selection.
- Avoid displaying an outdated error.
- Keep focus behavior correct.

This combines the most important senior-level concepts from the autocomplete problem.

# **Senior JavaScript Interview: Autocomplete Race Condition**

**Scenario:** The user searches for `react`, selects a suggestion, and immediately searches for `redux`. The `react` API response arrives after the `redux` response.

We need to guarantee that **only the latest query can update the UI**.

## **1. Complete implementation**

### **HTML**

```html
<div class="search-container">
  <input
    id="searchInput"
    type="text"
    role="combobox"
    aria-autocomplete="list"
    aria-expanded="false"
    aria-controls="suggestions"
    aria-activedescendant=""
    placeholder="Search..."
    autocomplete="off"
  />

  <ul id="suggestions" role="listbox"></ul>

  <div
    id="status"
    role="status"
    aria-live="polite"
  ></div>
</div>
```

### **JavaScript**

```javascript
(() => {
  const input = document.getElementById("searchInput");
  const list = document.getElementById("suggestions");
  const status = document.getElementById("status");

  let controller = null;
  let requestId = 0;
  let debounceTimer = null;

  let suggestions = [];
  let activeIndex = -1;

  // -----------------------------
  // UI helpers
  // -----------------------------

  function showSuggestions() {
    input.setAttribute("aria-expanded", "true");
  }

  function hideSuggestions() {
    list.replaceChildren();
    input.setAttribute("aria-expanded", "false");
    input.removeAttribute("aria-activedescendant");

    suggestions = [];
    activeIndex = -1;
  }

  function clearActiveSelection() {
    activeIndex = -1;
    input.removeAttribute("aria-activedescendant");

    list.querySelectorAll('[role="option"]').forEach((item) => {
      item.setAttribute("aria-selected", "false");
    });
  }

  function renderSuggestions(data) {
    list.replaceChildren();

    suggestions = data;
    activeIndex = -1;

    if (data.length === 0) {
      status.textContent = "No suggestions found";
      return;
    }

    status.textContent = "";

    const fragment = document.createDocumentFragment();

    data.forEach((item, index) => {
      const li = document.createElement("li");

      li.id = `suggestion-${index}`;
      li.setAttribute("role", "option");
      li.setAttribute("aria-selected", "false");
      li.className = "suggestion-item";
      li.textContent = item;

      fragment.appendChild(li);
    });

    list.appendChild(fragment);
  }

  function setActiveSelection(index) {
    if (index < 0 || index >= suggestions.length) return;

    clearActiveSelection();

    activeIndex = index;

    const activeItem = list.children[index];

    activeItem.setAttribute("aria-selected", "true");

    input.setAttribute(
      "aria-activedescendant",
      activeItem.id
    );

    activeItem.scrollIntoView({
      block: "nearest",
    });
  }

  // -----------------------------
  // Request cancellation
  // -----------------------------

  function cancelPreviousRequest() {
    if (controller) {
      controller.abort();
      controller = null;
    }
  }

  // -----------------------------
  // API request
  // -----------------------------

  async function fetchSuggestions(query, currentRequestId) {
    cancelPreviousRequest();

    const currentController = new AbortController();
    controller = currentController;

    try {
      status.textContent = "Loading...";

      const response = await fetch(
        `/api/suggestions?q=${encodeURIComponent(query)}`,
        {
          signal: currentController.signal,
        }
      );

      if (!response.ok) {
        throw new Error("Unable to fetch suggestions");
      }

      const data = await response.json();

      // Ignore outdated responses.
      if (currentRequestId !== requestId) return;

      if (!Array.isArray(data)) {
        throw new Error("Invalid API response");
      }

      renderSuggestions(data);
    } catch (error) {
      // Ignore aborted requests.
      if (error.name === "AbortError") return;

      // Ignore errors belonging to outdated requests.
      if (currentRequestId !== requestId) return;

      hideSuggestions();
      status.textContent = "Something went wrong. Try again.";
    } finally {
      // Only the latest request can clear its controller.
      if (currentRequestId === requestId) {
        controller = null;
      }
    }
  }

  // -----------------------------
  // Search handling
  // -----------------------------

  function handleSearch() {
    const query = input.value.trim();

    // Every new search invalidates older requests.
    const currentRequestId = ++requestId;

    clearTimeout(debounceTimer);
    cancelPreviousRequest();

    // Reset old suggestions and keyboard selection.
    hideSuggestions();
    status.textContent = "";

    if (!query) {
      status.textContent = "";
      return;
    }

    showSuggestions();

    debounceTimer = setTimeout(() => {
      fetchSuggestions(query, currentRequestId);
    }, 200);
  }

  // -----------------------------
  // Keyboard navigation
  // -----------------------------

  input.addEventListener("keydown", (event) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();

      if (suggestions.length === 0) return;

      const nextIndex =
        activeIndex < suggestions.length - 1
          ? activeIndex + 1
          : 0;

      setActiveSelection(nextIndex);
    }

    if (event.key === "ArrowUp") {
      event.preventDefault();

      if (suggestions.length === 0) return;

      const previousIndex =
        activeIndex > 0
          ? activeIndex - 1
          : suggestions.length - 1;

      setActiveSelection(previousIndex);
    }

    if (event.key === "Enter" && activeIndex !== -1) {
      event.preventDefault();
      selectSuggestion(activeIndex);
    }

    if (event.key === "Escape") {
      hideSuggestions();
      status.textContent = "";
    }
  });

  // -----------------------------
  // Select suggestion
  // -----------------------------

  function selectSuggestion(index) {
    if (
      !Number.isInteger(index) ||
      index < 0 ||
      index >= suggestions.length
    ) {
      return;
    }

    const selectedValue = suggestions[index];

    // Invalidate pending requests.
    requestId++;

    clearTimeout(debounceTimer);
    cancelPreviousRequest();

    input.value = selectedValue;

    hideSuggestions();
    status.textContent = "";

    // Keep input focused after selection.
    input.focus();
  }

  // -----------------------------
  // Event handling
  // -----------------------------

  input.addEventListener("input", handleSearch);

  // Prevent blur before clicking a suggestion.
  list.addEventListener("pointerdown", (event) => {
    if (event.target.closest('[role="option"]')) {
      event.preventDefault();
    }
  });

  // Event delegation.
  list.addEventListener("click", (event) => {
    const item = event.target.closest('[role="option"]');

    if (!item || !list.contains(item)) return;

    const index = Array.from(list.children).indexOf(item);

    selectSuggestion(index);
  });

  // Hide only when focus leaves the search component.
  document.addEventListener("focusin", (event) => {
    if (
      !event.target.closest(".search-container")
    ) {
      hideSuggestions();
    }
  });
})();
```

## **2. How this handles the race condition**

Consider this sequence:

1. **User types **`react`

   Request ID: 1

   API request starts.
2. **User selects a suggestion**

   Request ID: 2

   Previous request is invalidated and aborted. Input receives the selected value.
3. **User types **`redux`

   Request ID: 3

   Old suggestions and active keyboard selection are cleared. New request starts after debounce.
4. **Redux response arrives**

   Accepted

   Request ID matches. Render `redux` suggestions.
5. **Old React response arrives**

   Ignored

   Request ID does not match. It cannot update the UI.

## **3. Why use both AbortController and requestId?**

| Mechanism          | Responsibility                                       |
| ------------------ | ---------------------------------------------------- |
| `AbortController`  | Attempts to stop unnecessary network work            |
| `requestId`        | Prevents stale responses from updating the UI        |
| `clearTimeout`     | Prevents an outdated debounced request from starting |
| `activeIndex = -1` | Clears old keyboard selection                        |
| `input.focus()`    | Keeps focus on the search input after selection      |

**Important senior-level point:** Aborting a request alone is not sufficient. A response may already have completed, or the asynchronous work may not support cancellation. The request ID is the final safeguard against stale UI updates.

## **4. Interview edge cases**

1\. What if the API returns an empty array?

- Display "No suggestions found."

2\. What if the old API request fails after the new request succeeds?

- Ignore the old error using the request ID check.

3\. What if the user clears the input while a request is pending?

- Increment the request ID, abort the request, and clear suggestions.

4\. What if the user selects a suggestion while another request is pending?

- Invalidate the request, abort it, and keep focus on the input.

5\. What if the user presses Arrow Down before results arrive?

- Do nothing because there are no suggestions to navigate.

**Senior interview takeaway:** Use cancellation to save resources and request identity checks to guarantee UI correctness. These solve two different problems.
