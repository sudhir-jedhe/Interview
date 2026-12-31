# **JavaScript BOM (Browser Object Model)**

The **Browser Object Model (BOM)** allows JavaScript to interact with the browser window and browser-related features outside the HTML document.

Using BOM, JavaScript can:

- Get browser window dimensions.
- Detect screen dimensions.
- Navigate to another URL.
- Access browser history.
- Display alert, confirmation and prompt dialogs.
- Open or close browser windows.
- Control scrolling and timers.

**DOM vs BOM**

| DOM                                 | BOM                                                       |
| ----------------------------------- | --------------------------------------------------------- |
| Interacts with webpage content.     | Interacts with browser features.                          |
| Accesses HTML elements.             | Accesses window, history, location, navigator and screen. |
| Example: `document.querySelector()` | Example: `window.location.href`                           |

The browser exposes BOM APIs through the Window object. The DOM's document object is also available through window\.document.

## **1. Window Object**

The `window` object represents the browser window or browsing context. It is the global object in traditional browser scripts.

For example:

```javascript
console.log(window);
console.log(window.document);
console.log(window.location.href);
console.log(window.innerWidth);
```

You can also access many window properties and methods without writing `window` explicitly:

```javascript
alert("Welcome!");
console.log(innerWidth);
console.log(location.href);
```

### **A. Window Properties**

Here are the important properties from your list, grouped by their purpose.

**1. Browser navigation and document**

| Property    | Purpose                                               |
| ----------- | ----------------------------------------------------- |
| `history`   | Accesses browser navigation history.                  |
| `location`  | Gets or changes the current URL.                      |
| `document`  | Returns the current HTML document.                    |
| `navigator` | Provides browser and environment information.         |
| `name`      | Gets or sets the browsing context's name.             |
| `closed`    | Indicates whether a referenced window is closed.      |
| `opener`    | References the window that opened the current window. |

**2. Window dimensions**

| Property      | Purpose                                                |
| ------------- | ------------------------------------------------------ |
| `innerWidth`  | Width of the viewport.                                 |
| `innerHeight` | Height of the viewport.                                |
| `outerWidth`  | Width of the browser window including browser chrome.  |
| `outerHeight` | Height of the browser window including browser chrome. |

**3. Scroll position**

| Property      | Purpose                     |
| ------------- | --------------------------- |
| `pageXOffset` | Horizontal scroll position. |
| `pageYOffset` | Vertical scroll position.   |

Modern alternatives:

```javascript
window.scrollX;
window.scrollY;
```

**4. Window relationships**

| Property | Purpose                                  |
| -------- | ---------------------------------------- |
| `self`   | References the current window.           |
| `parent` | References the parent browsing context.  |
| `top`    | References the topmost browsing context. |
| `frames` | Provides access to child frames.         |
| `length` | Number of child frames.                  |

**5. Screen position**

| Property     | Purpose                                      |
| ------------ | -------------------------------------------- |
| `screenLeft` | Horizontal position of the window on screen. |
| `screenTop`  | Vertical position of the window on screen.   |
| `screenX`    | Horizontal screen position (alias).          |
| `screenY`    | Vertical screen position (alias).            |

**6. Other properties**

| Property        | Purpose                                                                                       |
| --------------- | --------------------------------------------------------------------------------------------- |
| `screen`        | Returns the Screen object.                                                                    |
| `status`        | Historically represented status-bar text; modern browsers generally do not allow changing it. |
| `defaultStatus` | Obsolete/non-standard status-bar property.                                                    |

### **Practical example: Responsive dashboard**

Imagine a wealth-management dashboard that needs to adjust its layout based on the browser viewport.

```javascript
console.log("Width:", window.innerWidth);
console.log("Height:", window.innerHeight);

if (window.innerWidth < 768) {
  console.log("Mobile layout");
} else {
  console.log("Desktop layout");
}
```

In React, use CSS media queries or a resize-aware hook rather than checking the width only once.

## **2. Window Methods**

Window methods allow JavaScript to perform browser-related actions.

| Method            | Purpose                                                                                         |
| ----------------- | ----------------------------------------------------------------------------------------------- |
| `alert()`         | Displays an alert dialog.                                                                       |
| `confirm()`       | Displays OK and Cancel options; returns a boolean.                                              |
| `prompt()`        | Requests text input from the user.                                                              |
| `setTimeout()`    | Executes a callback after a delay.                                                              |
| `setInterval()`   | Repeatedly executes a callback at intervals.                                                    |
| `clearTimeout()`  | Cancels a timeout.                                                                              |
| `clearInterval()` | Cancels an interval.                                                                            |
| `open()`          | Opens a new browsing context, subject to browser restrictions.                                  |
| `close()`         | Attempts to close the current browsing context; generally works only for script-opened windows. |
| `print()`         | Opens the browser's print interface.                                                            |
| `focus()`         | Requests focus for a window.                                                                    |
| `blur()`          | Requests removal of window focus.                                                               |
| `scrollBy()`      | Scrolls relative to the current position.                                                       |
| `scrollTo()`      | Scrolls to specified coordinates.                                                               |
| `moveBy()`        | Attempts to move a window relative to its current position.                                     |
| `moveTo()`        | Attempts to move a window to a screen position.                                                 |
| `resizeBy()`      | Attempts to resize a window by a given amount.                                                  |
| `resizeTo()`      | Attempts to resize a window to specified dimensions.                                            |
| `stop()`          | Stops further loading of the current resource/document.                                         |

Some window-management methods are restricted or ignored by modern browsers for security and user-experience reasons.

### **A. alert()**

Displays a message to the user.

```javascript
alert("Your payment was successful!");
```

### **B. confirm()**

Asks the user to confirm an action.

```javascript
const result = confirm("Do you want to delete this transaction?");

if (result) {
  console.log("Transaction deleted");
} else {
  console.log("Deletion cancelled");
}
```

Returns:

- `true` if the user selects OK.
- `false` if the user selects Cancel.

### **C. prompt()**

Accepts user input.

```javascript
const name = prompt("Enter your name");

console.log("Welcome", name);
```

Returns the entered string or `null` if cancelled.

### **D. setTimeout()**

Executes a callback once after a specified delay.

```javascript
setTimeout(() => {
  console.log("Session expired");
}, 5000);
```

### **E. setInterval()**

Executes a callback repeatedly.

```javascript
const timer = setInterval(() => {
  console.log("Checking account balance...");
}, 3000);

// Stop the interval
clearInterval(timer);
```

### **F. scrollTo() and scrollBy()**

```javascript
// Scroll to a specific document position
window.scrollTo({
  top: 500,
  behavior: "smooth"
});

// Scroll down by another 200 pixels
window.scrollBy({
  top: 200,
  behavior: "smooth"
});
```

### **G. open()**

Opens a new browsing context.

```javascript
const newWindow = window.open(
  "https://example.com",
  "_blank"
);
```

For external links, prefer a normal anchor element with `target="_blank"` and `rel="noopener noreferrer"` when appropriate. Popup blockers may prevent `window.open()` unless triggered by a user action.

## **3. Screen Object**

The `screen` object provides information about the user's display.

It is accessed through:

```javascript
window.screen
```

### **Screen Properties**

| Property      | Purpose                                                  |
| ------------- | -------------------------------------------------------- |
| `height`      | Total screen height in CSS pixels.                       |
| `width`       | Total screen width in CSS pixels.                        |
| `availHeight` | Available screen height excluding reserved system areas. |
| `availWidth`  | Available screen width excluding reserved system areas.  |
| `colorDepth`  | Screen color depth in bits per pixel.                    |
| `pixelDepth`  | Screen pixel depth; generally equivalent to colorDepth.  |

**Important correction:** `availHeight` and `availWidth` are not guaranteed to exclude only the Windows taskbar. They represent the screen area available to the browser or applications, depending on the operating system.

### **Practical example**

```javascript
console.log("Screen width:", screen.width);
console.log("Screen height:", screen.height);

console.log("Available width:", screen.availWidth);
console.log("Available height:", screen.availHeight);

console.log("Color depth:", screen.colorDepth);
```

### **Screen size vs Window size**

| Screen                                              | Window                                     |
| --------------------------------------------------- | ------------------------------------------ |
| Represents the display.                             | Represents the browser's browsing context. |
| `screen.width`                                      | `window.innerWidth`                        |
| `screen.height`                                     | `window.innerHeight`                       |
| Usually remains the same when resizing the browser. | Changes when the viewport is resized.      |

## **4. Real-world React scenario**

**Scenario: Automatic session timeout in a banking application.**

Suppose a user is inactive for 15 minutes. The application should display a session-expired message and redirect the user to login.

A simplified React implementation:

```javascript
import { useEffect } from "react";

function SessionManager({ logout }) {
  useEffect(() => {
    let timer;

    const resetTimer = () => {
      clearTimeout(timer);

      timer = setTimeout(() => {
        alert("Your session has expired");
        logout();
      }, 15 * 60 * 1000);
    };

    const events = [
      "mousemove",
      "keydown",
      "click",
      "scroll"
    ];

    events.forEach(event => {
      window.addEventListener(event, resetTimer);
    });

    resetTimer();

    return () => {
      clearTimeout(timer);

      events.forEach(event => {
        window.removeEventListener(event, resetTimer);
      });
    };
  }, [logout]);

  return null;
}
```

**What does this demonstrate?**

1. `window.addEventListener()` detects user activity.
2. `setTimeout()` tracks inactivity.
3. `clearTimeout()` resets the timer when activity occurs.
4. `useEffect()` cleanup removes listeners and timers.

For a production banking application, session expiry must also be enforced by the server. Client-side timers alone are not a security mechanism.

## **5. Important interview comparisons**

| Question                           | Answer                                                             |
| ---------------------------------- | ------------------------------------------------------------------ |
| DOM vs BOM?                        | DOM manages webpage content; BOM manages browser-related features. |
| `innerWidth` vs `outerWidth`?      | Viewport width vs browser window width.                            |
| `screen.width` vs `innerWidth`?    | Display width vs viewport width.                                   |
| `setTimeout` vs `setInterval`?     | Runs once vs repeats.                                              |
| `clearTimeout` vs `clearInterval`? | Cancels timeout vs interval.                                       |
| `scrollTo` vs `scrollBy`?          | Absolute position vs relative scrolling.                           |
| `parent` vs `top`?                 | Immediate parent context vs topmost context.                       |
| `history` vs `location`?           | Navigation history vs current URL/navigation.                      |

## **6. Interview-ready answer**

"The Browser Object Model allows JavaScript to interact with browser features outside the webpage's DOM content. The Window object is the main entry point and provides properties such as innerWidth, location, history, navigator and screen. It also provides methods such as alert, confirm, setTimeout, setInterval, scrollTo and open. In React applications, I commonly use window events, timers, location and viewport information, with proper cleanup in useEffect."

## **7. Senior JavaScript interview quiz**

**Test your understanding**

5 questions

**1. Which property gives the browser viewport width?**

screen.width

window\.innerWidth

window\.outerWidth

**2. Which method executes a callback repeatedly?**

setTimeout()

setInterval()

clearTimeout()

**3. What does confirm() return?**

String

Boolean

Promise

**4. Which property provides the current page URL?**

window\.history

window\.location.href

window\.navigator

**5. Which React hook cleanup is useful for removing window event listeners?**

useMemo

useEffect cleanup

useCallback

Submit answers
