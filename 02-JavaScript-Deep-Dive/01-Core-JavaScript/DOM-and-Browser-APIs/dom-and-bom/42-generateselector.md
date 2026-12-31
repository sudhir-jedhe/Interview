Here's the complete implementation for the `generateSelector` function with the necessary details and a demonstration of its usage.

### Code Explanation

- **Purpose**: To generate a CSS selector path from a DOM `target` element to a given `root` element.
- **Key Features**:
  1. **Traversing the DOM**: The function uses a `while` loop to move up the DOM tree from the `target` to the `root`.
  2. **Selector Generation**: The function generates unique selectors using:
     - **Tag names**.
     - **ID**: If an element has an ID, it directly appends `#id` to the selector.
     - **Classes**: If an element has classes, they are appended in `.class1.class2` format.
     - **Nth-child**: If there are sibling elements of the same tag, `:nth-child()` ensures uniqueness.
  3. **Error Handling**: Ensures valid `HTMLElement` inputs.

### Full Code

```javascript
function generateSelector(root, target) {
  if (!(target instanceof HTMLElement) || !(root instanceof HTMLElement)) {
    throw new Error("Invalid input: Both root and target must be HTMLElements.");
  }

  let element = target;
  const pathArray = [];

  while (element !== root) {
    let selector = element.tagName.toLowerCase();

    // Add ID if present
    if (element.id) {
      selector += `#${element.id}`;
      pathArray.unshift(selector);
      break; // ID ensures uniqueness, no need to traverse further
    }

    // Add classes if present
    if (element.className.trim()) {
      const classNames = element.className.trim().split(/\s+/).join(".");
      selector += `.${classNames}`;
    }

    // Add nth-child for siblings of the same type
    const siblings = Array.from(element.parentElement.children).filter(
      (sibling) => sibling.tagName === element.tagName
    );
    if (siblings.length > 1) {
      const index = siblings.indexOf(element) + 1; // nth-child is 1-based
      selector += `:nth-of-type(${index})`;
    }

    pathArray.unshift(selector); // Prepend to the path array
    element = element.parentElement;
  }

  pathArray.unshift(root.tagName.toLowerCase()); // Add the root tag
  return pathArray.join(" > ");
}

// Example Usage

// Test 1: A simple nested structure
const root = document.createElement("div");
const child1 = document.createElement("div");
const child2 = document.createElement("a");
child2.innerHTML = "Link";
child1.appendChild(child2);
root.appendChild(child1);

const selector1 = generateSelector(root, child2);
console.log(selector1); // div > div > a

// Test 2: Using nth-of-type
const section = document.createElement("section");
const ul = document.createElement("ul");
["Home", "Services", "Product"].forEach((text) => {
  const li = document.createElement("li");
  li.innerHTML = text;
  ul.appendChild(li);
});
section.appendChild(ul);

const targetLi = ul.children[2]; // "Product"
const selector2 = generateSelector(section, targetLi);
console.log(selector2); // section > ul > li:nth-of-type(3)
```

### Outputs

#### Test 1

```html
<div>
  <div>
    <a>Link</a>
  </div>
</div>
```

Selector: `div > div > a`

#### Test 2

```html
<section>
  <ul>
    <li>Home</li>
    <li>Services</li>
    <li>Product</li>
  </ul>
</section>
```

Selector: `section > ul > li:nth-of-type(3)`

This implementation ensures accurate and unique CSS selectors for the target element based on its position and attributes in the DOM.

*********************

# `generateSelector.md`** – Detailed Explanation, Code Review and Senior Interview Notes**

The purpose of `generateSelector(root, target)` is to generate a CSS selector that identifies a particular DOM element relative to a given root element.

For example, given this DOM:

```html
<div id="root">
  <section>
    <ul>
      <li>Home</li>
      <li>Services</li>
      <li>Products</li>
    </ul>
  </section>
</div>
```

If the target is the third `li`, the generated selector could be:

```css
div#root > section > ul > li:nth-of-type(3)
```

The important JavaScript concepts being tested are:

1. DOM traversal using `parentElement`.
2. Accessing siblings through `parentElement.children`.
3. Understanding `tagName`, `id`, and `className`.
4. Building selector strings.
5. Using `Array.from()`, `filter()`, and `indexOf()`.
6. Understanding CSS pseudo-classes such as `:nth-child()` and `:nth-of-type()`.
7. Handling invalid inputs and edge cases.

Let's examine your implementation.

## **1. Understanding the function signature**

```javascript
function generateSelector(root, target) {
```

- `root`: The element from which the selector should be scoped.
- `target`: The element for which we want to generate a selector.

The function traverses upwards from `target` until it reaches `root`.

For example:

```plaintext
root
  |
  section
    |
    ul
      |
      li
        |
        span  <-- target
```

Traversal order:

```plaintext
span → li → ul → section → root
```

Since the selector must read from root to target, we use `unshift()` to insert each selector at the beginning of the array.

## **2. Input validation**

Your implementation:

```javascript
if (
  !(target instanceof HTMLElement) ||
  !(root instanceof HTMLElement)
) {
  throw new Error(
    "Invalid input: Both root and target must be HTMLElements."
  );
}
```

This checks whether both arguments are HTML elements.

**Why use **`instanceof HTMLElement`**?**

Because the function expects DOM elements with properties such as:

- `tagName`
- `id`
- `className`
- `parentElement`
- `children`

One limitation: `instanceof HTMLElement` can fail for elements from another window or iframe because they belong to a different JavaScript realm.

For an interview implementation operating in the current document, it is generally acceptable.

## **3. Initializing variables**

```javascript
let element = target;
const pathArray = [];
```

- `element` is the current element during traversal.
- `pathArray` stores the selector parts.

Initially:

```javascript
element = target;
pathArray = [];
```

For our example:

```plaintext
div#root
  └── section
        └── ul
              ├── li
              ├── li
              └── li (target)
```

The selector parts will eventually become:

```javascript
[
  "div#root",
  "section",
  "ul",
  "li:nth-of-type(3)"
]
```

## **4. Understanding the while loop**

```javascript
while (element !== root) {
```

The loop continues until the current element reaches the root.

Inside the loop:

```javascript
let selector = element.tagName.toLowerCase();
```

`tagName` returns the HTML tag name, typically in uppercase.

Example:

```javascript
const div = document.createElement("div");

console.log(div.tagName);
// DIV
```

We use `toLowerCase()` to generate conventional CSS selector syntax:

```css
div
```

instead of:

```css
DIV
```

## **5. ID-based selector generation**

```javascript
if (element.id) {
  selector += `#${element.id}`;
  pathArray.unshift(selector);
  break;
}
```

If the current element has an ID, the implementation adds it to the selector and stops traversing upwards.

Example:

```html
<div id="container">
  <section>
    <button>Submit</button>
  </section>
</div>
```

If the target is `div#container`, its selector becomes:

```css
div#container
```

However, there is an important limitation.

An ID is only useful as a stopping point if it is unique within the selector's scope. HTML documents are expected to have unique IDs, but duplicate IDs can exist in invalid markup.

Also, your function currently does not check whether the target is actually inside the root before returning a selector.

We'll correct these issues in the improved implementation.

## **6. Class-based selector generation**

```javascript
if (element.className.trim()) {
  const classNames = element.className
    .trim()
    .split(/\s+/)
    .join(".");

  selector += `.${classNames}`;
}
```

Suppose the element is:

```html
<div class="card active highlighted"></div>
```

The operations are:

| Operation      | Result                              |
| -------------- | ----------------------------------- |
| `trim()`       | `"card active highlighted"`         |
| `split(/\s+/)` | `["card", "active", "highlighted"]` |
| `join(".")`    | `"card.active.highlighted"`         |

Final selector:

```css
div.card.active.highlighted
```

**Important limitation:** Class names can contain special CSS characters, such as colons, periods, or brackets. They should be escaped using `CSS.escape()` when generating selectors dynamically.

Also, SVG elements can have an `SVGAnimatedString` as their `className`, so `element.classList` is a better choice for handling classes.

## **7. Understanding **`:nth-of-type()`

Your implementation:

```javascript
const siblings = Array.from(element.parentElement.children).filter(
  sibling => sibling.tagName === element.tagName
);

if (siblings.length > 1) {
  const index = siblings.indexOf(element) + 1;
  selector += `:nth-of-type(${index})`;
}
```

This is one of the most important parts of the exercise.

Consider:

```html
<ul>
  <li>Home</li>
  <li>Services</li>
  <li>Products</li>
</ul>
```

For the third `li`:

```css
li:nth-of-type(3)
```

### **Why do we use **`nth-of-type()`**?**

It selects an element based on its position among siblings of the same tag type.

Consider:

```html
<div>
  <p>First paragraph</p>
  <span>Some text</span>
  <p>Second paragraph</p>
  <p>Third paragraph</p>
</div>
```

The third child is actually the fourth element? Let's count the element children:

| Element    | `nth-child()` | `nth-of-type()` |
| ---------- | ------------- | --------------- |
| First `p`  | 1             | 1               |
| `span`     | 2             | 1               |
| Second `p` | 3             | 2               |
| Third `p`  | 4             | 3               |

For the third paragraph:

```css
p:nth-child(4)
```

or:

```css
p:nth-of-type(3)
```

Both identify the same element in this example.

**Important:** Your implementation correctly calculates the index among siblings with the same tag name, so `nth-of-type()` is the appropriate pseudo-class.

## **8. Understanding **`unshift()`** and **`join()`

Your implementation:

```javascript
pathArray.unshift(selector);
```

Why use `unshift()` instead of `push()`?

Because traversal happens from target to root, but CSS selector paths must be constructed from root to target.

Example traversal:

```plaintext
li → ul → section
```

Using `unshift()`:

```javascript
const pathArray = [];

pathArray.unshift("li");
pathArray.unshift("ul");
pathArray.unshift("section");

console.log(pathArray);
// ["section", "ul", "li"]
```

Finally:

```javascript
return pathArray.join(" > ");
```

Output:

```css
section > ul > li
```

The `>` combinator means that each element must be a direct child of the previous element.

## **9. Important issues in the original implementation**

Your code is a good starting point, but there are several edge cases worth understanding.

| Issue                         | Why it matters                                                    |
| ----------------------------- | ----------------------------------------------------------------- |
| Target is not inside root     | Traversal can reach `null` and fail                               |
| Root equals target            | The loop is skipped, and only the root tag is returned            |
| IDs are assumed unique        | Duplicate IDs can make selectors ambiguous                        |
| Special characters in IDs     | Generated CSS selector may be invalid                             |
| Special characters in classes | Class selector may be invalid                                     |
| Missing parent element        | Accessing `element.parentElement.children` can throw              |
| Root selector included        | Returned path is not directly suitable for `root.querySelector()` |

### **Particularly important: Root-relative selectors**

Suppose the structure is:

```html
<div id="root">
  <section>
    <button>Submit</button>
  </section>
</div>
```

Your function generates:

```css
div > section > button
```

But if you execute:

```javascript
root.querySelector("div > section > button");
```

It will not find the button because the selector includes the root `div` as a descendant of itself.

For a root-relative selector, we should generate:

```css
section > button
```

Then:

```javascript
root.querySelector("section > button");
```

can find the target.

This is an important distinction in senior interviews.

## **10. Improved implementation**

Here is a more robust version that:

- Validates the root and target.
- Verifies that the target belongs to the root.
- Generates a root-relative selector.
- Handles IDs and multiple classes.
- Escapes special ID and class characters.
- Uses `:nth-of-type()` when needed.
- Handles `target === root`.

```javascript
function generateSelector(root, target) {
  if (
    !(root instanceof Element) ||
    !(target instanceof Element)
  ) {
    throw new TypeError(
      "Root and target must be DOM elements"
    );
  }

  if (root === target) {
    return ":scope";
  }

  if (!root.contains(target)) {
    throw new Error("Target is not inside root");
  }

  const path = [];
  let element = target;

  while (element && element !== root) {
    let selector = element.tagName.toLowerCase();

    // Use ID when available
    if (element.id) {
      selector += `#${CSS.escape(element.id)}`;
      path.unshift(selector);
      break;
    }

    // Add classes
    if (element.classList.length > 0) {
      const classes = Array.from(element.classList)
        .map(className => `.${CSS.escape(className)}`)
        .join("");

      selector += classes;
    }

    const parent = element.parentElement;

    if (!parent) {
      throw new Error("Target is not inside root");
    }

    // Find siblings with the same tag
    const siblings = Array.from(parent.children).filter(
      sibling => sibling.tagName === element.tagName
    );

    // Add nth-of-type when necessary
    if (siblings.length > 1) {
      const index = siblings.indexOf(element) + 1;

      selector += `:nth-of-type(${index})`;
    }

    path.unshift(selector);
    element = parent;
  }

  return path.join(" > ");
}
```

### **Test case 1: Simple nested structure**

```javascript
const root = document.createElement("div");
const child = document.createElement("section");
const button = document.createElement("button");

root.appendChild(child);
child.appendChild(button);

const selector = generateSelector(root, button);

console.log(selector);
// section > button

console.log(root.querySelector(selector) === button);
// true
```

### **Test case 2: Multiple siblings**

```javascript
const root = document.createElement("section");
const ul = document.createElement("ul");

root.appendChild(ul);

for (let i = 0; i < 3; i++) {
  const li = document.createElement("li");
  ul.appendChild(li);
}

const target = ul.children[2];

const selector = generateSelector(root, target);

console.log(selector);
// ul > li:nth-of-type(3)

console.log(root.querySelector(selector) === target);
// true
```

### **Test case 3: ID-based selector**

```javascript
const root = document.createElement("div");

const section = document.createElement("section");
section.id = "main-section";

const button = document.createElement("button");

root.appendChild(section);
section.appendChild(button);

const selector = generateSelector(root, button);

console.log(selector);
// section#main-section > button

console.log(root.querySelector(selector) === button);
// true
```

### **Test case 4: Multiple classes**

```javascript
const root = document.createElement("div");

const button = document.createElement("button");

button.className = "primary active large";

root.appendChild(button);

const selector = generateSelector(root, button);

console.log(selector);
// button.primary.active.large
```

Key improvement

 The improved function produces a selector relative to the supplied root, which makes it directly usable with `root.querySelector()`.

## **11. Time and space complexity**

Let:

- `h` = height of the path from target to root.
- `sᵢ` = number of children of the parent at each traversal level.

| Operation                 | Complexity      |
| ------------------------- | --------------- |
| Parent traversal          | O(h)            |
| Finding same-tag siblings | O(sᵢ) per level |
| Building selector path    | O(h)            |
| Total time                | O(h + Σsᵢ)      |
| Auxiliary space           | O(h)            |

The sibling filtering is important: the function does not simply take O(h), because it scans the parent's children at each level.

## **12. Senior JavaScript interview questions**

Try answering these without looking at the explanations.

**Interview self-test**

0/8 revealed

**1. What is the difference between parentElement and parentNode?**

Show answer

**2. What is the difference between children and childNodes?**

Show answer

**3. What is the difference between :nth-child() and :nth-of-type()?**

Show answer

**4. Why do we use CSS.escape()?**

Show answer

**5. Why does the algorithm use unshift() instead of push()?**

Show answer

**6. Why is root.contains(target) important?**

Show answer

**7. Does an ID always guarantee a unique selector?**

Show answer

**8. What is the difference between querySelector() and querySelectorAll()?**

Show answer

Reset answers

## **13. Important correction to the improved implementation**

One subtle point: returning `":scope"` when `target === root` is not a reliable way to retrieve the root itself using `root.querySelector()`, because `querySelector()` searches descendants.

A clearer contract is:

```javascript
if (root === target) {
  return "";
}
```

Then handle this case separately:

```javascript
const selector = generateSelector(root, target);

const matchedElement = selector
  ? root.querySelector(selector)
  : root;

console.log(matchedElement === target);
```

Also, the ID shortcut assumes IDs are unique. If duplicate IDs must be supported, the algorithm should verify uniqueness or continue building a positional selector.

## **Final interview takeaway**

The core algorithm is:

```plaintext
1. Validate root and target.
2. Verify target belongs to root.
3. Start from target.
4. Read tag name.
5. Add ID or classes.
6. Calculate nth-of-type when necessary.
7. Move to parent.
8. Repeat until root.
9. Reverse the path using unshift().
10. Join using the direct-child combinator (>).
```

**What this exercise really tests:** DOM traversal, CSS selector knowledge, array operations, string manipulation, edge-case handling, and the ability to design a reliable utility function.

These are the **6 important JavaScript skills** tested by the `generateSelector()` coding problem.

## **1. DOM Traversal**

Moving through the DOM tree to find parent, child, and sibling elements.

| Property / Method        | Purpose                                    |
| ------------------------ | ------------------------------------------ |
| `parentElement`          | Gets the parent element                    |
| `children`               | Gets child elements                        |
| `firstElementChild`      | Gets first child element                   |
| `lastElementChild`       | Gets last child element                    |
| `nextElementSibling`     | Gets next sibling                          |
| `previousElementSibling` | Gets previous sibling                      |
| `contains()`             | Checks whether an element contains another |

Example:

```javascript
let element = document.querySelector(".target");

while (element) {
  console.log(element.tagName);
  element = element.parentElement;
}
```

## **2. CSS Selector Knowledge**

Understanding how to identify DOM elements using CSS selectors.

| Selector            | Meaning                       |
| ------------------- | ----------------------------- |
| `div`               | All div elements              |
| `#header`           | Element with ID header        |
| `.active`           | Element with class active     |
| `div.active`        | Div with class active         |
| `div > p`           | Direct child paragraph        |
| `div p`             | Descendant paragraph          |
| `li:nth-child(2)`   | Second element child          |
| `li:nth-of-type(2)` | Second li sibling             |
| `:first-child`      | First element child           |
| `:last-child`       | Last element child            |
| `:not(.active)`     | Elements without active class |

## **3. Array Operations**

Understanding how to manipulate collections of DOM elements.

| Method         | Purpose                                                 |
| -------------- | ------------------------------------------------------- |
| `Array.from()` | Converts iterable or array-like collections into arrays |
| `filter()`     | Filters elements based on a condition                   |
| `map()`        | Transforms elements                                     |
| `find()`       | Returns the first matching element                      |
| `indexOf()`    | Finds an element's index                                |
| `unshift()`    | Adds an element at the beginning                        |
| `join()`       | Combines array elements into a string                   |

Example:

```javascript
const siblings = Array.from(parent.children);

const sameTagElements = siblings.filter(
  element => element.tagName === "LI"
);

const index = sameTagElements.indexOf(target);

console.log(index + 1);
```

## **4. String Manipulation**

Understanding how to construct dynamic CSS selectors.

```javascript
const className = "card active highlighted";

const selector = className
  .trim()
  .split(/\s+/)
  .map(name => `.${CSS.escape(name)}`)
  .join("");

console.log(selector);
// .card.active.highlighted
```

Important methods:

- `trim()`
- `split()`
- `join()`
- `toLowerCase()`
- `replace()`
- Template literals
- `CSS.escape()`

## **5. Edge-Case Handling**

A senior developer should consider scenarios beyond the happy path.

| Scenario                      | Expected handling                            |
| ----------------------------- | -------------------------------------------- |
| Root equals target            | Return a clearly defined root representation |
| Target outside root           | Throw an error                               |
| Target is null                | Validate input                               |
| Root is null                  | Validate input                               |
| Duplicate IDs                 | Don't blindly assume uniqueness              |
| Multiple same-tag siblings    | Use positional selector                      |
| Special characters in classes | Use `CSS.escape()`                           |
| Element has no parent         | Stop safely or throw                         |
| Invalid CSS selector          | Ensure generated selector is valid           |

## **6. Designing a Reliable Utility Function**

A reliable utility function should have:

1. Clear input and output contracts.
2. Input validation.
3. Predictable behavior.
4. No unexpected DOM mutations.
5. Edge-case handling.
6. Good performance.
7. Reusable implementation.
8. Test coverage.

## **Senior React/JavaScript interview preparation checklist**

These are related coding exercises worth practicing next:

| Topic               | Coding exercise                                          |
| ------------------- | -------------------------------------------------------- |
| DOM traversal       | Find the closest parent with a specific class            |
| DOM traversal       | Find all descendants of a particular tag                 |
| CSS selectors       | Implement a simplified `matches()` function              |
| Array operations    | Implement `filter()`, `map()`, and `reduce()`            |
| String manipulation | Convert camelCase to kebab-case                          |
| Edge cases          | Implement deep equality                                  |
| Utility design      | Implement `getElementPath()`                             |
| Utility design      | Implement `querySelectorAll()` for a simplified DOM tree |

**Senior-level expectation:** Don't just write code that works for one example. Explain why it works, define its limitations, handle edge cases, and demonstrate how you would test it.

# **8 JavaScript DOM and Utility Coding Exercises – Senior Developer Preparation**

Below are eight practical coding exercises with implementations, real-world examples, edge cases, and interview explanations.

## **1. DOM Traversal – Find the closest parent with a specific class**

**Problem:** Given a DOM element, find the nearest ancestor containing a particular CSS class.

Example:

```html
<div class="container">
  <div class="card">
    <div class="content">
      <button id="submit">Submit</button>
    </div>
  </div>
</div>
```

Find the closest ancestor with class `card`.

<details><summary>Show Solution</summary>


```javascript
function findClosestParent(element, className) {
  if (!(element instanceof Element)) {
    throw new TypeError("Expected a DOM Element");
  }

  let current = element.parentElement;

  while (current) {
    if (current.classList.contains(className)) {
      return current;
    }

    current = current.parentElement;
  }

  return null;
}

const button = document.querySelector("#submit");

const result = findClosestParent(button, "card");

console.log(result);
```

**How it works:**

1. Start from the target's parent.
2. Check whether it contains the requested class.
3. If found, return immediately.
4. Otherwise, move to the next parent.
5. Return `null` if no ancestor matches.

**Real-world use cases:**

- Find a card when a button inside it is clicked.
- Find a modal container.
- Find a form group from an input.
- Implement event delegation.

**Senior interview follow-up:** How would you include the target element itself?

Start with:

```javascript
let current = element;
```

instead of:

```javascript
let current = element.parentElement;
```

Native alternative: `element.closest(".card")`.


</details>

## **2. DOM Traversal – Find all descendants of a particular tag**

**Problem:** Find all descendant elements of a particular tag inside a root element.

Example:

```html
<div id="root">
  <section>
    <p>Paragraph 1</p>
    <div>
      <p>Paragraph 2</p>
    </div>
  </section>
</div>
```

Expected output: Both paragraph elements.

<details><summary>Show Solution</summary>


```javascript
function findDescendants(root, tagName) {
  if (!(root instanceof Element)) {
    throw new TypeError("Root must be an Element");
  }

  const result = [];
  const expectedTag = tagName.toUpperCase();

  function traverse(element) {
    for (const child of element.children) {
      if (child.tagName === expectedTag) {
        result.push(child);
      }

      traverse(child);
    }
  }

  traverse(root);

  return result;
}

const root = document.querySelector("#root");

const paragraphs = findDescendants(root, "p");

console.log(paragraphs);
```

**How it works:**

- Recursively visits each child.
- Checks its tag name.
- Adds matching elements to the result.
- Continues traversing nested descendants.

**Alternative using native DOM API:**

```javascript
const paragraphs = root.querySelectorAll("p");
```

**Complexity:**

- Time: O(n), where n is the number of descendant elements.
- Auxiliary space: O(h) recursion stack, excluding the output array, where h is tree depth.

**Senior interview follow-up:** How would you avoid stack overflow for deeply nested DOM structures?

Use iterative DFS:

```javascript
function findDescendantsIterative(root, tagName) {
  const result = [];
  const expectedTag = tagName.toUpperCase();
  const stack = [...root.children];

  while (stack.length) {
    const current = stack.pop();

    if (current.tagName === expectedTag) {
      result.push(current);
    }

    stack.push(...current.children);
  }

  return result;
}
```

Note: Iterative DFS visits siblings in reverse order with this stack approach. Push children in reverse order if document order must be preserved.


</details>

## **3. CSS Selectors – Implement a simplified **`matches()`** function**

**Problem:** Implement a function that checks whether an element matches a simple CSS selector.

Support:

- Tag selectors: `div`
- ID selectors: `#header`
- Class selectors: `.active`
- Combined selectors: `div.active`

<details><summary>Show Solution</summary>


```javascript
function matches(element, selector) {
  if (!(element instanceof Element)) {
    return false;
  }

  if (typeof selector !== "string" || !selector.trim()) {
    return false;
  }

  selector = selector.trim();

  // ID selector
  if (selector.startsWith("#")) {
    return element.id === selector.slice(1);
  }

  // Class selector
  if (selector.startsWith(".")) {
    return element.classList.contains(selector.slice(1));
  }

  // Tag selector
  if (/^[a-zA-Z][a-zA-Z0-9-]*$/.test(selector)) {
    return element.tagName.toLowerCase() === selector.toLowerCase();
  }

  // Tag + class selector
  const match = selector.match(/^([a-zA-Z][a-zA-Z0-9-]*)\.([a-zA-Z0-9_-]+)$/);

  if (match) {
    const [, tagName, className] = match;

    return (
      element.tagName.toLowerCase() === tagName.toLowerCase() &&
      element.classList.contains(className)
    );
  }

  throw new Error("Unsupported selector");
}

const button = document.querySelector("button");

console.log(matches(button, "button"));
console.log(matches(button, ".active"));
console.log(matches(button, "button.active"));
```

**Important limitation:** This is a simplified implementation. It does not support attribute selectors, multiple classes, combinators, pseudo-classes, or CSS escaping.

Native alternative:

```javascript
element.matches("button.active");
```

**Senior interview follow-up:** Why shouldn't we implement the entire CSS selector engine ourselves?

Because CSS selector parsing and matching involve a large grammar, escaping rules, pseudo-classes, namespaces, and browser-specific DOM semantics. Use the native API in production.


</details>

## **4. Array Operations – Implement **`filter()`**, **`map()`**, and **`reduce()`

These are frequently asked JavaScript interview exercises.

### **A. Implement custom filter**

```javascript
function customFilter(array, callback) {
  if (!Array.isArray(array)) {
    throw new TypeError("Expected an array");
  }

  if (typeof callback !== "function") {
    throw new TypeError("Callback must be a function");
  }

  const result = [];

  for (let i = 0; i < array.length; i++) {
    if (i in array && callback(array[i], i, array)) {
      result.push(array[i]);
    }
  }

  return result;
}

console.log(customFilter([1, 2, 3, 4], num => num > 2));
// [3, 4]
```

### **B. Implement custom map**

```javascript
function customMap(array, callback) {
  if (!Array.isArray(array)) {
    throw new TypeError("Expected an array");
  }

  if (typeof callback !== "function") {
    throw new TypeError("Callback must be a function");
  }

  const result = new Array(array.length);

  for (let i = 0; i < array.length; i++) {
    if (i in array) {
      result[i] = callback(array[i], i, array);
    }
  }

  return result;
}

console.log(customMap([1, 2, 3], num => num * 2));
// [2, 4, 6]
```

### **C. Implement custom reduce**

```javascript
function customReduce(array, callback, initialValue) {
  if (!Array.isArray(array)) {
    throw new TypeError("Expected an array");
  }

  if (typeof callback !== "function") {
    throw new TypeError("Callback must be a function");
  }

  const hasInitialValue = arguments.length >= 3;

  let accumulator;
  let startIndex;

  if (hasInitialValue) {
    accumulator = initialValue;
    startIndex = 0;
  } else {
    startIndex = 0;

    while (startIndex < array.length && !(startIndex in array)) {
      startIndex++;
    }

    if (startIndex === array.length) {
      throw new TypeError("Reduce of empty array with no initial value");
    }

    accumulator = array[startIndex];
    startIndex++;
  }

  for (let i = startIndex; i < array.length; i++) {
    if (i in array) {
      accumulator = callback(accumulator, array[i], i, array);
    }
  }

  return accumulator;
}

console.log(
  customReduce([1, 2, 3, 4], (total, num) => total + num, 0)
);
// 10
```

### **Comparison**

| Method     | Purpose                  | Return value |
| ---------- | ------------------------ | ------------ |
| `filter()` | Select matching elements | New array    |
| `map()`    | Transform elements       | New array    |
| `reduce()` | Accumulate values        | Any value    |

**Important interview points:**

- These implementations skip sparse-array holes, like the native methods.
- `map()` preserves holes and array length.
- `filter()` produces a compact result.
- `reduce()` must handle an omitted initial value correctly.
- Native methods also have detailed behavior for array-like objects and mutation during iteration, which these simplified versions do not fully reproduce.

## **5. String Manipulation – Convert camelCase to kebab-case**

**Problem:**

Convert:

```plaintext
backgroundColor → background-color
fontSize        → font-size
marginTop       → margin-top
```

<details><summary>Show Solution</summary>


```javascript
function camelToKebab(str) {
  return str
    .replace(/([a-z0-9])([A-Z])/g, "$1-$2")
    .replace(/([A-Z])([A-Z][a-z])/g, "$1-$2")
    .toLowerCase();
}

console.log(camelToKebab("backgroundColor"));
// background-color

console.log(camelToKebab("fontSize"));
// font-size

console.log(camelToKebab("XMLParser"));
// xml-parser

console.log(camelToKebab("myURLValue"));
// my-url-value
```

**Explanation:**

First regex:

```javascript
/([a-z0-9])([A-Z])/g
```

Finds a lowercase letter or digit followed by an uppercase letter.

Second regex:

```javascript
/([A-Z])([A-Z][a-z])/g
```

Handles acronym-to-word boundaries.

Finally, `toLowerCase()` converts the string to lowercase.

**Real-world use cases:**

- Converting React style property names.
- CSS property generation.
- Converting API field names.
- Normalizing configuration keys.


</details>

## **6. Edge Cases – Implement deep equality**

**Problem:** Compare two nested objects and determine whether their values are deeply equal.

```javascript
const obj1 = {
  name: "John",
  address: {
    city: "Pune"
  }
};

const obj2 = {
  name: "John",
  address: {
    city: "Pune"
  }
};
```

Expected:

```javascript
deepEqual(obj1, obj2); // true
```

**Solution for plain objects, arrays, and Dates:**

```javascript
function deepEqual(a, b) {
  if (Object.is(a, b)) {
    return true;
  }

  if (a === null || b === null) {
    return false;
  }

  if (typeof a !== "object" || typeof b !== "object") {
    return false;
  }

  if (Object.getPrototypeOf(a) !== Object.getPrototypeOf(b)) {
    return false;
  }

  if (a instanceof Date) {
    return a.getTime() === b.getTime();
  }

  if (Array.isArray(a)) {
    if (a.length !== b.length) {
      return false;
    }

    for (let i = 0; i < a.length; i++) {
      if ((i in a) !== (i in b)) {
        return false;
      }

      if (i in a && !deepEqual(a[i], b[i])) {
        return false;
      }
    }

    return true;
  }

  const keysA = Reflect.ownKeys(a);
  const keysB = Reflect.ownKeys(b);

  if (keysA.length !== keysB.length) {
    return false;
  }

  for (const key of keysA) {
    if (!Object.hasOwn(b, key)) {
      return false;
    }

    if (!deepEqual(a[key], b[key])) {
      return false;
    }
  }

  return true;
}

console.log(deepEqual(obj1, obj2));
// true
```

**Test cases:**

```javascript
console.log(deepEqual(10, 10)); 
// true

console.log(deepEqual([1, 2], [1, 2]));
// true

console.log(deepEqual(
  { a: { b: 10 } },
  { a: { b: 10 } }
));
// true

console.log(deepEqual(
  { a: 10 },
  { a: 20 }
));
// false

console.log(deepEqual(new Date("2026-01-01"), new Date("2026-01-01")));
// true
```

**Important limitation:** This implementation is not a universal deep equality algorithm. It assumes ordinary data objects, arrays, and Dates. It does not correctly handle Map, Set, RegExp, typed arrays, custom class instances, accessors, or circular references.

For production use, define the supported data types and semantics first. Circular references require tracking pairs of already-compared objects using a `WeakMap` or equivalent.

**Senior React scenario:** Why is deep equality useful?

- Prevent unnecessary calculations.
- Compare API responses.
- Implement custom memoization.
- Understand why React's default `memo` comparison is not deep equality.

React's default `memo` comparison is shallow, not deep.

## **7. Utility Design – Implement **`getElementPath()`

**Problem:** Generate the DOM hierarchy path from a target element to the root.

Example:

```html
<div id="root">
  <section>
    <ul>
      <li>Home</li>
      <li>Products</li>
    </ul>
  </section>
</div>
```

Expected output:

```plaintext
div#root > section > ul > li:nth-of-type(2)
```

<details><summary>Show Solution</summary>


```javascript
function getElementPath(root, target) {
  if (!(root instanceof Element) || !(target instanceof Element)) {
    throw new TypeError("Both arguments must be Elements");
  }

  if (root === target) {
    return "";
  }

  if (!root.contains(target)) {
    throw new Error("Target is outside root");
  }

  const path = [];
  let current = target;

  while (current !== root) {
    let selector = current.tagName.toLowerCase();

    if (current.id) {
      selector += `#${CSS.escape(current.id)}`;
      path.unshift(selector);
      break;
    }

    if (current.classList.length) {
      selector += Array.from(current.classList)
        .map(className => `.${CSS.escape(className)}`)
        .join("");
    }

    const parent = current.parentElement;

    const sameTagSiblings = Array.from(parent.children).filter(
      child => child.tagName === current.tagName
    );

    if (sameTagSiblings.length > 1) {
      selector += `:nth-of-type(${
        sameTagSiblings.indexOf(current) + 1
      })`;
    }

    path.unshift(selector);
    current = parent;
  }

  return path.join(" > ");
}
```

**Usage:**

```javascript
const root = document.querySelector("#root");
const target = root.querySelector("li:nth-of-type(2)");

const path = getElementPath(root, target);

console.log(path);
```

Expected:

```css
section > ul > li:nth-of-type(2)
```

**Real-world use cases:**

- Browser inspection tools.
- UI automation.
- Element tracking.
- DOM debugging.
- Test automation frameworks.

Note: Like the previous selector exercise, this implementation assumes IDs are unique and does not handle Shadow DOM boundaries.


</details>

## **8. Utility Design – Implement **`querySelectorAll()`** for a simplified DOM tree**

**Problem:** Implement a basic selector search for a custom DOM tree.

We will support:

- Tag selectors.
- Class selectors.
- ID selectors.

Example tree:

```plaintext
div#root
 ├── p.text
 ├── span.active
 └── div.container
      └── p.text
```

<details><summary>Show Solution</summary>


```javascript
function matchesSimpleSelector(element, selector) {
  if (selector.startsWith("#")) {
    return element.id === selector.slice(1);
  }

  if (selector.startsWith(".")) {
    return element.classList.includes(selector.slice(1));
  }

  return element.tagName.toLowerCase() === selector.toLowerCase();
}

function querySelectorAll(root, selector) {
  if (!root || !Array.isArray(root.children)) {
    throw new TypeError("Invalid root node");
  }

  if (typeof selector !== "string" || !selector.trim()) {
    throw new TypeError("Selector must be a non-empty string");
  }

  const result = [];

  function traverse(node) {
    for (const child of node.children) {
      if (matchesSimpleSelector(child, selector)) {
        result.push(child);
      }

      traverse(child);
    }
  }

  traverse(root);

  return result;
}
```

**Example data:**

```javascript
const root = {
  tagName: "div",
  id: "root",
  classList: [],
  children: [
    {
      tagName: "p",
      id: "",
      classList: ["text"],
      children: []
    },
    {
      tagName: "span",
      id: "",
      classList: ["active"],
      children: []
    },
    {
      tagName: "div",
      id: "",
      classList: ["container"],
      children: [
        {
          tagName: "p",
          id: "",
          classList: ["text"],
          children: []
        }
      ]
    }
  ]
};

console.log(querySelectorAll(root, "p").length);
// 2

console.log(querySelectorAll(root, ".text").length);
// 2

console.log(querySelectorAll(root, "#root").length);
// 0
```

The root itself is excluded, matching the descendant-search behavior of native `querySelectorAll()`.

**Limitations:**

- No descendant or child combinators.
- No multiple classes.
- No attribute selectors.
- No pseudo-classes.
- No CSS escaping.
- Recursive traversal can overflow for extremely deep trees.


</details>

# **Final revision – What you should be able to explain**

| Exercise                    | Main concept                          | Complexity                         |
| --------------------------- | ------------------------------------- | ---------------------------------- |
| Closest parent              | Parent traversal                      | O(h)                               |
| Find descendants            | DFS recursion                         | O(n)                               |
| Simplified matches          | CSS selector parsing                  | O(1) for supported selectors       |
| Custom filter               | Array iteration                       | O(n)                               |
| Custom map                  | Array transformation                  | O(n)                               |
| Custom reduce               | Accumulator pattern                   | O(n)                               |
| Camel to kebab              | Regular expressions                   | O(n)                               |
| Deep equality               | Recursion and object comparison       | O(n) for ordinary tree-shaped data |
| getElementPath              | DOM traversal and selector generation | O(h + Σsᵢ)                         |
| Simplified querySelectorAll | Tree traversal                        | O(n)                               |

## **Recommended practice order**

1. Closest parent with a class.
2. Find all descendants.
3. Implement custom `filter`, `map`, and `reduce`.
4. Convert camelCase to kebab-case.
5. Implement simplified `matches()`.
6. Implement `getElementPath()`.
7. Implement simplified `querySelectorAll()`.
8. Implement deep equality.

**Senior developer challenge:** For every implementation, be prepared to answer:

- What happens with `null` or invalid inputs?
- Does it mutate the original data?
- How does it handle nested structures?
- What happens with duplicate values or identifiers?
- What is the time and space complexity?
- How would you test boundary conditions?
- How would you make it safe for production use?

These questions are often more revealing in a senior interview than simply asking you to write the function.

# **Senior JavaScript Coding Practice – 8 Exercises**

We'll use these eight exercises as a structured JavaScript interview preparation set. Each exercise includes the problem statement, implementation, test cases, edge cases, and interview follow-up questions.

## **Exercise 1: Find the closest parent with a class**

DOM traversal

Easy

**Problem:** Given a DOM element and a class name, find the nearest ancestor containing that class.

Example:

```html
<div class="container">
  <div class="card">
    <div class="content">
      <button id="submit">Submit</button>
    </div>
  </div>
</div>
```

Find the closest parent with class `card`.

<details><summary>Show Solution</summary>


```javascript
function findClosestParent(element, className) {
  if (!(element instanceof Element)) {
    throw new TypeError("Expected a DOM element");
  }

  let current = element.parentElement;

  while (current) {
    if (current.classList.contains(className)) {
      return current;
    }

    current = current.parentElement;
  }

  return null;
}

const button = document.querySelector("#submit");

console.log(findClosestParent(button, "card"));
```

**Test cases:**

```javascript
// Matching parent exists
findClosestParent(button, "card"); // HTMLDivElement

// No matching parent
findClosestParent(button, "unknown"); // null

// Include the target itself instead
// Start traversal with: let current = element;
```

**Interview questions:**

1. Difference between `parentElement` and `parentNode`?
2. Difference between `closest()` and `matches()`?
3. How would you find the closest ancestor matching multiple classes?
4. How would you handle Shadow DOM?

Native alternative:

```javascript
button.closest(".card");
```


</details>

## **Exercise 2: Find all descendants of a particular tag**

DOM traversal

Easy

**Problem:** Find all descendant elements matching a particular tag name.

Example:

```html
<div id="root">
  <section>
    <p>First paragraph</p>
    <div>
      <p>Second paragraph</p>
    </div>
  </section>
</div>
```

Expected result: Two paragraph elements.

**Solution using recursion:**

```javascript
function findDescendants(root, tagName) {
  if (!(root instanceof Element)) {
    throw new TypeError("Root must be an Element");
  }

  if (typeof tagName !== "string" || !tagName.trim()) {
    throw new TypeError("Tag name must be a non-empty string");
  }

  const result = [];
  const expectedTag = tagName.toUpperCase();

  function traverse(element) {
    for (const child of element.children) {
      if (child.tagName === expectedTag) {
        result.push(child);
      }

      traverse(child);
    }
  }

  traverse(root);

  return result;
}

const root = document.querySelector("#root");

console.log(findDescendants(root, "p"));
```

**Solution using iterative DFS:**

```javascript
function findDescendantsIterative(root, tagName) {
  const result = [];
  const expectedTag = tagName.toUpperCase();
  const stack = Array.from(root.children).reverse();

  while (stack.length > 0) {
    const current = stack.pop();

    if (current.tagName === expectedTag) {
      result.push(current);
    }

    for (let i = current.children.length - 1; i >= 0; i--) {
      stack.push(current.children[i]);
    }
  }

  return result;
}
```

**Interview questions:**

1. What is DFS?
2. What is BFS?
3. How can recursion cause stack overflow?
4. Difference between `children` and `childNodes`?
5. How would you preserve document order in iterative traversal?

Complexity: O(n) time, O(h) recursive stack space, excluding the output.

## **Exercise 3: Implement custom **`filter()`**, **`map()`**, and **`reduce()`

Array methods

Medium

### **A. Custom filter**

**Problem:** Implement your own version of JavaScript's `filter()`.

```javascript
function customFilter(array, callback) {
  if (!Array.isArray(array)) {
    throw new TypeError("Expected an array");
  }

  if (typeof callback !== "function") {
    throw new TypeError("Callback must be a function");
  }

  const result = [];

  for (let i = 0; i < array.length; i++) {
    if (i in array && callback(array[i], i, array)) {
      result.push(array[i]);
    }
  }

  return result;
}

console.log(customFilter([1, 2, 3, 4, 5], num => num > 2));
// [3, 4, 5]
```

### **B. Custom map**

**Problem:** Implement your own version of `map()`.

```javascript
function customMap(array, callback) {
  if (!Array.isArray(array)) {
    throw new TypeError("Expected an array");
  }

  if (typeof callback !== "function") {
    throw new TypeError("Callback must be a function");
  }

  const result = new Array(array.length);

  for (let i = 0; i < array.length; i++) {
    if (i in array) {
      result[i] = callback(array[i], i, array);
    }
  }

  return result;
}

console.log(customMap([1, 2, 3], num => num * 2));
// [2, 4, 6]
```

### **C. Custom reduce**

**Problem:** Implement your own version of `reduce()`.

```javascript
function customReduce(array, callback, initialValue) {
  if (!Array.isArray(array)) {
    throw new TypeError("Expected an array");
  }

  if (typeof callback !== "function") {
    throw new TypeError("Callback must be a function");
  }

  const hasInitialValue = arguments.length >= 3;

  let accumulator;
  let startIndex = 0;

  if (hasInitialValue) {
    accumulator = initialValue;
  } else {
    while (startIndex < array.length && !(startIndex in array)) {
      startIndex++;
    }

    if (startIndex === array.length) {
      throw new TypeError(
        "Reduce of empty array with no initial value"
      );
    }

    accumulator = array[startIndex];
    startIndex++;
  }

  for (let i = startIndex; i < array.length; i++) {
    if (i in array) {
      accumulator = callback(
        accumulator,
        array[i],
        i,
        array
      );
    }
  }

  return accumulator;
}

console.log(
  customReduce([1, 2, 3, 4], (total, value) => total + value, 0)
);
// 10
```

**Important interview scenarios:**

```javascript
// Filter even numbers
customFilter([1, 2, 3, 4], num => num % 2 === 0);

// Map employee names
customMap(
  [{ name: "A" }, { name: "B" }],
  employee => employee.name
);

// Calculate total salary
customReduce(
  [{ salary: 1000 }, { salary: 2000 }],
  (total, employee) => total + employee.salary,
  0
);
```

**Interview questions:**

1. Difference between `map()` and `forEach()`?
2. Why does `map()` preserve array length?
3. What happens when `reduce()` has no initial value?
4. What is a sparse array?
5. Why do we use `i in array`?
6. Are these methods mutating or non-mutating?

## **Exercise 4: Convert camelCase to kebab-case**

String manipulation

Easy

**Problem:** Convert camelCase strings into kebab-case strings.

Expected:

```plaintext
backgroundColor  → background-color
fontSize         → font-size
marginTop        → margin-top
XMLParser        → xml-parser
myURLValue       → my-url-value
```

<details><summary>Show Solution</summary>


```javascript
function camelToKebab(str) {
  if (typeof str !== "string") {
    throw new TypeError("Expected a string");
  }

  return str
    .replace(/([a-z0-9])([A-Z])/g, "$1-$2")
    .replace(/([A-Z])([A-Z][a-z])/g, "$1-$2")
    .toLowerCase();
}

console.log(camelToKebab("backgroundColor"));
// background-color

console.log(camelToKebab("XMLParser"));
// xml-parser

console.log(camelToKebab("myURLValue"));
// my-url-value
```

**Interview questions:**

1. Explain the first regular expression.
2. Explain the second regular expression.
3. How would you handle spaces?
4. How would you convert kebab-case back to camelCase?
5. What is the difference between `replace()` and `replaceAll()`?


</details>

## **Exercise 5: Implement simplified **`matches()`

CSS selectors

Medium

**Problem:** Implement a simplified CSS selector matching function.

Supported selectors:

- `div`
- `#header`
- `.active`
- `div.active`

<details><summary>Show Solution</summary>


```javascript
function matchesSimple(element, selector) {
  if (!(element instanceof Element)) {
    return false;
  }

  if (typeof selector !== "string" || !selector.trim()) {
    return false;
  }

  selector = selector.trim();

  // ID selector
  if (selector.startsWith("#")) {
    return element.id === selector.slice(1);
  }

  // Class selector
  if (selector.startsWith(".")) {
    return element.classList.contains(selector.slice(1));
  }

  // Tag selector
  if (/^[a-zA-Z][a-zA-Z0-9-]*$/.test(selector)) {
    return element.tagName.toLowerCase() === selector.toLowerCase();
  }

  // Tag + class selector
  const match = selector.match(
    /^([a-zA-Z][a-zA-Z0-9-]*)\.([a-zA-Z0-9_-]+)$/
  );

  if (match) {
    const [, tagName, className] = match;

    return (
      element.tagName.toLowerCase() === tagName.toLowerCase() &&
      element.classList.contains(className)
    );
  }

  throw new Error("Unsupported selector");
}
```

**Example:**

```javascript
const button = document.querySelector("button");

console.log(matchesSimple(button, "button"));
console.log(matchesSimple(button, ".active"));
console.log(matchesSimple(button, "button.active"));
```

**Interview questions:**

1. What does `Element.matches()` do?
2. How does `querySelector()` use CSS selectors?
3. What is the difference between a class selector and an ID selector?
4. How would you support multiple classes?
5. How would you implement descendant combinators?

Native alternative:

```javascript
element.matches("button.active");
```


</details>

## **Exercise 6: Implement **`getElementPath()`

DOM utility design

Medium

**Problem:** Generate a CSS selector path from a root element to a target element.

Example:

```html
<div id="root">
  <section>
    <ul>
      <li>Home</li>
      <li>Products</li>
    </ul>
  </section>
</div>
```

Expected:

```css
section > ul > li:nth-of-type(2)
```

<details><summary>Show Solution</summary>


```javascript
function getElementPath(root, target) {
  if (!(root instanceof Element) || !(target instanceof Element)) {
    throw new TypeError("Both arguments must be Elements");
  }

  if (root === target) {
    return "";
  }

  if (!root.contains(target)) {
    throw new Error("Target is outside root");
  }

  const path = [];
  let current = target;

  while (current !== root) {
    let selector = current.tagName.toLowerCase();

    if (current.id) {
      selector += `#${CSS.escape(current.id)}`;
      path.unshift(selector);
      break;
    }

    if (current.classList.length) {
      selector += Array.from(current.classList)
        .map(className => `.${CSS.escape(className)}`)
        .join("");
    }

    const parent = current.parentElement;

    const siblings = Array.from(parent.children).filter(
      child => child.tagName === current.tagName
    );

    if (siblings.length > 1) {
      selector += `:nth-of-type(${
        siblings.indexOf(current) + 1
      })`;
    }

    path.unshift(selector);
    current = parent;
  }

  return path.join(" > ");
}
```

**Interview questions:**

1. Why use `unshift()`?
2. Difference between `nth-child()` and `nth-of-type()`?
3. Why use `CSS.escape()`?
4. What happens when target is outside root?
5. How do you handle duplicate IDs?
6. How would you support Shadow DOM?


</details>

## **Exercise 7: Implement simplified **`querySelectorAll()`

Tree traversal

Medium

**Problem:** Implement a simplified `querySelectorAll()` for a custom DOM-like tree.

Supported selectors:

- Tag name.
- Class name.
- ID.

Example tree:

```plaintext
div#root
 ├── p.text
 ├── span.active
 └── div.container
      └── p.text
```

<details><summary>Show Solution</summary>


```javascript
function matchesSelector(node, selector) {
  if (selector.startsWith("#")) {
    return node.id === selector.slice(1);
  }

  if (selector.startsWith(".")) {
    return node.classList.includes(selector.slice(1));
  }

  return node.tagName.toLowerCase() === selector.toLowerCase();
}

function querySelectorAll(root, selector) {
  if (!root || !Array.isArray(root.children)) {
    throw new TypeError("Invalid root");
  }

  if (typeof selector !== "string" || !selector.trim()) {
    throw new TypeError("Invalid selector");
  }

  const result = [];

  function traverse(node) {
    for (const child of node.children) {
      if (matchesSelector(child, selector)) {
        result.push(child);
      }

      traverse(child);
    }
  }

  traverse(root);

  return result;
}
```

**Example:**

```javascript
const root = {
  tagName: "div",
  id: "root",
  classList: [],
  children: [
    {
      tagName: "p",
      id: "",
      classList: ["text"],
      children: []
    },
    {
      tagName: "span",
      id: "",
      classList: ["active"],
      children: []
    },
    {
      tagName: "div",
      id: "",
      classList: ["container"],
      children: [
        {
          tagName: "p",
          id: "",
          classList: ["text"],
          children: []
        }
      ]
    }
  ]
};

console.log(querySelectorAll(root, "p").length);
// 2

console.log(querySelectorAll(root, ".text").length);
// 2

console.log(querySelectorAll(root, "#root").length);
// 0
```

**Interview questions:**

1. What is DFS?
2. What is BFS?
3. How would you support `div > p`?
4. How would you support `div p`?
5. How would you avoid recursive stack overflow?
6. How would you preserve document order?


</details>

## **Exercise 8: Implement deep equality**

JavaScript fundamentals

Advanced

**Problem:** Compare two nested objects and determine whether they have equivalent values.

Example:

```javascript
const obj1 = {
  name: "John",
  address: {
    city: "Pune"
  }
};

const obj2 = {
  name: "John",
  address: {
    city: "Pune"
  }
};

console.log(deepEqual(obj1, obj2));
// true
```

**Solution for plain objects, arrays, and Dates:**

```javascript
function deepEqual(a, b) {
  if (Object.is(a, b)) {
    return true;
  }

  if (a === null || b === null) {
    return false;
  }

  if (typeof a !== "object" || typeof b !== "object") {
    return false;
  }

  if (Object.getPrototypeOf(a) !== Object.getPrototypeOf(b)) {
    return false;
  }

  if (a instanceof Date) {
    return a.getTime() === b.getTime();
  }

  if (Array.isArray(a)) {
    if (a.length !== b.length) {
      return false;
    }

    for (let i = 0; i < a.length; i++) {
      if ((i in a) !== (i in b)) {
        return false;
      }

      if (i in a && !deepEqual(a[i], b[i])) {
        return false;
      }
    }

    return true;
  }

  const keysA = Reflect.ownKeys(a);
  const keysB = Reflect.ownKeys(b);

  if (keysA.length !== keysB.length) {
    return false;
  }

  for (const key of keysA) {
    if (!Object.hasOwn(b, key)) {
      return false;
    }

    if (!deepEqual(a[key], b[key])) {
      return false;
    }
  }

  return true;
}
```

**Test cases:**

```javascript
console.log(deepEqual(10, 10));
// true

console.log(deepEqual([1, 2], [1, 2]));
// true

console.log(deepEqual(
  { a: { b: 10 } },
  { a: { b: 10 } }
));
// true

console.log(deepEqual(
  { a: 10 },
  { a: 20 }
));
// false

console.log(deepEqual(
  new Date("2026-01-01"),
  new Date("2026-01-01")
));
// true
```

**Important limitations:** This implementation does not support circular references, Map, Set, RegExp, typed arrays, or custom class instances. It also reads property values directly, so getters can execute during comparison.

**Interview questions:**

1. Difference between shallow equality and deep equality?
2. Why does `{}` === `{}` return false?
3. How would you handle circular references?
4. What is the role of `WeakMap`?
5. How does React.memo compare props?
6. Why can deep comparison be expensive?

# **Final revision table**

| #   | Exercise                    | Main concept        | Difficulty |
| --- | --------------------------- | ------------------- | ---------- |
| 1   | Closest parent              | DOM traversal       | Easy       |
| 2   | Find descendants            | DFS / recursion     | Easy       |
| 3   | Custom filter, map, reduce  | Array methods       | Medium     |
| 4   | camelCase to kebab-case     | Regex / strings     | Easy       |
| 5   | Simplified matches          | CSS selectors       | Medium     |
| 6   | getElementPath              | DOM / CSS           | Medium     |
| 7   | Simplified querySelectorAll | Tree traversal      | Medium     |
| 8   | Deep equality               | Recursion / objects | Advanced   |

## **Practice mode**

You can now practice these as an interview rather than just reading the solutions.

**Your coding progress**

# **0/8**

1\. Closest parent with a class

2\. Find all descendants

3\. Custom filter, map and reduce

4\. camelCase to kebab-case

5\. Simplified matches()

6\. getElementPath()

7\. Simplified querySelectorAll()

8\. Deep equality

Reset progress

**My recommendation:** Practice each problem without looking at the solution first. Then explain the approach, edge cases, complexity, and testing strategy as if you were answering a senior developer interviewer.

# **Senior JavaScript Interview Questions – Deep Equality and Utility Function Design**

These questions test whether you can move beyond writing code that works for a simple example and understand correctness, performance, edge cases, and production requirements.

I'll explain them using the `deepEqual()` function and the eight coding exercises we've been practicing.

# **Part 1: General coding interview questions**

## **1. What happens with **`null`** or invalid inputs?**

JavaScript has some important type-checking behaviors.

```javascript
console.log(typeof null);
// "object"

console.log(typeof []);
// "object"

console.log(typeof {});
// "object"

console.log(typeof undefined);
// "undefined"
```

This means the following validation is insufficient:

```javascript
if (typeof value === "object") {
  // This also accepts null and arrays.
}
```

A safer validation:

```javascript
function isObject(value) {
  return value !== null && typeof value === "object";
}
```

For plain objects only:

```javascript
function isPlainObject(value) {
  if (value === null || typeof value !== "object") {
    return false;
  }

  const prototype = Object.getPrototypeOf(value);

  return (
    prototype === Object.prototype ||
    prototype === null
  );
}
```

**Interview answer:** I validate inputs before processing them. I distinguish between `null`, arrays, plain objects, and special objects because they require different handling.

## **2. Does it mutate the original data?**

Mutation means modifying the original object or array.

Example of mutation:

```javascript
const user = {
  name: "John",
  age: 30
};

function removeAge(user) {
  delete user.age;
  return user;
}

removeAge(user);

console.log(user);
// { name: "John" }
```

The original object has changed.

Non-mutating approach:

```javascript
const user = {
  name: "John",
  age: 30
};

function removeAge(user) {
  const { age, ...result } = user;
  return result;
}

const updatedUser = removeAge(user);

console.log(user);
// { name: "John", age: 30 }

console.log(updatedUser);
// { name: "John" }
```

**Interview answer:** I prefer immutable transformations when working with React state because React relies heavily on reference identity to detect changes.

## **3. How does it handle nested structures?**

Consider:

```javascript
const user = {
  name: "John",
  address: {
    city: "Pune",
    country: "India"
  },
  skills: ["React", "JavaScript"]
};
```

A recursive function processes nested objects by calling itself.

```javascript
function printValues(value) {
  if (value === null || typeof value !== "object") {
    console.log(value);
    return;
  }

  for (const key of Object.keys(value)) {
    printValues(value[key]);
  }
}

printValues(user);
```

Output:

```plaintext
John
Pune
India
React
JavaScript
```

**How recursion works:**

1. Check whether the current value is an object.
2. If primitive, process it.
3. If an object, iterate through its properties.
4. Recursively process each property.
5. Stop when all nested values are processed.

**Interview answer:** I use recursion for nested structures, but for deeply nested or untrusted input, I consider iterative traversal to avoid call stack overflow.

## **4. What happens with duplicate values or identifiers?**

There are two different situations.

**A. Duplicate values**

```javascript
const arr = [10, 20, 10, 30, 20];
```

If duplicates should be removed:

```javascript
const unique = [...new Set(arr)];

console.log(unique);
// [10, 20, 30]
```

**B. Duplicate identifiers**

```javascript
const users = [
  { id: 1, name: "John" },
  { id: 1, name: "David" },
  { id: 2, name: "Smith" }
];
```

Duplicate IDs can cause problems in React lists.

```javascript
{users.map(user => (
  <div key={user.id}>
    {user.name}
  </div>
))}
```

Here, two elements have the same key.

Better approach: ensure IDs are unique at the data source or create stable unique identifiers.

**Interview answer:** I first clarify whether duplicates are allowed. If uniqueness is required, I enforce it using a `Set` or `Map`, or validate identifiers at the API boundary. I avoid using array indexes as React keys when list items can change order.

## **5. What is the time and space complexity?**

Consider:

```javascript
function findValue(arr, target) {
  for (const item of arr) {
    if (item === target) {
      return true;
    }
  }

  return false;
}
```

| Complexity | Meaning           |
| ---------- | ----------------- |
| O(1)       | Constant time     |
| O(n)       | Linear time       |
| O(n²)      | Quadratic time    |
| O(log n)   | Logarithmic time  |
| O(n log n) | Linearithmic time |

For the above function:

- Best case: O(1), first element matches.
- Worst case: O(n), target is last or absent.
- Auxiliary space: O(1).

For recursive deep equality on ordinary tree-shaped objects:

- Time: O(n), where n is the number of compared properties/elements.
- Recursion stack: O(d), where d is maximum nesting depth.
- Additional memory can increase if tracking visited object pairs.

**Interview answer:** I analyze both time and auxiliary space. For recursive algorithms, I pay particular attention to maximum nesting depth and the possibility of repeated object references.

## **6. How would you test boundary conditions?**

For a function such as `deepEqual()`, I would test:

| Test case                            | Expected result                   |
| ------------------------------------ | --------------------------------- |
| Same primitive values                | `true`                            |
| Different primitive values           | `false`                           |
| Both values `null`                   | `true`                            |
| One value `null`                     | `false`                           |
| Empty objects                        | `true`                            |
| Different object properties          | `false`                           |
| Same nested objects                  | `true`                            |
| Different nested values              | `false`                           |
| Same arrays                          | `true`                            |
| Different array lengths              | `false`                           |
| Same Date values                     | `true`                            |
| Different Date values                | `false`                           |
| `NaN` and `NaN`                      | `true` with `Object.is` semantics |
| Sparse array vs explicit `undefined` | `false`                           |
| Circular references                  | Must terminate if supported       |

Example:

```javascript
console.assert(deepEqual(10, 10) === true);

console.assert(deepEqual(10, 20) === false);

console.assert(deepEqual({}, {}) === true);

console.assert(
  deepEqual(
    { user: { name: "John" } },
    { user: { name: "John" } }
  ) === true
);

console.assert(
  deepEqual([1, 2], [1, 2]) === true
);

console.assert(
  deepEqual([1, 2], [1, 3]) === false
);
```

**Interview answer:** I test happy paths, invalid inputs, boundary conditions, nested values, and performance-related cases. I also test that the function doesn't mutate its inputs.

## **7. How would you make it safe for production use?**

I would consider these seven areas:

| Area             | Production consideration                            |
| ---------------- | --------------------------------------------------- |
| Input validation | Validate arguments and supported types              |
| Mutation         | Avoid unexpected changes to original data           |
| Recursion        | Handle deep nesting and circular references         |
| Performance      | Avoid unnecessary repeated processing               |
| Security         | Avoid unsafe HTML insertion and prototype pollution |
| Error handling   | Return predictable results or meaningful errors     |
| Testing          | Unit tests, boundary tests, and performance tests   |

For DOM utilities, I would additionally consider:

- Detached elements.
- Shadow DOM.
- Cross-window elements.
- Invalid CSS selectors.
- Duplicate IDs.
- Browser compatibility.

**Senior interview answer:**

"I first define the function's contract, including accepted inputs and expected outputs. Then I handle invalid values, nested structures, mutation, and edge cases. I analyze time and space complexity, add unit tests, and profile performance before using it in production."

# **Part 2: Deep equality – Advanced interview questions**

## **1. Difference between shallow equality and deep equality?**

**Shallow equality** compares top-level properties and their values using reference/value equality.

**Deep equality** recursively compares nested properties and their values.

Example:

```javascript
const obj1 = {
  name: "John",
  address: {
    city: "Pune"
  }
};

const obj2 = {
  name: "John",
  address: {
    city: "Pune"
  }
};
```

Shallow comparison:

```javascript
console.log(obj1 === obj2);
// false
```

Even shallow property-by-property comparison finds the nested `address` references different:

```javascript
console.log(obj1.name === obj2.name);
// true

console.log(obj1.address === obj2.address);
// false
```

Deep comparison:

```javascript
console.log(deepEqual(obj1, obj2));
// true
```

| Feature          | Shallow equality                          | Deep equality                  |
| ---------------- | ----------------------------------------- | ------------------------------ |
| Primitive values | Compares values                           | Compares values                |
| Nested objects   | Compares references                       | Compares nested contents       |
| Performance      | Generally faster                          | Can be expensive               |
| Complexity       | Usually O(number of top-level properties) | Depends on entire object graph |
| Common use       | React.memo default comparison             | Custom comparison utilities    |

**Interview answer:** Shallow equality checks whether top-level values or references match. Deep equality recursively checks nested structures.

## **2. Why does **`{}`** === **`{}`** return false?**

Because JavaScript objects are compared by reference, not by their contents.

```javascript
const a = {};
const b = {};

console.log(a === b);
// false
```

These are two different objects stored at different memory locations.

However:

```javascript
const a = {};

const b = a;

console.log(a === b);
// true
```

Both variables reference the same object.

More examples:

```javascript
console.log([1, 2] === [1, 2]);
// false

console.log(new Date(2026, 0, 1) === new Date(2026, 0, 1));
// false
```

**Interview answer:** Objects and arrays use reference equality with `===`. Two separately created objects are different references, even if their properties contain identical values.

## **3. How would you handle circular references?**

Consider:

```javascript
const obj1 = { name: "John" };
obj1.self = obj1;

const obj2 = { name: "John" };
obj2.self = obj2;
```

A naive recursive deep equality function will keep comparing:

```plaintext
obj1.self → obj1.self → obj1.self → ...
```

Eventually, it causes a stack overflow.

### **Solution using WeakMap**

We track object pairs that have already been compared.

```javascript
function deepEqual(a, b, seen = new WeakMap()) {
  if (Object.is(a, b)) {
    return true;
  }

  if (
    a === null ||
    b === null ||
    typeof a !== "object" ||
    typeof b !== "object"
  ) {
    return false;
  }

  if (Object.getPrototypeOf(a) !== Object.getPrototypeOf(b)) {
    return false;
  }

  if (a instanceof Date) {
    return a.getTime() === b.getTime();
  }

  let compared = seen.get(a);

  if (compared?.has(b)) {
    return true;
  }

  if (!compared) {
    compared = new WeakSet();
    seen.set(a, compared);
  }

  compared.add(b);

  if (Array.isArray(a)) {
    if (a.length !== b.length) {
      return false;
    }

    for (let i = 0; i < a.length; i++) {
      if ((i in a) !== (i in b)) {
        return false;
      }

      if (i in a && !deepEqual(a[i], b[i], seen)) {
        return false;
      }
    }

    return true;
  }

  const keysA = Reflect.ownKeys(a);
  const keysB = Reflect.ownKeys(b);

  if (keysA.length !== keysB.length) {
    return false;
  }

  for (const key of keysA) {
    if (!Object.hasOwn(b, key)) {
      return false;
    }

    if (!deepEqual(a[key], b[key], seen)) {
      return false;
    }
  }

  return true;
}
```

Test:

```javascript
const obj1 = { name: "John" };
obj1.self = obj1;

const obj2 = { name: "John" };
obj2.self = obj2;

console.log(deepEqual(obj1, obj2));
// true
```

**Important:** This implementation handles circular references for ordinary objects and arrays, but is not a universal object-graph equality algorithm. It uses a coinductive comparison policy and does not fully distinguish every possible graph topology involving shared references. A production implementation must define whether aliasing relationships must also match.

## **4. What is the role of WeakMap?**

`WeakMap` stores key-value pairs where keys must be objects.

Example:

```javascript
const weakMap = new WeakMap();

const user = {
  name: "John"
};

weakMap.set(user, {
  visited: true
});

console.log(weakMap.get(user));
// { visited: true }
```

Important characteristics:

1. Object keys only.
2. Keys are weakly held.
3. Not iterable.
4. No `size` property.
5. Useful for tracking objects without preventing their garbage collection solely because of the map.

**Why use it in deep equality?**

To remember which object pairs have already been compared.

```plaintext
Object A → Object B
```

If the same pair is encountered again due to a circular reference, we avoid repeating the comparison.

**WeakMap vs WeakSet:**

| WeakMap                    | WeakSet                             |
| -------------------------- | ----------------------------------- |
| Stores key-value pairs     | Stores objects                      |
| `set()`                    | `add()`                             |
| `get()`                    | `has()`                             |
| `delete()`                 | `delete()`                          |
| Useful for object mappings | Useful for tracking visited objects |

## **5. How does React.memo compare props?**

`React.memo` prevents unnecessary component rendering when props have not changed according to its comparison.

By default, React compares each prop using `Object.is`.

Example:

```javascript
import React from "react";

const UserProfile = React.memo(function UserProfile({ user }) {
  console.log("UserProfile rendered");

  return <h2>{user.name}</h2>;
});

export default function App() {
  const user = {
    name: "John"
  };

  return <UserProfile user={user} />;
}
```

If the parent renders again and creates a new object:

```javascript
<UserProfile user={{ name: "John" }} />
```

The new object has a different reference, so the default prop comparison considers it changed.

### **Solution using useMemo**

```javascript
import React, { useMemo } from "react";

function App() {
  const user = useMemo(
    () => ({ name: "John" }),
    []
  );

  return <UserProfile user={user} />;
}
```

Now the object reference remains stable across renders while the dependencies remain unchanged.

### **Custom comparison**

```javascript
const UserProfile = React.memo(
  function UserProfile({ user }) {
    return <h2>{user.name}</h2>;
  },
  (previousProps, nextProps) => {
    return previousProps.user.name === nextProps.user.name;
  }
);
```

The comparator returns:

- `true`: props are considered equal; React can skip rendering this component.
- `false`: props are considered changed; React renders the component.

**Important:** A custom comparator must account for every prop that affects rendering, including function props. Ignoring changed callbacks can cause stale behavior.

## **6. Why can deep comparison be expensive?**

Consider:

```javascript
const obj1 = {
  user: {
    profile: {
      name: "John",
      address: {
        city: "Pune"
      }
    }
  }
};
```

A deep equality function must recursively inspect nested properties.

For large objects:

```javascript
const data = {
  users: Array.from({ length: 10000 }, (_, index) => ({
    id: index,
    profile: {
      name: `User ${index}`,
      active: true
    }
  }))
};
```

Deep comparison can require visiting thousands of properties.

Potential problems:

1. CPU overhead.
2. Increased render time.
3. Deep recursion and stack overflow.
4. Repeated comparisons of unchanged data.
5. Complex handling of circular references and special objects.

### **React performance example**

Avoid automatically doing this:

```javascript
const MyComponent = React.memo(
  Component,
  (prev, next) => deepEqual(prev, next)
);
```

If the deep comparison costs more than rendering the component, this optimization can make performance worse.

Better approaches:

- Keep state updates immutable.
- Preserve references for unchanged data.
- Use `React.memo` when profiling shows it helps.
- Use `useMemo` for expensive calculations when appropriate.
- Use `useCallback` when stable callback identity is useful.
- Normalize large data structures.
- Avoid unnecessary object creation.

**Senior interview answer:**

"Deep comparison is expensive because it traverses nested structures and compares their values recursively. In React, I prefer predictable immutable updates and stable references over deep comparison. I use custom comparators only when profiling demonstrates a benefit."

# **Part 3: Quick senior interview revision**

| Question                           | Key answer                                                    |
| ---------------------------------- | ------------------------------------------------------------- |
| Shallow vs deep equality?          | Top-level/reference comparison vs recursive value comparison  |
| Why `{}` === `{}` is false?        | Different object references                                   |
| How handle circular references?    | Track previously compared object pairs                        |
| Why WeakMap?                       | Track object relationships without strongly retaining keys    |
| How does React.memo compare props? | Default per-prop `Object.is` comparison                       |
| Why is deep comparison expensive?  | Recursive traversal of nested data                            |
| How avoid mutation?                | Immutable updates                                             |
| How prevent stack overflow?        | Iterative traversal                                           |
| How handle null?                   | Check `value !== null` before object processing               |
| How test production utilities?     | Boundary tests, unit tests, mutation tests, performance tests |

## **Part 4: Test yourself**

Try these six questions before checking the answers.

**JavaScript senior interview quiz**

6/6 answered

**1. What is the result of {} === {}?**

true

false

undefined

Correct

Two object literals create two different object references.

**2. What does React.memo use by default to compare each prop?**

Deep equality

JSON.stringify

Object.is

Correct

React.memo compares each prop using Object.is by default.

**3. Which data structure can track previously compared object pairs?**

WeakMap

Array

String

Correct

WeakMap can associate an object with a set of objects already compared against it.

**4. What does typeof null return?**

null

undefined

object

Correct

This is a long-standing JavaScript behavior.

**5. Which operation creates a new object without changing the original?**

delete user.age

const copy = {...user}

user.age = undefined

Correct

Object spread creates a shallow copy. Nested objects are still shared references.

**6. What is the main performance concern with deep equality?**

Network latency

Recursive traversal of nested data

CSS repaint

Correct

Deep comparison may inspect many properties and become expensive for large structures.

# **Score: 6/6**

Try again

**My key recommendation for senior interviews:** For every coding exercise, be ready to explain three things: correctness, complexity, and production trade-offs. These distinguish an experienced developer from someone who has only memorized a solution.
