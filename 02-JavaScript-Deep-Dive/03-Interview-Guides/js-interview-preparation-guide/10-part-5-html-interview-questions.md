# **Part 5 — HTML interview questions**

## **1. What is HTML?**

HTML stands for HyperText Markup Language. It defines the structure and meaning of web content.

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>My Website</title>
  </head>
  <body>
    <h1>Hello World</h1>
    <p>Welcome to my website.</p>
  </body>
</html>
```

## **2. Difference between HTML and HTML5**

HTML5 is the modern HTML standard that introduced or standardized features such as:

- Semantic elements.
- Native audio and video.
- Canvas.
- Improved forms.
- Browser storage APIs.
- Better integration with modern web applications.

Modern HTML continues to evolve as a living standard.

## **3. What are semantic HTML elements?**

Semantic elements communicate the purpose of content.

Examples:

```html
<header>Header</header>
<nav>Navigation</nav>
<main>
  <article>
    <h1>Article title</h1>
    <section>Article content</section>
  </article>
  <aside>Related information</aside>
</main>
<footer>Footer</footer>
```

Benefits:

- Accessibility.
- Better document structure.
- Easier maintenance.
- Improved machine interpretation.

## **4. Difference between **`div`** and **`span`

| `div`                             | `span`                        |
| --------------------------------- | ----------------------------- |
| Generic block-level element       | Generic inline element        |
| Starts on a new line by default   | Flows within surrounding text |
| Used for grouping larger sections | Used for inline grouping      |

```html
<div>
  <h2>Profile</h2>
  <p>User information</p>
</div>

<p>Hello <span class="highlight">React</span> developer</p>
```

## **5. Difference between block, inline, and inline-block**

| Block                           | Inline                                     | Inline-block           |
| ------------------------------- | ------------------------------------------ | ---------------------- |
| Starts on a new line by default | Flows within text                          | Flows inline           |
| Usually fills available width   | Takes content width                        | Takes content width    |
| Width/height supported          | Width/height generally don't affect layout | Width/height supported |

Examples:

```css
.block {
  display: block;
}

.inline {
  display: inline;
}

.inline-block {
  display: inline-block;
}
```

## **6. What is the difference between **`id`** and **`class`**?**

- `id` identifies one element and should be unique within a document.
- `class` can be shared by many elements.

```html
<div id="app">
  <p class="text">Hello</p>
  <p class="text">World</p>
</div>
```

CSS:

```css
#app {
  padding: 20px;
}

.text {
  color: blue;
}
```

## **7. What are HTML forms?**

Forms collect and submit user input.

```html
<form action="/login" method="post">
  <label for="email">Email</label>

  <input id="email" name="email" type="email" required />

  <label for="password">Password</label>

  <input id="password" name="password" type="password" required />

  <button type="submit">Login</button>
</form>
```

Important attributes:

- `action`
- `method`
- `name`
- `required`
- `type`
- `min`
- `max`
- `pattern`
- `autocomplete`

Client-side validation improves usability but never replaces server-side validation.

## **8. Difference between GET and POST**

| GET                                        | POST                                |
| ------------------------------------------ | ----------------------------------- |
| Retrieves resources                        | Submits data or requests processing |
| Parameters commonly in URL                 | Data commonly in request body       |
| Usually safe and idempotent                | Not necessarily safe or idempotent  |
| Can be cached under appropriate conditions | Usually not cached by default       |

Sensitive data should not be placed in URL query parameters because URLs can appear in logs, browser history, and other locations.

## **9. What are HTML5 input types?**

```html
<input type="text" />
<input type="email" />
<input type="password" />
<input type="number" />
<input type="date" />
<input type="time" />
<input type="checkbox" />
<input type="radio" />
<input type="file" />
<input type="range" />
<input type="color" />
```

Choose the appropriate type to improve input behavior, validation, and mobile keyboard support.

## **10. Difference between **`localStorage`**, **`sessionStorage`**, and cookies**

| Feature                               | localStorage        | sessionStorage                 | Cookies                   |
| ------------------------------------- | ------------------- | ------------------------------ | ------------------------- |
| Persistence                           | Until cleared       | Usually until tab session ends | Configurable expiry       |
| Sent automatically with HTTP requests | No                  | No                             | Depending on cookie scope |
| Typical capacity                      | Larger than cookies | Larger than cookies            | Small                     |
| JavaScript access                     | Yes                 | Yes                            | Depends on HttpOnly       |
| Common use                            | Preferences         | Temporary tab state            | Server-managed sessions   |

Do not store sensitive authentication credentials in JavaScript-accessible storage without considering XSS risks.

## **11. Difference between **`async`** and **`defer`

Both are attributes for external scripts.

```html
<script src="app.js" async></script>
<script src="app.js" defer></script>
```

| async                          | defer                                      |
| ------------------------------ | ------------------------------------------ |
| Downloads in parallel          | Downloads in parallel                      |
| Executes as soon as downloaded | Executes after HTML parsing                |
| Execution order not guaranteed | Deferred scripts preserve document order   |
| Useful for independent scripts | Useful for scripts depending on parsed DOM |

Both apply to classic external scripts. Module scripts have their own loading behavior.

## **12. What is the difference between **`alt`** and **`title`**?**

```html
<img src="profile.jpg" alt="Alex's profile photograph" />
```

- `alt` provides alternative text for an image.
- `title` may provide supplementary advisory information, often displayed as a tooltip.
- Do not use `title` as a replacement for meaningful alternative text.

Decorative images should generally use an empty `alt=""`.

## **13. What are **`data-*`** attributes?**

They store custom data on HTML elements.

```html
<button data-user-id="101" data-role="admin">View User</button>
```

JavaScript:

```javascript
const button = document.querySelector("button");

console.log(button.dataset.userId); // "101"
console.log(button.dataset.role); // "admin"
```

These values are strings and should not be trusted for authorization or other security decisions.

## **14. What is the difference between **`innerHTML`**, **`innerText`**, and **`textContent`**?**

```javascript
const element = document.querySelector("#message");

element.innerHTML = "<strong>Hello</strong>";
element.textContent = "<strong>Hello</strong>";
element.innerText = "Hello";
```

| Property      | Behavior                                              |
| ------------- | ----------------------------------------------------- |
| `innerHTML`   | Reads/writes HTML markup                              |
| `innerText`   | Represents rendered text                              |
| `textContent` | Reads/writes text content without interpreting markup |

**Security:** Avoid inserting untrusted input with `innerHTML`; it can create XSS vulnerabilities.

## **15. What is the DOM?**

The Document Object Model represents an HTML document as a tree of objects that JavaScript can access and manipulate.

```html
<body>
  <div id="app">
    <h1>Hello</h1>
    <p>Welcome</p>
  </div>
</body>
```

Conceptually:

```plaintext
document
  |
  body
  |
  div#app
  |-- h1
  |-- p
```

JavaScript:

```javascript
const heading = document.querySelector("h1");

heading.textContent = "Hello JavaScript";
```

## **16. Difference between **`querySelector()`** and **`querySelectorAll()`

```javascript
const first = document.querySelector(".item");

const all = document.querySelectorAll(".item");
```

- `querySelector()` returns the first matching element or `null`.
- `querySelectorAll()` returns a static NodeList of all matching elements.

## **17. What is event bubbling?**

Event bubbling means an event propagates from the target element through its ancestors.

```html
<div id="parent">
  <button id="child">Click</button>
</div>
```

```javascript
parent.addEventListener("click", () => {
  console.log("Parent clicked");
});

child.addEventListener("click", () => {
  console.log("Child clicked");
});
```

Clicking the button logs:

```plaintext
Child clicked
Parent clicked
```

Use `event.stopPropagation()` when stopping propagation is genuinely required, not as a default event-handling technique.

## **18. What is event capturing?**

Event capturing is the earlier propagation phase, travelling from the outer ancestor toward the target.

```javascript
document.addEventListener("click", () => console.log("Capture"), true);
```

A typical event flow:

```plaintext
Capture phase
    |
    v
Target phase
    |
    v
Bubble phase
```

## **19. What is event delegation?**

Event delegation attaches an event listener to a parent and uses the event target to determine which child was activated.

```javascript
document.querySelector("#list").addEventListener("click", (event) => {
  const item = event.target.closest("li");

  if (!item) return;

  console.log(item.textContent);
});
```

Useful for dynamic lists, tables, and large collections of elements.

## **20. What is the difference between **`preventDefault()`** and **`stopPropagation()`**?**

```javascript
event.preventDefault();
event.stopPropagation();
```

- `preventDefault()` prevents the browser's default action, if the event is cancelable.
- `stopPropagation()` prevents further event propagation.
- They do different jobs and can be used independently.

