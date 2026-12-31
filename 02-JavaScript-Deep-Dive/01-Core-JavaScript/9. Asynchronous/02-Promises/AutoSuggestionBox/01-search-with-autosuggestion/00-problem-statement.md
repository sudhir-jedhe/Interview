The problem statement reads as:

Create an **Auto Suggestion Box** in Vanilla JS
Create a suggestion area bottom to the input box that shows the suggestion list
The list is visible when the input box is in focus or when user types, it hides when the input box is blurred
getSuggestions(text); method will act as mock server and will return random text based on the inputs with 0 – 200 millisceond latency and may fail
If a suggestion is clicked, populate the input box with its value and bring input box in focus
**They had also provided this mock-server code that mimics the network with a latency.**

```javascript
// Mock Server
const FAILURE_COUNT = 10;
const LATENCY = 200;

function getRandomBool(n) {
  const threshold = 1000;
  if (n > threshold) n = threshold;
  return Math.floor(Math.random() * threshold) % n === 0;
}

function getSuggestions(text) {
  var pre = 'pre';
  var post = 'post';
  var results = [];
  if (getRandomBool(2)) {
    results.push(pre + text);
  }
  if (getRandomBool(2)) {
    results.push(text);
  }
  if (getRandomBool(2)) {
    results.push(text + post);
  }
  if (getRandomBool(2)) {
    results.push(pre + text + post);
  }
  return new Promise((resolve, reject) => {
    const randomTimeout = Math.random() * LATENCY;
    setTimeout(() => {
      if (getRandomBool(FAILURE_COUNT)) {
        reject();
      } else {
        resolve(results);
      }
    }, randomTimeout);
  });
}
```

**getSuggestions(text)** will randomly throw an error (fail) or resolve with any array of strings, the list can also be empty, so I had to handle it effectively.

This is my implementation of how I solved this question.

Reading the problem statement, the first thing I did was create the HTML layout with a search input field where the values can be typed and then a suggestion area below that.

```javascript

<main>
  <input type="search" id="search" placeholder="Enter your query"/>
  <div id="suggestion-area"></div>
</main>

```

```javascript

main{
  width: 500px;
  margin: 10px auto 0 auto;
}

#search{
  padding: 10px;
  width: 100%;
}

#suggestion-area{
  border: 1px solid red;
  margin-top: 10px;
  min-height: 100px;
  padding: 5px;
  position: relative;
  display: none;
}

```

If you notice, by default, #suggestion-area is displayed as none and will be changed dynamically through the JavaScript, as we have to show this only when the input field is in focus.

The next thing is writing the script to handle all the logic. I have wrapped everything under the IIFE (immediately invoked function expression), as I wanted the variables and methods to be private and should not conflict with each other.

```javascript
(function(){
  ... rest of the code will go here
}());
```

```javascript


(function(){
  const input = document.getElementById("search");
  const suggestionArea = document.getElementById("suggestion-area");
  
  const onFocus = () => {
    suggestionArea.style.display = "block";
  }
  
  const onBlur = (e) => {
    if(e.target === input || e.target === suggestionArea){
      return;
    }
    
    suggestionArea.style.display = "none";
  }
  
  const onChange = (e) => {
    const {value} = e.target;
    processData(value);
  }
  
  const processData = async (value) => {
    suggestionArea.style.display = "block";
    suggestionArea.innerHTML = "";
    
    if(!value){
      return;
    }
    
    try{
      const resp = await getSuggestions(value);
      if(resp.length > 0){
        const list = document.createElement('ul');
        resp.forEach((e) => {
          const listItems = document.createElement('li');
          listItems.style.cursor = "pointer";
          listItems.innerText = e;
          list.appendChild(listItems);
        });
        
        suggestionArea.innerHTML = "";
        suggestionArea.appendChild(list);
      }
    }catch(e){
      console.error("Error while making network call", e);
    }
  } 
  
  const onClick = (e) => {
    if(e.target === suggestionArea){
      return;
    }
    
    const text = e.target.innerText;
    input.value = text;
    input.focus();
  }
  
  input.addEventListener('focus', onFocus);
  window.addEventListener('click', onBlur);
  input.addEventListener('keyup', onChange);
  suggestionArea.addEventListener('click', onClick, true);
}());
```

/******************************/

const FAILURE_COUNT = 10;
const LATENCY = 200;

function getRandomBool(n) {
  const threshold = 1000;
  if (n > threshold) n = threshold;
  return Math.floor(Math.random() * threshold) % n === 0;
}

function getSuggestions(text) {
  let pre = 'pre';
  let post = 'post';
  let results = [];
  if (getRandomBool(2)) {
    results.push(pre + text);
  }
  if (getRandomBool(2)) {
    results.push(text);
  }
  if (getRandomBool(2)) {
    results.push(text + post);
  }
  if (getRandomBool(2)) {
    results.push(pre + text + post);
  }
  return new Promise((resolve, reject) => {
    const randomTimeout = Math.random() * LATENCY;
    setTimeout(() => {
      if (getRandomBool(FAILURE_COUNT)) {
        reject();
      } else {
        resolve(results);
      }
    }, randomTimeout);
  });
}

getSuggestions("text").then((val) => {console.log(val)});
// Array(3) [ "pretext", "textpost", "pretextpost" ]

# **Auto Suggestion Box – Vanilla JavaScript Senior Interview Solution**

Your implementation has the right basic structure: an input, a suggestion container, an asynchronous mock API, and event listeners.

However, there are several important issues that a senior JavaScript interviewer may expect you to identify:

1. **Race conditions:** Older API responses can overwrite newer search results.
2. **Blur handling:** Using `window.click` does not reliably implement input blur behavior.
3. **Suggestion selection:** Clicking a suggestion can cause focus and blur timing problems.
4. **Empty responses:** The UI should handle an empty array explicitly.
5. **Loading and error states:** The user should receive feedback while the API is running or fails.
6. **Keyboard accessibility:** Users should be able to navigate suggestions using arrow keys and select with Enter.
7. **Security:** Use `textContent` rather than inserting API results through `innerHTML`.

Let's review your implementation and then build a complete solution.

## **1. Problems in the original implementation**

### **Problem A: Race condition between API requests**

Consider this sequence:

```plaintext
User types "c"
    → Request 1 starts

User types "ca"
    → Request 2 starts

Request 2 finishes first
    → Shows suggestions for "ca"

Request 1 finishes later
    → Replaces them with suggestions for "c"
```

This is a classic asynchronous race condition.

**Solution:** Use a request ID to ensure only the latest request updates the UI.

### **Problem B: Incorrect blur handling**

Your implementation:

```javascript
window.addEventListener("click", onBlur);
```

This checks global click events rather than actual focus changes.

A better solution is to listen for `blur` and use `relatedTarget` or a container-level `focusout` event.

### **Problem C: Clicking suggestions**

Your current click handler:

```javascript
const onClick = (e) => {
  if (e.target === suggestionArea) {
    return;
  }

  const text = e.target.innerText;
  input.value = text;
  input.focus();
};
```

Potential problems:

- Clicking whitespace inside the suggestion container can select unintended text.
- It does not verify that the clicked element is a suggestion.
- A blur event can happen before the click event.
- `innerText` may retrieve text from an unintended nested element.

Use event delegation and a dedicated suggestion selector.

### **Problem D: Missing empty response handling**

Your code checks:

```javascript
if (resp.length > 0) {
  // Render suggestions
}
```

But if the API returns an empty array, the user sees an empty suggestion area.

Instead, show a meaningful message such as:

```plaintext
No suggestions found
```

## **2. Complete improved implementation**

This version includes:

- Debounced API calls.
- Latest-request protection.
- Loading, empty, and error states.
- Focus and blur handling.
- Mouse selection.
- Keyboard navigation using Arrow Up, Arrow Down, Enter, and Escape.
- Safe rendering with `textContent`.
- Accessible ARIA attributes.

### **HTML**

```html
<main>
  <div id="autocomplete" class="autocomplete">
    <input
      type="search"
      id="search"
      placeholder="Enter your query"
      autocomplete="off"
      role="combobox"
      aria-autocomplete="list"
      aria-expanded="false"
      aria-controls="suggestion-list"
    />

    <div id="suggestion-area" class="suggestion-area" hidden>
      <ul id="suggestion-list" role="listbox"></ul>
    </div>
  </div>
</main>
```

### **CSS**

```css
.autocomplete {
  width: 500px;
  margin: 20px auto;
  position: relative;
}

#search {
  width: 100%;
  padding: 12px;
  box-sizing: border-box;
}

.suggestion-area {
  position: absolute;
  top: 100%;
  left: 0;
  right: 0;
  background: white;
  border: 1px solid #ccc;
  z-index: 10;
  max-height: 220px;
  overflow-y: auto;
}

#suggestion-list {
  list-style: none;
  padding: 0;
  margin: 0;
}

.suggestion-item {
  padding: 10px;
  cursor: pointer;
}

.suggestion-item:hover,
.suggestion-item.active {
  background: #eee;
}

.status {
  padding: 10px;
  color: #666;
}
```

### **JavaScript**

```javascript
(function () {
  const root = document.getElementById("autocomplete");
  const input = document.getElementById("search");
  const suggestionArea = document.getElementById("suggestion-area");
  const suggestionList = document.getElementById("suggestion-list");

  let suggestions = [];
  let activeIndex = -1;
  let requestId = 0;
  let debounceTimer = null;

  const DEBOUNCE_DELAY = 150;

  // Show suggestion container
  function showSuggestions() {
    suggestionArea.hidden = false;
    input.setAttribute("aria-expanded", "true");
  }

  // Hide suggestion container
  function hideSuggestions() {
    suggestionArea.hidden = true;
    input.setAttribute("aria-expanded", "false");
    input.removeAttribute("aria-activedescendant");
    activeIndex = -1;
    updateActiveItem();
  }

  // Clear suggestion list
  function clearSuggestions() {
    suggestions = [];
    activeIndex = -1;
    suggestionList.replaceChildren();
    input.removeAttribute("aria-activedescendant");
  }

  // Display loading, error, or empty state
  function showMessage(message) {
    clearSuggestions();

    const li = document.createElement("li");
    li.className = "status";
    li.textContent = message;

    suggestionList.appendChild(li);
  }

  // Render suggestions safely
  function renderSuggestions(items) {
    clearSuggestions();
    suggestions = items;

    if (items.length === 0) {
      showMessage("No suggestions found");
      return;
    }

    const fragment = document.createDocumentFragment();

    items.forEach((item, index) => {
      const li = document.createElement("li");

      li.className = "suggestion-item";
      li.id = `suggestion-${index}`;
      li.setAttribute("role", "option");
      li.setAttribute("aria-selected", "false");
      li.dataset.index = index;
      li.textContent = item;

      fragment.appendChild(li);
    });

    suggestionList.appendChild(fragment);
  }

  // Update active keyboard selection
  function updateActiveItem() {
    const items = suggestionList.querySelectorAll(
      ".suggestion-item"
    );

    items.forEach((item, index) => {
      const active = index === activeIndex;

      item.classList.toggle("active", active);
      item.setAttribute("aria-selected", String(active));
    });

    if (activeIndex >= 0 && suggestions.length > 0) {
      const activeItem = items[activeIndex];

      input.setAttribute(
        "aria-activedescendant",
        activeItem.id
      );

      activeItem.scrollIntoView({
        block: "nearest",
      });
    } else {
      input.removeAttribute("aria-activedescendant");
    }
  }

  // Select a suggestion
  function selectSuggestion(value) {
    input.value = value;

    // Invalidate any outstanding request
    requestId++;

    clearTimeout(debounceTimer);
    clearSuggestions();
    hideSuggestions();

    input.focus();
  }

  // Fetch suggestions
  async function processData(value) {
    const currentRequestId = ++requestId;

    clearTimeout(debounceTimer);
    clearSuggestions();

    if (!value.trim()) {
      return;
    }

    showSuggestions();
    showMessage("Loading...");

    try {
      const response = await getSuggestions(value);

      // Ignore stale responses
      if (currentRequestId !== requestId) {
        return;
      }

      if (!Array.isArray(response)) {
        throw new Error("Invalid API response");
      }

      renderSuggestions(response);
    } catch (error) {
      if (currentRequestId !== requestId) {
        return;
      }

      showMessage("Unable to load suggestions. Try again.");
      console.error("Suggestion API failed:", error);
    }
  }

  // Input event
  function handleInput() {
    const value = input.value;

    clearTimeout(debounceTimer);

    // Invalidate previous requests immediately
    requestId++;

    clearSuggestions();

    if (!value.trim()) {
      return;
    }

    showSuggestions();
    showMessage("Loading...");

    debounceTimer = setTimeout(() => {
      processData(value);
    }, DEBOUNCE_DELAY);
  }

  // Keyboard navigation
  function handleKeyDown(event) {
    if (event.key === "ArrowDown") {
      if (suggestions.length === 0) return;

      event.preventDefault();

      activeIndex =
        activeIndex < suggestions.length - 1
          ? activeIndex + 1
          : 0;

      updateActiveItem();
    }

    if (event.key === "ArrowUp") {
      if (suggestions.length === 0) return;

      event.preventDefault();

      activeIndex =
        activeIndex > 0
          ? activeIndex - 1
          : suggestions.length - 1;

      updateActiveItem();
    }

    if (event.key === "Enter") {
      if (activeIndex >= 0) {
        event.preventDefault();
        selectSuggestion(suggestions[activeIndex]);
      }
    }

    if (event.key === "Escape") {
      hideSuggestions();
    }
  }

  // Handle suggestion clicks
  function handleSuggestionClick(event) {
    const item = event.target.closest(".suggestion-item");

    if (!item || !suggestionList.contains(item)) {
      return;
    }

    const index = Number(item.dataset.index);

    if (!Number.isInteger(index) || !suggestions[index]) {
      return;
    }

    selectSuggestion(suggestions[index]);
  }

  // Keep input focused when clicking a suggestion
  suggestionList.addEventListener("pointerdown", (event) => {
    if (event.target.closest(".suggestion-item")) {
      event.preventDefault();
    }
  });

  // Handle focus
  input.addEventListener("focus", () => {
    showSuggestions();

    if (!input.value.trim()) {
      clearSuggestions();
    }
  });

  // Handle blur from the autocomplete component
  root.addEventListener("focusout", (event) => {
    if (!root.contains(event.relatedTarget)) {
      hideSuggestions();
    }
  });

  // Event listeners
  input.addEventListener("input", handleInput);
  input.addEventListener("keydown", handleKeyDown);

  suggestionList.addEventListener("click", handleSuggestionClick);
})();
```

**Why use **`input`** instead of **`keyup`**?**

The `input` event handles more ways of changing input values, including typing, pasting, cutting, and many mobile keyboard interactions. `keyup` only handles keyboard key release.

### **Mock server**

Keep the mock server from your question. It can be placed before the IIFE so `getSuggestions()` is available to the autocomplete implementation.

```javascript
const FAILURE_COUNT = 10;
const LATENCY = 200;

function getRandomBool(n) {
  const threshold = 1000;

  if (n > threshold) n = threshold;

  return Math.floor(Math.random() * threshold) % n === 0;
}

function getSuggestions(text) {
  const results = [];

  if (getRandomBool(2)) results.push("pre" + text);
  if (getRandomBool(2)) results.push(text);
  if (getRandomBool(2)) results.push(text + "post");
  if (getRandomBool(2)) results.push("pre" + text + "post");

  return new Promise((resolve, reject) => {
    const randomTimeout = Math.random() * LATENCY;

    setTimeout(() => {
      if (getRandomBool(FAILURE_COUNT)) {
        reject(new Error("Mock API failure"));
      } else {
        resolve(results);
      }
    }, randomTimeout);
  });
}
```

One small correction in the selection handler: validate the index rather than checking whether the selected suggestion is truthy. An empty string is a valid string value.

Replace:

```javascript
if (!Number.isInteger(index) || !suggestions[index]) {
  return;
}
```

With:

```javascript
if (
  !Number.isInteger(index) ||
  index < 0 ||
  index >= suggestions.length
) {
  return;
}
```

## **3. Why these improvements matter**

| Feature                   | Implementation          | Benefit                              |
| ------------------------- | ----------------------- | ------------------------------------ |
| Debouncing                | `setTimeout()`          | Reduces unnecessary API calls        |
| Race-condition protection | `requestId`             | Prevents stale results               |
| Loading state             | `showMessage()`         | Gives immediate feedback             |
| Empty response            | `response.length === 0` | Displays a useful message            |
| Error handling            | `try/catch`             | Handles rejected requests            |
| Safe rendering            | `textContent`           | Avoids interpreting API data as HTML |
| Event delegation          | `closest()`             | Handles clicks efficiently           |
| Focus handling            | `focusout`              | Hides suggestions when focus leaves  |
| Keyboard navigation       | `keydown`               | Supports keyboard selection          |

### **4. Important interview discussion: Debouncing vs race-condition handling**

These solve different problems.

**Debouncing** reduces how many API requests are sent.

For example, if a user types `javascript` quickly, instead of making nine requests, the application waits until typing pauses.

**Race-condition handling** ensures that responses are displayed in the correct order.

Even with debouncing, two requests can overlap because the server has variable latency.

That's why we use both:

```javascript
let requestId = 0;

async function fetchSuggestions(value) {
  const currentId = ++requestId;

  try {
    const result = await getSuggestions(value);

    if (currentId !== requestId) {
      return;
    }

    console.log(result);
  } catch (error) {
    if (currentId !== requestId) {
      return;
    }

    console.error(error);
  }
}
```

**Can we use AbortController instead?**

Yes, but only if the API supports cancellation through an `AbortSignal`. Your supplied `getSuggestions(text)` function doesn't accept a signal, so a request ID is a suitable way to ignore outdated responses.

## **5. Test scenarios an interviewer may ask**

| Scenario                | Expected behavior                                      |
| ----------------------- | ------------------------------------------------------ |
| Input receives focus    | Suggestion area becomes visible                        |
| User types text         | Loading state appears and API is called after debounce |
| API returns suggestions | Suggestion list appears                                |
| API returns `[]`        | No suggestions message appears                         |
| API rejects             | Error message appears                                  |
| User types quickly      | Old response is ignored                                |
| User clicks suggestion  | Input gets selected value and remains focused          |
| User presses Arrow Down | Next suggestion becomes active                         |
| User presses Arrow Up   | Previous suggestion becomes active                     |
| User presses Enter      | Active suggestion is selected                          |
| User presses Escape     | Suggestion area hides                                  |
| User clicks outside     | Suggestion area hides                                  |
| User clears input       | Old suggestions are cleared                            |

## **6. Complexity analysis**

Let `n` be the number of suggestions returned by the API.

- Rendering suggestions: **O(n)** time.
- Clearing suggestions: **O(n)** DOM removal in the worst case.
- Keyboard navigation: **O(n)** in this implementation because active styles are updated across the list.
- Selecting a suggestion: **O(n)** here because the list is cleared.
- Additional application state: **O(n)** for the suggestion array and rendered elements.

## **7. Senior interview follow-up questions**

1. Why is `input` better than `keyup` for autocomplete?
2. What happens if the first API request takes 200 ms and the second takes 20 ms?
3. Why is debouncing useful for search boxes?
4. How would you cancel an API request using `AbortController`?
5. Why should API responses be rendered using `textContent`?
6. Why is event delegation useful for dynamically generated suggestions?
7. How do you prevent blur from hiding suggestions before a click is processed?
8. How would you implement pagination or infinite scrolling for suggestions?
9. How would you cache previous search results?
10. How would you make the component accessible to keyboard and screen-reader users?

**Most important interview takeaway:** This question is not just about displaying suggestions. It tests asynchronous JavaScript, event handling, race conditions, DOM manipulation, accessibility, and error handling together.

# **Auto Suggestion Box – 10 Senior JavaScript Interview Questions and Answers**

These questions test practical JavaScript knowledge around DOM events, asynchronous API calls, performance, browser behavior, and accessibility.

## **1. Why is **`input`** better than **`keyup`** for autocomplete?**

<details><summary>Show Answer</summary>


The `input` event fires whenever the value of an input element changes, regardless of how the value changes.

The `keyup` event fires only when a keyboard key is released.

| User action                       | `input` | `keyup`         |
| --------------------------------- | ------- | --------------- |
| Typing a character                | Yes     | Yes             |
| Pasting text                      | Yes     | Not necessarily |
| Cutting text                      | Yes     | Not necessarily |
| Dragging text into input          | Yes     | Not necessarily |
| Mobile keyboard input             | Yes     | Not reliably    |
| Programmatically setting `.value` | No      | No              |

Example:

```javascript
const input = document.querySelector("#search");

input.addEventListener("input", (event) => {
  console.log("Input:", event.target.value);
});

input.addEventListener("keyup", (event) => {
  console.log("Key released:", event.target.value);
});
```

**Interview takeaway:** Use `input` for detecting value changes. Use `keydown` and `keyup` for keyboard-specific interactions such as navigation and shortcuts.

Note: Setting `input.value` programmatically does not automatically fire an `input` event.


</details>

## **2. What happens if the first API request takes 200 ms and the second takes 20 ms?**

<details><summary>Show Answer</summary>


This creates an asynchronous race condition.

Suppose the user types:

```plaintext
Request 1: "ca" → 200 ms
Request 2: "cat" → 20 ms
```

Execution:

**Without race-condition protection**

1. **0 ms – Request 1 starts**

   Search: `ca`
2. **10 ms – Request 2 starts**

   Search: `cat`
3. **30 ms – Request 2 finishes**

   Displays suggestions for `cat`.
4. **200 ms – Request 1 finishes**

   Displays suggestions for `ca`, replacing newer results.

Incorrect result

**The older response overwrites the newer response.**


</details>

### **Solution: Request ID**

```javascript
let requestId = 0;

async function fetchSuggestions(value) {
  const currentRequestId = ++requestId;

  try {
    const response = await getSuggestions(value);

    if (currentRequestId !== requestId) {
      return;
    }

    renderSuggestions(response);
  } catch (error) {
    if (currentRequestId !== requestId) {
      return;
    }

    showError();
  }
}
```

**How does it work?**

- Every request receives a unique ID.
- Only the latest request is allowed to update the UI.
- Older responses are ignored.

**Interview takeaway:** API response order is not guaranteed to match request order.

## **3. Why is debouncing useful for search boxes?**

<details><summary>Show Answer</summary>


Debouncing delays execution of a function until the user stops triggering it for a specified amount of time.

Without debouncing, typing `javascript` can trigger an API request for every character.

With debouncing, the application waits until the user pauses typing.


</details>

### **Implementation**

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

const searchInput = document.querySelector("#search");

const handleSearch = debounce((value) => {
  getSuggestions(value)
    .then(renderSuggestions)
    .catch(showError);
}, 300);

searchInput.addEventListener("input", (event) => {
  handleSearch(event.target.value);
});
```

### **Debouncing vs throttling**

| Debouncing                                          | Throttling                                   |
| --------------------------------------------------- | -------------------------------------------- |
| Executes after events stop for a specified duration | Executes at most once per specified interval |
| Useful for search input                             | Useful for scroll and resize handlers        |
| Waits for inactivity                                | Controls execution frequency                 |

**Real-world examples:**

- Debouncing: Search suggestions, username availability checks.
- Throttling: Scroll tracking, mouse movement, window resizing.

**Interview takeaway:** Debouncing reduces unnecessary API calls and improves performance, but it does not by itself solve race conditions.

## **4. How would you cancel an API request using AbortController?**

<details><summary>Show Answer</summary>


`AbortController` allows you to cancel supported asynchronous operations, including `fetch()` requests.

It provides an `AbortSignal` that is passed to the fetch request.


</details>

### **Implementation**

```javascript
let controller = null;

async function fetchSuggestions(value) {
  // Cancel previous request
  if (controller) {
    controller.abort();
  }

  // Create new controller
  controller = new AbortController();

  try {
    const response = await fetch(
      `/api/suggestions?q=${encodeURIComponent(value)}`,
      {
        signal: controller.signal,
      }
    );

    if (!response.ok) {
      throw new Error("API request failed");
    }

    const data = await response.json();

    renderSuggestions(data);
  } catch (error) {
    if (error.name === "AbortError") {
      console.log("Previous request cancelled");
      return;
    }

    showError();
  }
}
```

### **Execution flow**

```plaintext
User types "ca"
    ↓
Request 1 starts
    ↓
User types "cat"
    ↓
Abort request 1
    ↓
Request 2 starts
    ↓
Request 2 completes
    ↓
Display "cat" suggestions
```

### **Important interview distinction**

| Request ID                               | AbortController                                   |
| ---------------------------------------- | ------------------------------------------------- |
| Ignores stale responses                  | Attempts to cancel supported operations           |
| Does not cancel network activity         | Can cancel an active fetch                        |
| Works with APIs that cannot be cancelled | Requires API support for AbortSignal              |
| Protects UI from stale updates           | Saves unnecessary work when cancellation succeeds |

For a production autocomplete, combining cancellation with request identity checks is a strong approach.

## **5. Why should API responses be rendered using **`textContent`**?**

<details><summary>Show Answer</summary>


Because API responses should be treated as untrusted data.

Consider this response:

```javascript
const suggestion = "<img src=x onerror=alert('XSS')>";
```

If we render it using:

```javascript
element.innerHTML = suggestion;
```

The browser interprets the string as HTML, potentially executing unwanted code.

Instead:

```javascript
element.textContent = suggestion;
```

The browser treats the value as ordinary text.


</details>

### **Comparison**

```javascript
const li = document.createElement("li");

// Unsafe for untrusted HTML
li.innerHTML = suggestion;

// Safe text rendering
li.textContent = suggestion;
```

| `innerHTML`                                      | `textContent`                            |
| ------------------------------------------------ | ---------------------------------------- |
| Parses HTML                                      | Inserts text                             |
| Can introduce XSS vulnerabilities                | Does not interpret supplied text as HTML |
| Useful when intentionally rendering trusted HTML | Preferred for plain text                 |

**Interview takeaway:** Never assume API data is safe just because it comes from your own backend.

## **6. Why is event delegation useful for dynamically generated suggestions?**

<details><summary>Show Answer</summary>


Event delegation means attaching one event listener to a parent element instead of attaching separate listeners to every child element.

Suppose the API returns 100 suggestions.

Without event delegation:

```javascript
suggestions.forEach((suggestion) => {
  const li = document.createElement("li");

  li.textContent = suggestion;

  li.addEventListener("click", () => {
    selectSuggestion(suggestion);
  });

  suggestionList.appendChild(li);
});
```

With event delegation:

```javascript
suggestionList.addEventListener("click", (event) => {
  const item = event.target.closest(".suggestion-item");

  if (!item || !suggestionList.contains(item)) {
    return;
  }

  selectSuggestion(item.textContent);
});
```


</details>

### **Advantages**

1. One listener handles multiple child elements.
2. Works with dynamically created elements.
3. Reduces event listener management.
4. Makes cleanup easier.

**Important:** Event delegation works because most relevant DOM events, including `click`, bubble up through the DOM.

## **7. How do you prevent blur from hiding suggestions before a click is processed?**

<details><summary>Show Answer</summary>


This is a common browser event-ordering problem.

When clicking a suggestion:

```plaintext
mousedown / pointerdown
    ↓
input loses focus
    ↓
blur / focusout
    ↓
mouseup
    ↓
click
```

If the suggestion list is hidden during blur, the click handler may never receive the intended selection.


</details>

