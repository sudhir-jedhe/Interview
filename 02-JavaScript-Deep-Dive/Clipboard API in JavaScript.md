# **Clipboard API in JavaScript – Complete Interview Guide**

The **Clipboard API** allows JavaScript applications to read and write data to the system clipboard.

It is commonly used in React applications for:

- Copy-to-clipboard buttons.
- Copying URLs and text.
- Copying code snippets.
- Pasting text into input fields.
- Copying images.
- Building rich-text editors.
- Password and configuration management interfaces.

The modern Clipboard API is asynchronous and Promise-based.

## **1. What is Clipboard API?**

The Clipboard API provides access to clipboard data through:

```javascript
navigator.clipboard;
```

Two important methods:

| Method                            | Purpose   |
| --------------------------------- | --------- |
| `navigator.clipboard.writeText()` | Copy text |
| `navigator.clipboard.readText()`  | Read text |

### **Copy text**

```javascript
async function copyText() {
  try {
    await navigator.clipboard.writeText("Hello JavaScript");

    console.log("Copied successfully");
  } catch (error) {
    console.error("Copy failed:", error);
  }
}
```

### **Read text**

```javascript
async function readText() {
  try {
    const text = await navigator.clipboard.readText();

    console.log(text);
  } catch (error) {
    console.error("Unable to read clipboard:", error);
  }
}
```

**Important:** Clipboard access generally requires a secure context (HTTPS or localhost). Browser permission policies and user-activation requirements also apply.

## **2. Difference between Clipboard API and document.execCommand()**

Historically, developers used:

```javascript
document.execCommand("copy");
```

This is deprecated.

Modern approach:

```javascript
await navigator.clipboard.writeText("Hello");
```

| Feature      | Clipboard API                           | execCommand                 |
| ------------ | --------------------------------------- | --------------------------- |
| Status       | Modern                                  | Deprecated                  |
| API style    | Promise-based                           | Synchronous command         |
| Security     | Permission and user-activation controls | Legacy browser restrictions |
| Text copy    | Yes                                     | Yes                         |
| Rich content | Yes, using ClipboardItem                | Limited                     |
| Recommended  | Yes                                     | Legacy fallback only        |

**Interview answer:** Use the modern asynchronous Clipboard API. `execCommand()` is deprecated and should not be the default solution for new applications.

## **3. Build a Copy-to-Clipboard button in React**

A common real-world requirement is copying an API key, URL, or code snippet.

```typescript
import { useState } from "react";

function CopyButton() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(
        "https://example.com"
      );

      setCopied(true);

      setTimeout(() => {
        setCopied(false);
      }, 2000);

    } catch (error) {
      console.error("Copy failed", error);
      setCopied(false);
    }
  };

  return (
    <div>
      <button onClick={handleCopy}>
        {copied ? "Copied!" : "Copy URL"}
      </button>
    </div>
  );
}

export default CopyButton;
```

### **How it works**

1. User clicks the button.
2. Clipboard API receives the text.
3. Browser attempts to write to the clipboard.
4. Promise resolves or rejects.
5. React updates the UI.

The copy operation should happen directly inside the user interaction handler because browsers may reject clipboard access without transient user activation.

## **4. Build a reusable&#x20;**`useClipboard`**&#x20;custom hook**

This is a good React interview exercise.

### **Requirements**

- Copy text.
- Track copied status.
- Handle errors.
- Reset copied status after a delay.
- Cleanup timers on unmount.

```typescript
import { useCallback, useEffect, useRef, useState } from "react";

export function useClipboard(resetDelay = 2000) {
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const copy = useCallback(
    async (text: string) => {
      try {
        setError(null);

        if (!navigator.clipboard?.writeText) {
          throw new Error("Clipboard API is unavailable");
        }

        await navigator.clipboard.writeText(text);

        setCopied(true);

        if (timerRef.current) {
          clearTimeout(timerRef.current);
        }

        timerRef.current = setTimeout(() => {
          setCopied(false);
          timerRef.current = null;
        }, resetDelay);

        return true;
      } catch (err) {
        setCopied(false);

        setError(err instanceof Error ? err.message : "Copy failed");

        return false;
      }
    },
    [resetDelay],
  );

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, []);

  return { copy, copied, error };
}
```

### **Usage**

```typescript
function Example() {
  const { copy, copied, error } = useClipboard();

  return (
    <div>
      <button onClick={() => copy("Hello React")}>
        {copied ? "Copied" : "Copy"}
      </button>

      {error && <p role="alert">{error}</p>}
    </div>
  );
}
```

## **5. How do you copy rich content such as HTML?**

The Clipboard API also supports writing multiple MIME types using `ClipboardItem`.

For example, copy both HTML and plain text.

```javascript
async function copyHTML() {
  const html = "<strong>Hello World</strong>";
  const plainText = "Hello World";

  const item = new ClipboardItem({
    "text/html": new Blob([html], { type: "text/html" }),

    "text/plain": new Blob([plainText], { type: "text/plain" }),
  });

  await navigator.clipboard.write([item]);
}
```

Why provide both?

- Rich-text editors can use HTML formatting.
- Plain-text editors can use the text fallback.
- Applications can select the representation they support.

**Security:** Sanitize untrusted HTML before writing or rendering it. Clipboard content must not be treated as trusted input.

## **6. How do you copy an image using Clipboard API?**

The Clipboard API supports image data through `ClipboardItem`.

```javascript
async function copyImage() {
  const response = await fetch("/images/logo.png");

  if (!response.ok) {
    throw new Error("Unable to load image");
  }

  const blob = await response.blob();

  await navigator.clipboard.write([
    new ClipboardItem({
      [blob.type]: blob,
    }),
  ]);

  console.log("Image copied");
}
```

The browser may require user interaction and permission to write clipboard content.

For cross-origin images, the server must also allow the fetch through CORS.

## **7. What is the difference between readText() and read()?**

| Method       | Purpose                                        |
| ------------ | ---------------------------------------------- |
| `readText()` | Reads plain text                               |
| `read()`     | Reads supported clipboard MIME representations |

### **Read plain text**

```javascript
const text = await navigator.clipboard.readText();

console.log(text);
```

### **Read clipboard items**

```javascript
async function readClipboard() {
  const items = await navigator.clipboard.read();

  for (const item of items) {
    console.log("Available types:", item.types);

    if (item.types.includes("text/plain")) {
      const blob = await item.getType("text/plain");

      const text = await blob.text();

      console.log(text);
    }
  }
}
```

Reading clipboard content is more sensitive than writing because it may expose information copied from another application. Browsers therefore apply stricter permission and user-activation rules.

## **8. How do you handle clipboard permission errors?**

Clipboard operations may fail because:

- The application is not in a secure context.
- User permission is denied.
- The browser does not support the requested operation.
- The operation is not associated with an allowed user interaction.
- The page is running inside a restricted iframe.

Example:

```javascript
async function safeCopy(text) {
  try {
    await navigator.clipboard.writeText(text);

    return {
      success: true,
      message: "Copied successfully",
    };
  } catch (error) {
    return {
      success: false,
      message: "Clipboard permission denied",
    };
  }
}
```

You can inspect permission state where supported:

```javascript
async function checkClipboardPermission() {
  try {
    const result = await navigator.permissions.query({
      name: "clipboard-write" as PermissionName
    });

    console.log(result.state);
  } catch {
    console.log("Permission query not supported");
  }
}
```

Do not rely on permission queries as a guarantee. Browser support and behavior vary.

## **9. How do you implement Copy and Paste in a React input?**

```typescript
import { useState } from "react";

function ClipboardInput() {
  const [value, setValue] = useState("");
  const [message, setMessage] = useState("");

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setMessage("Copied!");
    } catch {
      setMessage("Unable to copy");
    }
  };

  const handlePaste = async () => {
    try {
      const text = await navigator.clipboard.readText();

      setValue(text);
      setMessage("Pasted!");

    } catch {
      setMessage("Unable to read clipboard");
    }
  };

  return (
    <div>
      <input
        value={value}
        onChange={e => setValue(e.target.value)}
      />

      <button onClick={handleCopy}>
        Copy
      </button>

      <button onClick={handlePaste}>
        Paste
      </button>

      <p role="status">{message}</p>
    </div>
  );
}
```

Note: Pasting through `readText()` may require browser permission. For normal input fields, the native keyboard paste operation is often preferable.

## **10. What is the clipboard event API?**

There are also clipboard-related DOM events:

- `copy`
- `cut`
- `paste`

These events are useful when users interact with the browser's native copy/paste commands.

### **Example: Listen for paste**

```javascript
document.addEventListener("paste", (event) => {
  const text = event.clipboardData?.getData("text/plain");

  console.log("Pasted text:", text);
});
```

### **Example: Customize copy**

```javascript
document.addEventListener("copy", (event) => {
  const text = "Custom copied content";

  event.clipboardData?.setData("text/plain", text);

  event.preventDefault();
});
```

Difference:

- Clipboard API provides programmatic clipboard access.
- Clipboard events let you customize or inspect a user-triggered copy, cut, or paste operation.

## **11. Important senior-level interview edge cases**

| Scenario                          | Recommended handling                              |
| --------------------------------- | ------------------------------------------------- |
| Clipboard API unavailable         | Show a graceful fallback                          |
| Permission denied                 | Display an accessible error                       |
| User clicks copy repeatedly       | Clear and replace previous reset timer            |
| Component unmounts                | Clear pending timer                               |
| Copy operation fails              | Do not show success state                         |
| Large clipboard content           | Avoid unnecessary transformations                 |
| HTML clipboard data               | Sanitize untrusted HTML                           |
| Clipboard contains sensitive data | Do not log or expose it                           |
| Embedded iframe                   | Check Permissions Policy and browser restrictions |
| Multiple copy buttons             | Reuse a common custom hook                        |

### **Clipboard API inside an iframe**

An embedded application may need an appropriate Permissions Policy:

```html
<iframe
  src="https://example.com"
  allow="clipboard-read; clipboard-write"
></iframe>
```

The embedding page's policy and browser permission rules must also allow the operation.

## **12. Clipboard API vs localStorage vs Cache API**

| Feature             | Clipboard API                          | localStorage                     | Cache API                        |
| ------------------- | -------------------------------------- | -------------------------------- | -------------------------------- |
| Main purpose        | Copy/paste data                        | Persistent key-value storage     | HTTP response storage            |
| Stores              | Clipboard representations              | Strings                          | Request/Response                 |
| Asynchronous        | Yes                                    | No                               | Yes                              |
| Cross-tab           | System clipboard shared by user action | Storage events                   | Shared origin storage            |
| Offline application | Not its purpose                        | Can retain small state           | Excellent for cached resources   |
| User permission     | Often required                         | No separate clipboard permission | No separate clipboard permission |

## **13. Senior-level interview questions**

1. What is the Clipboard API?
2. Why is `document.execCommand("copy")` deprecated?
3. What is the difference between `writeText()` and `write()`?
4. What is the difference between `readText()` and `read()`?
5. Why does Clipboard API require HTTPS?
6. Why does clipboard access sometimes require user interaction?
7. How do you copy rich HTML content?
8. How do you copy an image?
9. How do you handle permission errors?
10. What is the difference between Clipboard API and clipboard events?
11. How do you implement a reusable `useClipboard` hook?
12. How do you handle clipboard access inside an iframe?

## **14. Practical React + TypeScript exercises**

**Practice tracker**

0/10

Build a Copy-to-Clipboard button with success feedback.

Create a reusable useClipboard custom hook.

Build a copy-code button for a syntax-highlighted code block.

Implement copy and paste in a controlled React input.

Copy HTML and plain-text representations together.

Copy an image using ClipboardItem.

Build a clipboard permission error handler.

Implement a custom paste event handler.

Build a reusable clipboard component with accessible status announcements.

Create a small clipboard manager with multiple text snippets.

**Senior interview takeaway:** Understand the difference between programmatic clipboard access and native clipboard events, browser security restrictions, asynchronous operations, and React cleanup. A reusable `useClipboard` hook is an excellent practical implementation exercise.

# **Clipboard API – Interview Questions and React Practical Exercises**

The Clipboard API lets a web application read from and write to the system clipboard. It supports plain text, HTML, images, and other supported MIME types.

For React applications, the modern approach is `navigator.clipboard`, with permission handling, user feedback, and graceful fallbacks where necessary.

## **Part 1: 12 interview questions and answers**

### **1. What is the Clipboard API?**

The Clipboard API is a browser API that allows web applications to interact with the operating system clipboard.

It is available through:

```javascript
navigator.clipboard;
```

Common methods:

```javascript
// Copy plain text
await navigator.clipboard.writeText("Hello");

// Read plain text
const text = await navigator.clipboard.readText();

// Copy rich content
await navigator.clipboard.write([clipboardItem]);

// Read rich content
const items = await navigator.clipboard.read();
```

**Real-world use cases:**

- Copying a generated API key or URL.
- Copying code snippets.
- Pasting text into an editor.
- Copying formatted HTML or images.

### **2. Why is&#x20;**`document.execCommand("copy")`**&#x20;deprecated?**

`document.execCommand()` is an older API used to execute browser editing commands.

```javascript
document.execCommand("copy");
```

Problems:

- It is deprecated and browser behavior varies.
- It often requires a selected input or temporary DOM element.
- It provides limited error handling.
- It is synchronous and difficult to integrate cleanly with modern asynchronous code.

Modern alternative:

```javascript
await navigator.clipboard.writeText("Hello");
```

Use the modern API for new applications. A legacy fallback may be necessary for older environments, but should be isolated and tested.

### **3. Difference between&#x20;**`writeText()`**&#x20;and&#x20;**`write()`**?**

| `writeText()`              | `write()`                                    |
| -------------------------- | -------------------------------------------- |
| Copies plain text          | Copies rich clipboard items                  |
| Accepts a string           | Accepts an array of `ClipboardItem`          |
| Simple API                 | Supports multiple MIME types                 |
| Good for URLs and messages | Good for HTML, images, and formatted content |

Example:

```javascript
await navigator.clipboard.writeText("Hello React");
```

Rich content:

```javascript
const item = new ClipboardItem({
  "text/html": new Blob(["<strong>Hello React</strong>"], {
    type: "text/html",
  }),
  "text/plain": new Blob(["Hello React"], { type: "text/plain" }),
});

await navigator.clipboard.write([item]);
```

### **4. Difference between&#x20;**`readText()`**&#x20;and&#x20;**`read()`**?**

| `readText()`       | `read()`                      |
| ------------------ | ----------------------------- |
| Returns plain text | Returns clipboard items       |
| Returns a string   | Returns `ClipboardItem[]`     |
| Simple text input  | Rich text and images          |
| Easier to use      | Requires MIME-type inspection |

```javascript
const text = await navigator.clipboard.readText();
console.log(text);
```

Rich content:

```javascript
const items = await navigator.clipboard.read();

for (const item of items) {
  console.log(item.types);

  if (item.types.includes("text/plain")) {
    const blob = await item.getType("text/plain");
    console.log(await blob.text());
  }
}
```

### **5. Why does Clipboard API require HTTPS?**

Clipboard access can expose sensitive user information or modify data that users may paste elsewhere.

Browsers therefore restrict it to secure contexts.

- HTTPS websites: generally supported.
- `localhost`: generally treated as secure for development.
- Ordinary insecure HTTP websites: generally unavailable.

Check:

```javascript
if (!window.isSecureContext) {
  console.log("Clipboard API requires a secure context");
}
```

### **6. Why does clipboard access sometimes require user interaction?**

Clipboard access is security-sensitive.

Browsers commonly require a transient user activation, such as clicking a Copy or Paste button.

Good:

```javascript
function CopyButton() {
  const handleCopy = async () => {
    await navigator.clipboard.writeText("Hello");
  };

  return <button onClick={handleCopy}>Copy</button>;
}
```

Avoid starting clipboard access automatically during page load or from an unrelated background effect.

Browser permission policies differ, particularly for reading the clipboard.

### **7. How do you copy rich HTML content?**

Use `ClipboardItem` with multiple MIME representations.

```javascript
async function copyRichText() {
  const item = new ClipboardItem({
    "text/html": new Blob(["<h2>Hello</h2><p>React Clipboard</p>"], {
      type: "text/html",
    }),
    "text/plain": new Blob(["Hello\nReact Clipboard"], { type: "text/plain" }),
  });

  await navigator.clipboard.write([item]);
}
```

Why include `text/plain`?

Some applications do not support HTML clipboard content. Providing both representations improves compatibility.

### **8. How do you copy an image?**

Fetch the image as a Blob, then write it using `ClipboardItem`.

```javascript
async function copyImage() {
  const response = await fetch("/images/logo.png");

  if (!response.ok) {
    throw new Error("Unable to fetch image");
  }

  const blob = await response.blob();

  if (blob.type !== "image/png") {
    throw new Error("PNG image required");
  }

  await navigator.clipboard.write([
    new ClipboardItem({
      "image/png": blob,
    }),
  ]);
}
```

Important considerations:

- The browser must support writing that image MIME type.
- Remote image fetching is subject to CORS.
- The clipboard write normally needs user activation.
- Handle unsupported formats and permission failures.

### **9. How do you handle permission errors?**

Clipboard operations return Promises and can reject.

```javascript
async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return { success: true };
  } catch (error) {
    if (error instanceof DOMException) {
      if (error.name === "NotAllowedError") {
        return {
          success: false,
          message: "Clipboard permission was denied.",
        };
      }

      if (error.name === "NotFoundError") {
        return {
          success: false,
          message: "No suitable clipboard data was found.",
        };
      }
    }

    return {
      success: false,
      message: "Unable to access the clipboard.",
    };
  }
}
```

Do not assume every browser reports failures identically. Catch errors around both the API availability check and the clipboard operation.

### **10. Difference between Clipboard API and clipboard events?**

| Clipboard API                 | Clipboard events                              |
| ----------------------------- | --------------------------------------------- |
| Programmatic clipboard access | Responds to user copy, cut, and paste actions |
| `navigator.clipboard`         | `copy`, `cut`, `paste`                        |
| Promise-based                 | Event-driven                                  |
| Can write/read clipboard data | Can inspect or customize event data           |

Example:

```javascript
function PasteHandler() {
  const handlePaste = (event) => {
    const text = event.clipboardData.getData("text/plain");

    console.log("Pasted:", text);
  };

  return <input onPaste={handlePaste} />;
}
```

Use `preventDefault()` when you want to replace the browser's normal paste behavior.

### **11. How do you implement a reusable&#x20;**`useClipboard`**&#x20;hook?**

A reusable hook should provide:

- `copy(text)` method.
- Success and error state.
- Copy status.
- Safe handling when the API is unavailable.
- Cleanup for feedback timers.

A complete implementation is included in Exercise 2 below.

### **12. How do you handle clipboard access inside an iframe?**

Clipboard access inside an iframe depends on browser policy, permissions, secure context, and user activation.

Example:

```html
<iframe
  src="https://example.com/editor"
  allow="clipboard-read; clipboard-write"
></iframe>
```

The embedding page may also need a suitable Permissions Policy.

For cross-origin frames, the parent and child must be configured appropriately. The iframe cannot simply bypass the browser's clipboard restrictions.

If the clipboard API is unavailable or denied, show a clear fallback message rather than assuming access succeeded.

## **Part 2: 10 React + TypeScript practical exercises**

The examples below use the modern Clipboard API. They assume a React application running in a secure context, such as HTTPS or localhost.

### **1. Build a Copy-to-Clipboard button with success feedback**

Requirements:

- Copy the supplied text.
- Show success or error feedback.
- Prevent repeated clicks while copying.

```typescript
import { useState } from "react";

type CopyButtonProps = {
  text: string;
};

export function CopyButton({ text }: CopyButtonProps) {
  const [status, setStatus] = useState("");

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setStatus("Copied successfully!");
    } catch {
      setStatus("Unable to copy.");
    }
  };

  return (
    <div>
      <button onClick={handleCopy}>
        Copy
      </button>

      <span role="status" aria-live="polite">
        {status}
      </span>
    </div>
  );
}
```

### **2. Create a reusable&#x20;**`useClipboard`**&#x20;custom hook**

This hook supports copying, status feedback, and error handling.

```typescript
import { useCallback, useEffect, useRef, useState } from "react";

type ClipboardStatus = "idle" | "copying" | "success" | "error";

export function useClipboard(resetAfter = 2000) {
  const [status, setStatus] = useState<ClipboardStatus>("idle");
  const [error, setError] = useState<string | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const copy = useCallback(
    async (text: string) => {
      if (!navigator.clipboard?.writeText) {
        setStatus("error");
        setError("Clipboard API is unavailable.");
        return false;
      }

      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }

      setStatus("copying");
      setError(null);

      try {
        await navigator.clipboard.writeText(text);

        setStatus("success");

        timerRef.current = setTimeout(() => {
          setStatus("idle");
        }, resetAfter);

        return true;
      } catch (err) {
        setStatus("error");
        setError(
          err instanceof Error ? err.message : "Clipboard operation failed.",
        );

        return false;
      }
    },
    [resetAfter],
  );

  const reset = useCallback(() => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }

    setStatus("idle");
    setError(null);
  }, []);

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, []);

  return { copy, status, error, reset };
}
```

Usage:

```typescript
function ProfileLink() {
  const { copy, status, error } = useClipboard();

  return (
    <div>
      <button
        onClick={() => copy("https://example.com/profile")}
        disabled={status === "copying"}
      >
        {status === "copying" ? "Copying..." : "Copy profile URL"}
      </button>

      <p role="status" aria-live="polite">
        {status === "success" && "Copied!"}
        {status === "error" && error}
      </p>
    </div>
  );
}
```

**Senior-level considerations:**

- A successful clipboard write means the browser accepted the operation; it does not guarantee the user later pasted the content.
- A timer is only for resetting UI feedback, not for controlling clipboard permissions.
- Avoid storing sensitive values in long-lived application state unnecessarily.

### **3. Build a Copy Code button for a syntax-highlighted code block**

In a real application, a syntax-highlighting library can render tokenized code. Copy the original source string, not the highlighted DOM markup.

```typescript
type CodeBlockProps = {
  code: string;
};

function CodeBlock({ code }: CodeBlockProps) {
  const { copy, status } = useClipboard();

  return (
    <section>
      <div>
        <span>JavaScript</span>

        <button
          onClick={() => copy(code)}
          disabled={status === "copying"}
        >
          {status === "success" ? "Copied" : "Copy code"}
        </button>
      </div>

      <pre>
        <code className="language-javascript">
          {code}
        </code>
      </pre>

      <span role="status" aria-live="polite">
        {status === "success" ? "Code copied." : ""}
      </span>
    </section>
  );
}

export default function App() {
  const code = `const greeting = () => {
  console.log("Hello React");
};`;

  return <CodeBlock code={code} />;
}
```

Why copy the original string?

Syntax highlighters often add spans and other markup. Copying `textContent` from the rendered DOM can introduce unwanted formatting or whitespace.

### **4. Implement copy and paste in a controlled React input**

```typescript
import { useState } from "react";

function ClipboardInput() {
  const [value, setValue] = useState("");
  const [message, setMessage] = useState("");

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setMessage("Copied!");
    } catch {
      setMessage("Copy failed.");
    }
  };

  const paste = async () => {
    try {
      const text = await navigator.clipboard.readText();
      setValue(text);
      setMessage("Pasted!");
    } catch {
      setMessage("Paste permission denied.");
    }
  };

  return (
    <div>
      <input
        value={value}
        onChange={(event) => setValue(event.target.value)}
        placeholder="Enter text"
      />

      <button onClick={copy}>Copy</button>
      <button onClick={paste}>Paste</button>

      <p role="status" aria-live="polite">{message}</p>
    </div>
  );
}
```

**Interview point:** `writeText()` and `readText()` are asynchronous. Always await them and handle rejected Promises.

### **5. Copy HTML and plain-text representations together**

```typescript
async function copyFormattedContent() {
  const html = `
    <h2>React Developer</h2>
    <p>Building reusable components.</p>
  `;

  const plainText = `
React Developer
Building reusable components.
  `.trim();

  const item = new ClipboardItem({
    "text/html": new Blob([html], {
      type: "text/html",
    }),
    "text/plain": new Blob([plainText], {
      type: "text/plain",
    }),
  });

  await navigator.clipboard.write([item]);
}
```

Usage:

```typescript
function RichCopyButton() {
  const [message, setMessage] = useState("");

  const handleCopy = async () => {
    try {
      await copyFormattedContent();
      setMessage("Formatted content copied!");
    } catch {
      setMessage("Unable to copy formatted content.");
    }
  };

  return (
    <>
      <button onClick={handleCopy}>Copy formatted content</button>
      <span role="status" aria-live="polite">{message}</span>
    </>
  );
}
```

The receiving application decides which representation it uses. A plain-text editor can use `text/plain`, while a rich-text editor may use `text/html`.

### **6. Copy an image using&#x20;**`ClipboardItem`

```typescript
async function copyPngImage(url: string) {
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error("Image download failed.");
  }

  const blob = await response.blob();

  if (blob.type !== "image/png") {
    throw new Error("Expected a PNG image.");
  }

  if (!navigator.clipboard?.write || !window.ClipboardItem) {
    throw new Error("Image clipboard writing is unsupported.");
  }

  const item = new ClipboardItem({
    "image/png": blob,
  });

  await navigator.clipboard.write([item]);
}
```

React component:

```typescript
function ImageCopyButton() {
  const [message, setMessage] = useState("");

  const handleCopy = async () => {
    try {
      await copyPngImage("/images/logo.png");
      setMessage("Image copied!");
    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : "Image copy failed."
      );
    }
  };

  return (
    <>
      <button onClick={handleCopy}>Copy image</button>
      <p role="status" aria-live="polite">{message}</p>
    </>
  );
}
```

Note: Fetching a cross-origin image requires suitable CORS permission. Also, the image must be available in a MIME type the browser supports for clipboard writing.

### **7. Build a clipboard permission error handler**

Use feature detection and handle common browser errors.

```typescript
function getClipboardError(error: unknown): string {
  if (error instanceof DOMException) {
    switch (error.name) {
      case "NotAllowedError":
        return "Clipboard access was denied. Check browser permissions.";

      case "NotFoundError":
        return "No compatible clipboard data was found.";

      case "SecurityError":
        return "Clipboard access is blocked by browser security.";

      default:
        return "Clipboard operation failed.";
    }
  }

  return "An unexpected clipboard error occurred.";
}

async function safeCopy(text: string) {
  if (!window.isSecureContext) {
    throw new Error("Use HTTPS or localhost to access the clipboard.");
  }

  if (!navigator.clipboard?.writeText) {
    throw new Error("Clipboard API is not supported.");
  }

  try {
    await navigator.clipboard.writeText(text);
  } catch (error) {
    throw new Error(getClipboardError(error));
  }
}
```

Usage:

```typescript
function PermissionExample() {
  const [message, setMessage] = useState("");

  const handleCopy = async () => {
    try {
      await safeCopy("Hello from React");
      setMessage("Copied successfully.");
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : "Copy failed."
      );
    }
  };

  return (
    <>
      <button onClick={handleCopy}>Copy</button>
      <p role="status" aria-live="polite">{message}</p>
    </>
  );
}
```

Do not rely on `navigator.permissions.query()` as a universal permission check. Clipboard permission support and behavior differ across browsers.

### **8. Implement a custom paste event handler**

This approach handles a user pressing Ctrl+V or using the browser's Paste command.

```typescript
import { useState } from "react";

function CustomPasteInput() {
  const [value, setValue] = useState("");

  const handlePaste = (
    event: React.ClipboardEvent<HTMLInputElement>
  ) => {
    event.preventDefault();

    const pastedText =
      event.clipboardData.getData("text/plain");

    // Example application rule: remove line breaks.
    const cleanedText = pastedText.replace(/[\r\n]+/g, " ");

    const input = event.currentTarget;
    const start = input.selectionStart ?? value.length;
    const end = input.selectionEnd ?? value.length;

    const nextValue =
      value.slice(0, start) +
      cleanedText +
      value.slice(end);

    setValue(nextValue);

    requestAnimationFrame(() => {
      input.focus();
      input.setSelectionRange(
        start + cleanedText.length,
        start + cleanedText.length
      );
    });
  };

  return (
    <input
      value={value}
      onChange={(event) => setValue(event.target.value)}
      onPaste={handlePaste}
      placeholder="Paste text here"
    />
  );
}
```

Important: `preventDefault()` stops normal paste behavior. Your application must then update controlled React state itself.

### **9. Build a reusable clipboard component with accessible status announcements**

```typescript
type ClipboardButtonProps = {
  value: string;
  label?: string;
};

function ClipboardButton({
  value,
  label = "Copy",
}: ClipboardButtonProps) {
  const { copy, status, error } = useClipboard();

  return (
    <div>
      <button
        type="button"
        onClick={() => copy(value)}
        disabled={status === "copying"}
        aria-label={label}
      >
        {status === "success" ? "Copied!" : label}
      </button>

      <span role="status" aria-live="polite">
        {status === "success" && "Copied to clipboard."}
        {status === "error" && (error ?? "Copy failed.")}
      </span>
    </div>
  );
}
```

Usage:

```typescript
<ClipboardButton
  value="https://example.com"
  label="Copy URL"
/>
```

Accessibility considerations:

- Use a real `<button>`.
- Give icon-only buttons an accessible name.
- Announce success and failure with a live region.
- Do not communicate success only through color.
- Avoid moving focus unnecessarily after copying.

### **10. Create a small clipboard manager with multiple text snippets**

This example stores snippets in React state and allows users to copy any one of them.

```typescript
import { useState } from "react";

type Snippet = {
  id: number;
  title: string;
  content: string;
};

const initialSnippets: Snippet[] = [
  {
    id: 1,
    title: "API URL",
    content: "https://api.example.com/users",
  },
  {
    id: 2,
    title: "React Hook",
    content: "const [value, setValue] = useState('');",
  },
  {
    id: 3,
    title: "Git Command",
    content: "git status",
  },
];

function ClipboardManager() {
  const [snippets, setSnippets] = useState(initialSnippets);
  const [newTitle, setNewTitle] = useState("");
  const [newContent, setNewContent] = useState("");
  const [message, setMessage] = useState("");

  const addSnippet = () => {
    if (!newTitle.trim() || !newContent.trim()) return;

    setSnippets((current) => [
      ...current,
      {
        id: Date.now(),
        title: newTitle.trim(),
        content: newContent,
      },
    ]);

    setNewTitle("");
    setNewContent("");
  };

  const copySnippet = async (snippet: Snippet) => {
    try {
      await navigator.clipboard.writeText(snippet.content);
      setMessage(`${snippet.title} copied.`);
    } catch {
      setMessage(`Unable to copy ${snippet.title}.`);
    }
  };

  const deleteSnippet = (id: number) => {
    setSnippets((current) =>
      current.filter((snippet) => snippet.id !== id)
    );
  };

  return (
    <section>
      <h2>Clipboard Manager</h2>

      <input
        value={newTitle}
        onChange={(event) => setNewTitle(event.target.value)}
        placeholder="Snippet title"
      />

      <textarea
        value={newContent}
        onChange={(event) => setNewContent(event.target.value)}
        placeholder="Snippet content"
      />

      <button onClick={addSnippet}>Add snippet</button>

      <ul>
        {snippets.map((snippet) => (
          <li key={snippet.id}>
            <strong>{snippet.title}</strong>

            <pre>{snippet.content}</pre>

            <button onClick={() => copySnippet(snippet)}>
              Copy
            </button>

            <button onClick={() => deleteSnippet(snippet.id)}>
              Delete
            </button>
          </li>
        ))}
      </ul>

      <p role="status" aria-live="polite">{message}</p>
    </section>
  );
}
```

This is an in-memory manager: refreshing the page clears user-added snippets. Persistence could be added with localStorage or IndexedDB. Do not store passwords, access tokens, or other sensitive credentials in a general-purpose snippet manager.

## **Part 3: Senior-level Clipboard API interview questions**

These questions test browser security, React architecture, asynchronous behavior, and production edge cases.

### **1. What happens if two copy operations execute simultaneously?**

Both operations may be initiated, and their completion order is not guaranteed.

For example:

```javascript
navigator.clipboard.writeText("First");
navigator.clipboard.writeText("Second");
```

The application should avoid assuming the first operation completes first.

**Senior approach:**

- Disable the Copy button while an operation is running if only one operation should be allowed.
- Track operations independently if multiple copy actions are supported.
- Avoid showing stale success messages for older operations.

### **2. Why shouldn't clipboard operations run inside&#x20;**`useEffect`**?**

Clipboard operations are user-sensitive and commonly require transient user activation.

Bad:

```typescript
useEffect(() => {
  navigator.clipboard.writeText("Hello");
}, []);
```

Better:

```typescript
<button
  onClick={() => navigator.clipboard.writeText("Hello")}
>
  Copy
</button>
```

The user action should directly initiate the clipboard operation.

### **3. How do you prevent XSS when copying HTML?**

Do not assume HTML received from an external source is safe.

- Sanitize untrusted HTML before copying it as rich content.
- Prefer plain text if formatting is unnecessary.
- Never render pasted HTML using `dangerouslySetInnerHTML` without appropriate sanitization.
- Validate data when it reaches the server too.

Copying HTML does not itself execute that HTML in your page, but the application receiving or rendering it may introduce security risks.

### **4. What happens if clipboard access is denied?**

The Promise rejects.

Your application should:

1. Catch the error.
2. Identify common error types.
3. Show understandable feedback.
4. Offer a reasonable alternative where possible.

Do not repeatedly retry a denied operation without another user action.

### **5. Can you read clipboard data automatically when a page loads?**

Generally, no. Clipboard reading is subject to browser security restrictions, permission requirements, and user activation rules.

Prefer an explicit Paste button or a normal paste event on an appropriate input.

### **6. Why use both&#x20;**`text/html`**&#x20;and&#x20;**`text/plain`**?**

Different receiving applications support different clipboard formats.

Providing both means:

- Rich editors can use formatted HTML.
- Plain-text editors can use readable text.
- Users get a more consistent experience across applications.

### **7. What is the difference between&#x20;**`navigator.clipboard.readText()`**&#x20;and an&#x20;**`onPaste`**&#x20;handler?**

`readText()` programmatically requests clipboard contents.

`onPaste` responds to a user-initiated paste action and provides access to the event's clipboard data.

Use `onPaste` when you need to validate or transform input as it enters your application.

### **8. How do you handle clipboard operations in a cross-origin iframe?**

Consider:

- Secure context requirements.
- Permissions Policy on the embedding page.
- The iframe's `allow` attribute.
- Browser-specific permission and user-activation rules.

Never assume that granting an iframe permission bypasses the browser's other clipboard restrictions.

### **9. How would you design a production clipboard manager?**

I would separate the application into these layers:

| Layer             | Responsibility                     |
| ----------------- | ---------------------------------- |
| Clipboard service | Browser API operations             |
| Custom hook       | React state and feedback           |
| Snippet store     | Add, update, delete snippets       |
| Persistence       | IndexedDB or appropriate storage   |
| UI components     | Copy, paste, edit, delete          |
| Accessibility     | Keyboard support and announcements |

Additional considerations:

- Handle unsupported browsers.
- Limit snippet size and count.
- Avoid storing sensitive content.
- Handle concurrent updates.
- Provide clear permission errors.
- Test keyboard and screen-reader behavior.

### **10. How would you test clipboard functionality?**

| Test case                 | Expected behavior            |
| ------------------------- | ---------------------------- |
| Successful copy           | Success message              |
| Permission denied         | Error message                |
| Clipboard API unavailable | Fallback message             |
| Empty text                | Defined application behavior |
| Rapid repeated clicks     | No stale feedback            |
| Component unmount         | Timer cleanup                |
| Rich content              | Both formats available       |
| Image copy                | Correct MIME type            |
| Paste invalid input       | Validation applied           |
| Cross-origin iframe       | Policy restrictions handled  |

For automated tests, mock `navigator.clipboard` rather than depending on the real system clipboard.

## **Part 4: Complete interview practice checklist**

**Implementation progress**

# **0/14**

Copy-to-Clipboard button with success feedback

Reusable useClipboard hook

Copy-code button with syntax highlighting

Controlled input with copy and paste

Copy HTML and plain text together

Copy image using ClipboardItem

Clipboard permission error handler

Custom paste event handler

Accessible reusable clipboard component

Clipboard manager with multiple snippets

Handle simultaneous clipboard operations

Write unit tests for success and failure

Handle unsupported browsers and insecure contexts

Prevent unsafe HTML from entering the application

Reset progress

**My recommendation for a senior React interview:** Be prepared to implement the reusable hook, controlled paste input, accessible copy button, and clipboard manager without referring to examples. Then explain user activation, permission restrictions, asynchronous failures, and XSS risks. Those design decisions distinguish a working demo from production-ready implementation.
