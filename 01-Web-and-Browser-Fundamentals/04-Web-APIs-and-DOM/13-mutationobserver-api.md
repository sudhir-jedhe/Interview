# **MutationObserver API in JavaScript**

`MutationObserver` is a Web API that allows you to monitor changes in the DOM.

It notifies your JavaScript code when elements are:

- Added or removed.
- Modified through attributes.
- Updated through text content or child nodes.

It is commonly used in dynamic applications, browser extensions, DOM integrations, and React-related interview questions.

## **1. Why do we need MutationObserver?**

Suppose JavaScript dynamically adds an element:

```html
<div id="container">
  <p>Original content</p>
</div>
```

Later:

```javascript
const container = document.getElementById("container");

const newElement = document.createElement("p");
newElement.textContent = "New content";

container.appendChild(newElement);
```

How can another part of your application detect that a new element was added?

This is where `MutationObserver` helps.

## **2. Basic syntax**

```javascript
const observer = new MutationObserver(callback);

observer.observe(targetElement, options);
```

There are three important parts:

1. Create an observer.
2. Specify which element to observe.
3. Configure which changes to monitor.

Example:

```javascript
const target = document.getElementById("container");

const observer = new MutationObserver((mutations) => {
  console.log("DOM changed");

  mutations.forEach((mutation) => {
    console.log(mutation.type);
  });
});

observer.observe(target, {
  childList: true,
  subtree: true,
  attributes: true,
  characterData: true,
});
```

## **3. MutationObserver configuration options**

| Option                  | Purpose                             |
| ----------------------- | ----------------------------------- |
| `childList`             | Detect added or removed child nodes |
| `attributes`            | Detect attribute changes            |
| `characterData`         | Detect text-node changes            |
| `subtree`               | Observe descendants recursively     |
| `attributeFilter`       | Observe only specified attributes   |
| `attributeOldValue`     | Include previous attribute value    |
| `characterDataOldValue` | Include previous text value         |

At least one of `childList`, `attributes`, or `characterData` must be enabled.

### **Example: Observe child elements**

```javascript
const container = document.querySelector("#container");

const observer = new MutationObserver((mutations) => {
  mutations.forEach((mutation) => {
    console.log("Added:", mutation.addedNodes);
    console.log("Removed:", mutation.removedNodes);
  });
});

observer.observe(container, {
  childList: true,
});
```

Try adding or removing elements from the container.

### **Example: Observe attributes**

```javascript
const button = document.querySelector("#submit");

const observer = new MutationObserver((mutations) => {
  mutations.forEach((mutation) => {
    console.log("Attribute:", mutation.attributeName);
    console.log("Old value:", mutation.oldValue);
    console.log("Current value:", button.getAttribute(mutation.attributeName));
  });
});

observer.observe(button, {
  attributes: true,
  attributeOldValue: true,
  attributeFilter: ["disabled", "class"],
});
```

This detects changes to the `disabled` and `class` attributes.

### **Example: Observe text changes**

```javascript
const paragraph = document.querySelector("#message");

const observer = new MutationObserver((mutations) => {
  mutations.forEach((mutation) => {
    console.log("Old text:", mutation.oldValue);
    console.log("New text:", mutation.target.textContent);
  });
});

observer.observe(paragraph, {
  characterData: true,
  characterDataOldValue: true,
  subtree: true,
});
```

`characterData` observes text nodes, not every change to an element's `textContent` as a single character-data mutation. Setting `textContent` may replace child nodes instead.

## **4. What is MutationRecord?**

The callback receives an array of `MutationRecord` objects.

Each record describes a DOM mutation.

```javascript
const observer = new MutationObserver((mutations) => {
  mutations.forEach((mutation) => {
    console.log({
      type: mutation.type,
      target: mutation.target,
      addedNodes: mutation.addedNodes,
      removedNodes: mutation.removedNodes,
      attributeName: mutation.attributeName,
      oldValue: mutation.oldValue,
    });
  });
});
```

Important properties:

| Property          | Description                                   |
| ----------------- | --------------------------------------------- |
| `type`            | `childList`, `attributes`, or `characterData` |
| `target`          | Node where the mutation occurred              |
| `addedNodes`      | Nodes added                                   |
| `removedNodes`    | Nodes removed                                 |
| `attributeName`   | Changed attribute name                        |
| `oldValue`        | Previous attribute or character-data value    |
| `previousSibling` | Previous sibling of changed nodes             |
| `nextSibling`     | Next sibling of changed nodes                 |

## **5. How to stop MutationObserver?**

Three important methods:

**disconnect()**

Stops observing all targets.

```javascript
observer.disconnect();
```

**observe()**

Starts observing a target or adds another observation.

```javascript
observer.observe(element, {
  childList: true,
});
```

**takeRecords()**

Returns pending mutation records and empties the observer's record queue.

```javascript
const pendingMutations = observer.takeRecords();

console.log(pendingMutations);
```

## **6. MutationObserver vs setInterval**

Suppose you want to detect when a dynamically created element appears.

### **Using setInterval**

```javascript
const interval = setInterval(() => {
  const element = document.querySelector("#dynamic");

  if (element) {
    console.log("Element found");

    clearInterval(interval);
  }
}, 500);
```

Problem:

- Repeated DOM queries.
- Unnecessary polling.
- Detection is limited by the polling interval.

### **Using MutationObserver**

```javascript
const observer = new MutationObserver(() => {
  const element = document.querySelector("#dynamic");

  if (element) {
    console.log("Element found");
    observer.disconnect();
  }
});

observer.observe(document.body, {
  childList: true,
  subtree: true,
});
```

MutationObserver reacts to DOM mutations without continuously polling.

## **7. MutationObserver in React**

A common interview question is:

**How would you detect DOM changes inside a React component?**

Create a reusable custom hook.

```typescript
import { useEffect, useRef } from "react";

function useMutationObserver(
  callback: MutationCallback,
  options: MutationObserverInit,
) {
  const targetRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const target = targetRef.current;

    if (!target) return;

    const observer = new MutationObserver(callback);

    observer.observe(target, options);

    return () => {
      observer.disconnect();
    };
  }, [callback, options]);

  return targetRef;
}
```

Usage:

```typescript
function Dashboard() {
  const containerRef = useMutationObserver(
    (mutations) => {
      console.log("DOM mutations:", mutations);
    },
    {
      childList: true,
      subtree: true
    }
  );

  return (
    <div ref={containerRef}>
      <h2>Dashboard</h2>
      <p>Monitor DOM changes</p>
    </div>
  );
}
```

**Production consideration:** The callback and options should have stable identities, for example through `useCallback` and `useMemo`, or the hook should be designed to update them without repeatedly reconnecting the observer.

Also, avoid observing a React-managed subtree just to detect changes that your own React state already describes. Prefer React state for application data and MutationObserver for external DOM changes.

## **8. Real-world use cases**

[What is a UX Engineer, and How to Become One?](https://images.openai.com/static-rsc-4/go1GORvPzy1c-03lPIAaoY6GuUgbO6EsOE5yHXvWVgLWDBNiIypAbZfWczEqG0ERZ-cZhX-Zgwihavq7x4p_IJVdrys8PPO-v1eZvNyCoDcRXvtr0yONkZz-j8pDPCddXir1UZ23YKqvv9O4KynLL8OTfoBs-5TRwnCrnkgielQ?purpose=inline)

**Browser extensions**

Detect dynamically inserted elements on third-party pages.

[Add notifications to a Node app (app inbox, SMS, and email)](https://images.openai.com/static-rsc-4/V1C2paPfYuALzFLssKManbE1jSN8CTQmuqmqCnkX0dYaE2BnGj3ezz-Q67FM2SgGkp5t11knw7P40TWzd_8jp41pdmlIgiXE6hQRFUTXdfeQ2H0SuHgnPlPAuheSPECU0M554ZXbYtkHVKLO51ejpvvVLmZm9aKziwRumpIm_gs?purpose=inline)

**Dynamic notifications**

Detect notification elements inserted by external scripts.

[Umbraco 15 Release Candidate](https://images.openai.com/static-rsc-4/SM35RxMXKBsGRMC_3C9vBQ84Slv_LN-1Ib-_pp4ojLXzr-KFUd0okVNgsBQstFT4V5JMNsvLX76Ftinn4hZE28SPsCEu81iyg83URLp0H2CI4PdNXysS6uVjkcp69hqW6HLSVxCAKDjSmEqXnAiCFceBOu3sjHlnjs3ZmuE6fEA?purpose=inline)

**Rich text editors**

Monitor DOM changes made by third-party editor integrations.

[Dashboard – Custom Drag & Drop Widgets by Naveen on Dribbble](https://images.openai.com/static-rsc-4/uNFVSuA0nLMsoWAT9g4_lUzQEucEd55IUGlz0pCRB1XgcBAAa5P06wAskgEjg6AEd-1kzopZb3_Hk6aZDnoj-Hc6zgrW2luUgFVpG9BOb5XSVXkiuot3yJeT8Uw9NCKh9heq9yTrLIZeNXWAyX1y8hcOfeb0LoqogIgJuwESb0s?purpose=inline)

**Third-party widgets**

Detect when externally managed content is inserted or removed.

## **9. MutationObserver vs other browser observers**

These are frequently confused in senior frontend interviews.

| API                  | What it observes                    |
| -------------------- | ----------------------------------- |
| MutationObserver     | DOM structure and attributes        |
| ResizeObserver       | Element dimensions                  |
| IntersectionObserver | Visibility/intersection with a root |
| PerformanceObserver  | Browser performance entries         |

Example:

- A new element is inserted → MutationObserver.
- An element changes size → ResizeObserver.
- An element enters the viewport → IntersectionObserver.
- A long task occurs → PerformanceObserver.

## **10. Senior React / JavaScript interview questions**

Try answering these without looking at the explanations.

**Interview practice**

8/8 answers revealed

**1. Does MutationObserver execute its callback synchronously when the DOM changes?**

No. Mutation notifications are delivered asynchronously at a microtask checkpoint. Multiple mutations can be collected into one callback.

**2. Can one observer watch multiple DOM elements?**

Yes. Call observe() multiple times with different targets. disconnect() stops all observations for that observer.

**3. What happens if you modify the DOM inside the observer callback?**

Those changes can create additional mutation records and trigger another observer delivery. Guard against feedback loops.

**4. What is the difference between disconnect() and takeRecords()?**

disconnect() stops observing and discards pending undelivered records. takeRecords() returns and clears pending records without disconnecting.

**5. Does MutationObserver detect CSS changes caused by stylesheets?**

Not generally. It observes DOM mutations, not computed-style changes or arbitrary visual changes.

**6. Can MutationObserver detect changes inside a shadow DOM?**

It can observe a shadow root if you have access to that root and explicitly observe it. Observing the host does not automatically observe the shadow tree.

**7. How do you avoid memory leaks in React?**

Disconnect the observer in the effect cleanup and avoid retaining detached DOM nodes or stale component references.

**8. Can MutationObserver replace React state?**

No. React state should represent application data. MutationObserver is useful for DOM changes made outside React's rendering system.

Reset practice

## **Practical coding exercises**

1. Detect when a dynamically inserted modal appears.
2. Observe changes to an element's `class` attribute.
3. Build a custom `useMutationObserver` React hook.
4. Detect when a third-party script inserts a notification.
5. Prevent infinite mutation loops when the observer itself modifies the DOM.
6. Build a DOM change logger that records added and removed nodes.

**Senior interview takeaway:** MutationObserver is an efficient event-driven mechanism for observing external DOM changes. Understand its asynchronous delivery, cleanup behavior, mutation batching, and the distinction between DOM observation and React state management.

# **MutationObserver: 6 practical JavaScript + React exercises**

We'll implement all six exercises with working examples, explain the important edge cases, and finish with senior-level interview considerations.

**Project setup**

```plaintext
mutation-observer-demo/
├── index.html
├── src/
│   ├── main.tsx
│   ├── App.tsx
│   ├── hooks/
│   │   └── useMutationObserver.ts
│   └── exercises/
│       ├── DynamicModal.tsx
│       ├── ClassObserver.tsx
│       ├── ThirdPartyNotification.tsx
│       ├── SafeMutation.tsx
│       └── DOMChangeLogger.tsx
```

For a React + TypeScript project:

```bash
npm create vite@latest mutation-observer-demo -- --template react-ts
cd mutation-observer-demo
npm install
npm run dev
```

## **Exercise 1. Detect when a dynamically inserted modal appears**

**Scenario:** A third-party script or another part of the application inserts a modal into the DOM. Your component needs to detect it.

Concept: childList + subtree

```typescript
const observer = new MutationObserver((mutations) => {
  for (const mutation of mutations) {
    for (const node of mutation.addedNodes) {
      if (!(node instanceof HTMLElement)) continue;

      // Modal itself was inserted.
      if (node.matches(".modal")) {
        console.log("Modal detected:", node);
      }

      // A parent containing a modal was inserted.
      const nestedModal = node.querySelector(".modal");

      if (nestedModal) {
        console.log("Nested modal detected:", nestedModal);
      }
    }
  }
});

observer.observe(document.body, {
  childList: true,
  subtree: true,
});
```

Test it by inserting a modal:

```typescript
function insertModal() {
  const modal = document.createElement("div");

  modal.className = "modal";
  modal.textContent = "Dynamically inserted modal";

  document.body.appendChild(modal);
}
```

**Try the modal detector**

Simulated DOM insertion

Waiting

No modal has been inserted yet.

Insert modalResetThis is a UI demonstration of the detection result; the JavaScript example above performs the actual DOM observation.

**Important edge case:** If the modal already exists before the observer starts, `addedNodes` will not report it. Check for an existing modal first:

```typescript
const existingModal = document.querySelector(".modal");

if (existingModal) {
  console.log("Modal already exists");
}
```

## **Exercise 2. Observe changes to an element's class attribute**

**Scenario:** You want to detect when an element changes from `inactive` to `active`.

Concept: attributes + attributeFilter + attributeOldValue

```typescript
const element = document.querySelector("#status");

if (!element) {
  throw new Error("Status element not found");
}

const observer = new MutationObserver((mutations) => {
  for (const mutation of mutations) {
    if (mutation.type === "attributes") {
      console.log("Changed attribute:", mutation.attributeName);
      console.log("Previous class:", mutation.oldValue);
      console.log("Current class:", element.getAttribute("class"));
    }
  }
});

observer.observe(element, {
  attributes: true,
  attributeFilter: ["class"],
  attributeOldValue: true,
});
```

HTML:

```html
<div id="status" class="inactive">Status</div>

<button id="activate">Activate</button>
```

Change the class:

```typescript
document.querySelector("#activate")?.addEventListener("click", () => {
  document.querySelector("#status")?.classList.toggle("active");
});
```

Expected output:

```plaintext
Changed attribute: class
Previous class: inactive
Current class: inactive active
```

**Interview edge case:** MutationObserver reports attribute mutations, not whether the computed visual appearance changed. CSS rules, pseudo-classes, and stylesheet changes are not automatically detected.

## **Exercise 3. Build a reusable useMutationObserver React hook**

This is the most important React exercise.

Requirements:

- Accept a DOM target.
- Accept a callback.
- Accept observer options.
- Support dynamically changing targets.
- Disconnect on unmount.
- Avoid stale callbacks.

### **Implementation**

`src/hooks/useMutationObserver.ts`

```typescript
import { useEffect, useEffectEvent } from "react";

export function useMutationObserver(
  target: Element | null,
  callback: MutationCallback,
  options: MutationObserverInit = {
    childList: true,
    subtree: true,
  },
) {
  const onMutation = useEffectEvent(
    (mutations: MutationRecord[], observer: MutationObserver) => {
      callback(mutations, observer);
    },
  );

  useEffect(() => {
    if (!target) return;

    const observer = new MutationObserver((mutations, observerInstance) => {
      onMutation(mutations, observerInstance);
    });

    observer.observe(target, options);

    return () => {
      observer.disconnect();
    };
  }, [target, options]);
}
```

`useEffectEvent` is available in React versions that support it. It lets the observer callback read the latest callback without reconnecting just because the callback changes.

For a React version without `useEffectEvent`, use a callback ref updated in an effect.

### **Usage**

```typescript
import { useState, useRef } from "react";
import { useMutationObserver } from "./hooks/useMutationObserver";

function MutationDemo() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [logs, setLogs] = useState<string[]>([]);

  useMutationObserver(
    containerRef.current,
    (mutations) => {
      setLogs(previous => [
        ...previous,
        ...mutations.map(mutation => mutation.type)
      ]);
    },
    {
      childList: true,
      subtree: true
    }
  );

  return (
    <>
      <div ref={containerRef}>
        <p>Observe this container</p>
      </div>

      <button
        onClick={() => {
          const element = document.createElement("p");
          element.textContent = "New element";
          containerRef.current?.appendChild(element);
        }}
      >
        Add element
      </button>

      <ul>
        {logs.map((log, index) => (
          <li key={index}>{log}</li>
        ))}
      </ul>
    </>
  );
}
```

**Important React timing issue:** `containerRef.current` is initially `null`, and assigning a ref does not trigger a render. Therefore, this exact usage may not start observing after the first render.

A more reliable approach is a callback ref stored in state:

```typescript
import { useState } from "react";

function MutationDemo() {
  const [target, setTarget] = useState<HTMLDivElement | null>(null);
  const [logs, setLogs] = useState<string[]>([]);

  useMutationObserver(
    target,
    mutations => {
      setLogs(old => [
        ...old,
        ...mutations.map(m => m.type)
      ]);
    },
    { childList: true, subtree: true }
  );

  return (
    <>
      <div ref={setTarget}>
        <p>Observe this container</p>
      </div>

      <button
        onClick={() => {
          const element = document.createElement("p");
          element.textContent = "New element";
          target?.appendChild(element);
        }}
      >
        Add element
      </button>

      {logs.map((log, index) => (
        <p key={index}>{log}</p>
      ))}
    </>
  );
}
```

This makes the target change observable to React.

## **Exercise 4. Detect when a third-party script inserts a notification**

**Scenario:** An external library inserts notification elements into the page, but you cannot modify that library's source code.

Example DOM:

```html
<div id="third-party-widget"></div>
```

The external script eventually inserts:

```html
<div class="notification">New notification received</div>
```

### **Implementation**

```typescript
const widget = document.querySelector("#third-party-widget");

if (!widget) {
  throw new Error("Widget not found");
}

const observer = new MutationObserver((mutations) => {
  for (const mutation of mutations) {
    for (const node of mutation.addedNodes) {
      if (!(node instanceof Element)) continue;

      const notifications = [];

      if (node.matches(".notification")) {
        notifications.push(node);
      }

      notifications.push(...node.querySelectorAll(".notification"));

      for (const notification of notifications) {
        console.log("Third-party notification:", notification.textContent);
      }
    }
  }
});

observer.observe(widget, {
  childList: true,
  subtree: true,
});
```

Test with an external insertion:

```typescript
setTimeout(() => {
  const notification = document.createElement("div");

  notification.className = "notification";
  notification.textContent = "New order received";

  widget?.appendChild(notification);
}, 2000);
```

### **Production considerations**

- Observe the smallest possible container, not the entire document.
- Avoid processing the same notification more than once.
- Disconnect when the widget is removed or the observing component unmounts.
- Don't assume third-party DOM structure is permanent.
- Validate content before treating it as trusted application data.

If the notification is inserted into a shadow root, observe that shadow root explicitly.

## **Exercise 5. Prevent infinite mutation loops**

This is a particularly important interview question.

**Scenario:** Your observer detects a DOM change and modifies the same DOM element. That modification generates another mutation.

For example:

```typescript
const observer = new MutationObserver(() => {
  element.classList.add("processed");
});

observer.observe(element, {
  attributes: true,
});
```

If your callback repeatedly modifies the observed attribute, you can create an observer feedback loop.

### **Solution 1: Check before modifying**

The simplest and usually best solution:

```typescript
const observer = new MutationObserver(() => {
  if (!element.classList.contains("processed")) {
    element.classList.add("processed");
  }
});
```

The observer may run again after the class changes, but the next callback makes no further mutation.

### **Solution 2: Ignore your own attribute**

Observe only attributes that matter.

```typescript
const observer = new MutationObserver((mutations) => {
  for (const mutation of mutations) {
    if (mutation.attributeName === "data-processed") {
      continue;
    }

    element.setAttribute("data-processed", "true");
  }
});

observer.observe(element, {
  attributes: true,
  attributeFilter: ["class", "style"],
});
```

Since `data-processed` isn't in `attributeFilter`, changing it won't trigger this observer.

### **Solution 3: Use a WeakSet to track processed nodes**

Useful when processing dynamically inserted elements.

```typescript
const processedNodes = new WeakSet<Element>();

const observer = new MutationObserver((mutations) => {
  for (const mutation of mutations) {
    for (const node of mutation.addedNodes) {
      if (!(node instanceof Element)) continue;

      const candidates = [
        ...(node.matches(".item") ? [node] : []),
        ...node.querySelectorAll(".item"),
      ];

      for (const item of candidates) {
        if (processedNodes.has(item)) continue;

        processedNodes.add(item);

        item.classList.add("processed");

        console.log("Processed:", item);
      }
    }
  }
});

observer.observe(document.body, {
  childList: true,
  subtree: true,
});
```

`WeakSet` does not keep detached elements alive just because they were registered.

### **Solution 4: Disconnect while performing controlled changes**

For cases where you deliberately need to make several mutations:

```typescript
observer.disconnect();

try {
  element.classList.add("processed");
  element.setAttribute("data-status", "complete");
} finally {
  observer.observe(element, {
    attributes: true,
    attributeFilter: ["class"],
  });
}
```

Be careful: disconnecting discards pending undelivered mutation records. Use this only when those records are not important.

**Senior-level recommendation:** Prefer idempotent DOM updates, narrow observation options, and explicit ownership of the DOM changes. Avoid using disconnect/reconnect as the default solution.

## **Exercise 6. Build a DOM change logger**

**Scenario:** Build a debugging utility that records:

- Added elements.
- Removed elements.
- Changed attributes.
- Changed text.
- Mutation timestamps.

### **Implementation**

```typescript
interface DOMLog {
  timestamp: string;
  type: string;
  target: string;
  details: string;
}

function getNodeDescription(node: Node): string {
  if (node instanceof HTMLElement) {
    const id = node.id ? `#${node.id}` : "";

    const classes = [...node.classList]
      .map((className) => `.${className}`)
      .join("");

    return `${node.tagName.toLowerCase()}${id}${classes}`;
  }

  return node.nodeName;
}

function createDOMLogger(target: Node) {
  const logs: DOMLog[] = [];

  const observer = new MutationObserver((mutations) => {
    for (const mutation of mutations) {
      if (mutation.type === "childList") {
        mutation.addedNodes.forEach((node) => {
          logs.push({
            timestamp: new Date().toISOString(),
            type: "ADDED",
            target: getNodeDescription(mutation.target),
            details: getNodeDescription(node),
          });
        });

        mutation.removedNodes.forEach((node) => {
          logs.push({
            timestamp: new Date().toISOString(),
            type: "REMOVED",
            target: getNodeDescription(mutation.target),
            details: getNodeDescription(node),
          });
        });
      }

      if (mutation.type === "attributes") {
        logs.push({
          timestamp: new Date().toISOString(),
          type: "ATTRIBUTE_CHANGED",
          target: getNodeDescription(mutation.target),
          details: `${mutation.attributeName}: ${mutation.oldValue}`,
        });
      }

      if (mutation.type === "characterData") {
        logs.push({
          timestamp: new Date().toISOString(),
          type: "TEXT_CHANGED",
          target: getNodeDescription(mutation.target),
          details: mutation.oldValue ?? "",
        });
      }
    }

    console.table(logs);
  });

  observer.observe(target, {
    childList: true,
    subtree: true,
    attributes: true,
    attributeOldValue: true,
    characterData: true,
    characterDataOldValue: true,
  });

  return {
    getLogs: () => [...logs],

    clearLogs: () => {
      logs.length = 0;
    },

    stop: () => {
      observer.disconnect();
    },
  };
}
```

Usage:

```typescript
const container = document.querySelector("#app");

if (!container) {
  throw new Error("App container not found");
}

const logger = createDOMLogger(container);

// Later:
console.table(logger.getLogs());

// Stop observing:
logger.stop();
```

### **Example output**

**DOM mutation log**

| **Type**          | **Target** | **Details**     |
| ----------------- | ---------- | --------------- |
| ADDED             | #app       | div.card        |
| ATTRIBUTE_CHANGED | div.card   | class: inactive |
| TEXT_CHANGED      | #text      | Loading         |
| REMOVED           | #app       | div.old-card    |

Illustrative output from the logger.

**Production improvement:** This example stores logs indefinitely. For a real debugging utility, use a bounded buffer, such as the latest 500 records, and avoid retaining entire detached DOM nodes. Also, attribute and text mutation records provide old values only when the relevant options are enabled.

# **Final comparison: all six exercises**

| Exercise                 | MutationObserver options        | Main concept              |
| ------------------------ | ------------------------------- | ------------------------- |
| Dynamic modal            | `childList`, `subtree`          | Detect inserted nodes     |
| Class observer           | `attributes`, `attributeFilter` | Detect attribute changes  |
| React custom hook        | Depends on use case             | Lifecycle and cleanup     |
| Third-party notification | `childList`, `subtree`          | Observe external DOM      |
| Prevent loops            | Narrow filters, guards          | Idempotency               |
| DOM change logger        | All three mutation types        | MutationRecord processing |

## **Important: production-ready React hook refinement**

For a reusable hook, I recommend keeping the latest callback in a ref. This also works in React versions that don't support `useEffectEvent`.

```typescript
import { useEffect, useRef } from "react";

export function useMutationObserver(
  target: Element | null,
  callback: MutationCallback,
  options: MutationObserverInit,
) {
  const callbackRef = useRef(callback);

  // Keep the latest callback without reconnecting
  // the observer on every render.
  useEffect(() => {
    callbackRef.current = callback;
  }, [callback]);

  useEffect(() => {
    if (!target) return;

    const observer = new MutationObserver((mutations, observerInstance) => {
      callbackRef.current(mutations, observerInstance);
    });

    observer.observe(target, options);

    return () => {
      observer.disconnect();
    };
  }, [target, options]);
}
```

Use `useMemo` for the options object:

```typescript
const options = useMemo(
  () => ({
    childList: true,
    subtree: true,
  }),
  [],
);
```

Otherwise, a newly created options object on every render can unnecessarily disconnect and reconnect the observer.

## **8 senior-level follow-up questions**

1. Why does MutationObserver use microtasks instead of synchronous callbacks?
2. Can multiple DOM changes be delivered in one observer callback?
3. What happens if an observed element is removed from the DOM?
4. How would you observe a dynamically changing target element in React?
5. How would you avoid observing the entire document?
6. Can MutationObserver detect changes inside an iframe?
7. How would you handle mutations generated by your own callback?
8. When would you choose MutationObserver over ResizeObserver or IntersectionObserver?

**Recommended next practice:** Build one React DOM Inspector that combines all six exercises into a single application, with a live mutation log, configurable observation options, start/stop controls, and automatic cleanup.

# **MutationObserver – 8 Senior-Level Interview Questions and Answers**

These questions test your understanding of browser internals, DOM lifecycle, React integration, performance, and real-world architecture.

## **1. Why does MutationObserver use microtasks instead of synchronous callbacks?**

<details><summary>Show Answer</summary>


MutationObserver uses asynchronous microtask delivery to avoid executing its callback immediately for every individual DOM mutation.

Consider:

```javascript
const element = document.querySelector("#app");

const observer = new MutationObserver((mutations) => {
  console.log("Observer callback:", mutations.length);
});

observer.observe(element, {
  childList: true,
});

element.appendChild(document.createElement("p"));
element.appendChild(document.createElement("div"));
element.appendChild(document.createElement("span"));

console.log("Synchronous code completed");
```

Expected output:

```plaintext
Synchronous code completed
Observer callback: 3
```

The browser queues mutation records and delivers them during a microtask checkpoint.

**Why microtasks?**

1. Avoids running observer callbacks in the middle of synchronous DOM operations.
2. Allows multiple mutations to be collected.
3. Reduces callback overhead.
4. Gives application code a chance to finish its current synchronous execution.

**Interview follow-up: Is MutationObserver a macrotask?**

No. MutationObserver delivery is associated with the microtask checkpoint, not a timer or ordinary task such as `setTimeout`.


</details>

## **2. Can multiple DOM changes be delivered in one observer callback?**

Yes

<details><summary>Show Answer</summary>


Yes. MutationObserver collects mutation records and can deliver multiple records in one callback.

Example:

```javascript
const container = document.querySelector("#container");

const observer = new MutationObserver((mutations) => {
  console.log("Total records:", mutations.length);

  mutations.forEach((mutation) => {
    console.log({
      type: mutation.type,
      addedNodes: mutation.addedNodes.length,
      removedNodes: mutation.removedNodes.length,
    });
  });
});

observer.observe(container, {
  childList: true,
});

container.appendChild(document.createElement("p"));
container.appendChild(document.createElement("div"));
container.removeChild(container.firstChild);
```

Possible output:

```plaintext
Total records: 3

childList: added 1
childList: added 1
childList: removed 1
```

Notice that one callback can contain multiple records.

**Important distinction:**

- Mutation record: represents an individual DOM mutation.
- MutationObserver callback: receives a batch of records.

You should not assume one callback per DOM operation or one record per callback.

**Senior-level consideration:**

For high-volume DOM changes, process records efficiently. Avoid expensive operations such as repeatedly querying the entire document inside the callback.


</details>

## **3. What happens if an observed element is removed from the DOM?**

<details><summary>Show Answer</summary>


Removing an observed element does not automatically disconnect its MutationObserver.

Example:

```javascript
const parent = document.querySelector("#parent");
const child = document.querySelector("#child");

const observer = new MutationObserver((mutations) => {
  console.log("Mutation detected:", mutations);
});

observer.observe(child, {
  attributes: true,
});

child.remove();

child.setAttribute("data-status", "updated");
```

The observer can still detect attribute changes on `child`, because the observer remains attached to that node.

However, it does not automatically observe the detached node's former parent or newly inserted replacement.

To stop observing:

```javascript
observer.disconnect();
```

**Real-world scenario:**

Imagine a React component observing a third-party widget.

The widget is removed during navigation. If the observer is not disconnected, it may continue observing a detached node and retain unnecessary resources.

Use cleanup:

```typescript
useEffect(() => {
  if (!element) return;

  const observer = new MutationObserver(callback);

  observer.observe(element, {
    childList: true,
    subtree: true,
  });

  return () => {
    observer.disconnect();
  };
}, [element]);
```

**Interview trap:** `disconnect()` also discards pending, undelivered mutation records. Use `takeRecords()` first if those records must be processed.


</details>

## **4. How would you observe a dynamically changing target element in React?**

<details><summary>Show Answer</summary>


A common mistake is passing `ref.current` directly into a custom hook.

```typescript
const elementRef = useRef<HTMLDivElement>(null);

useMutationObserver(elementRef.current, callback);
```

Why is this problematic?

- `ref.current` initially equals `null`.
- Updating `ref.current` does not trigger a React render.
- The hook may never receive the actual DOM element.


</details>

### **Recommended solution: callback ref + state**

```typescript
import { useState, useEffect } from "react";

function useMutationObserver(
  target: Element | null,
  callback: MutationCallback
) {
  useEffect(() => {
    if (!target) return;

    const observer = new MutationObserver(callback);

    observer.observe(target, {
      childList: true,
      subtree: true,
      attributes: true
    });

    return () => observer.disconnect();
  }, [target, callback]);
}

function App() {
  const [target, setTarget] = useState<HTMLDivElement | null>(null);
  const [logs, setLogs] = useState<string[]>([]);

  useMutationObserver(target, mutations => {
    setLogs(previous => [
      ...previous,
      ...mutations.map(mutation => mutation.type)
    ]);
  });

  return (
    <>
      <div ref={setTarget}>
        <p>Observed content</p>
      </div>

      <button
        onClick={() => {
          const element = document.createElement("p");
          element.textContent = "New content";
          target?.appendChild(element);
        }}
      >
        Add content
      </button>

      {logs.map((log, index) => (
        <p key={index}>{log}</p>
      ))}
    </>
  );
}
```

For production, keep the callback stable or store the latest callback in a ref to avoid unnecessary observer reconnections.

**Alternative:** Use a callback ref to manage the observer directly when you need immediate attachment and detachment as the DOM target changes.

**Senior-level answer:** React owns the component lifecycle. The observer should be attached when the target becomes available and disconnected when that target changes or the component unmounts.

## **5. How would you avoid observing the entire document?**

<details><summary>Show Answer</summary>


Observing `document.body` with `subtree: true` can generate a large number of unnecessary mutation records.

Instead, observe the smallest container that contains the DOM changes you need.

**Example: dashboard DOM structure**

**document.body**

**Header**

Observe this container

**Notification panel**

Notification 1

Notification 2

**Sidebar**\
**Footer**

Observe only the notification panel instead of the entire page.

Implementation:

```javascript
const notificationPanel = document.querySelector("#notification-panel");

if (notificationPanel) {
  const observer = new MutationObserver((mutations) => {
    console.log("Notification changes:", mutations);
  });

  observer.observe(notificationPanel, {
    childList: true,
    subtree: true,
  });
}
```

Additional optimization strategies:

1. Use `attributeFilter` to observe only required attributes.
2. Avoid `subtree: true` when direct children are sufficient.
3. Batch expensive processing.
4. Disconnect when the target is no longer relevant.
5. Avoid querying the whole document inside every callback.

**Senior-level consideration:** Observation scope is an architectural decision. A small observation scope reduces unnecessary work and makes the component easier to maintain.


</details>

## **6. Can MutationObserver detect changes inside an iframe?**

<details><summary>Show Answer</summary>


Yes, but you must observe the iframe's document separately.

An iframe has its own document and DOM tree.

For a same-origin iframe:

```javascript
const iframe = document.querySelector("iframe");

const iframeDocument = iframe?.contentDocument;

if (iframeDocument?.body) {
  const observer = new MutationObserver((mutations) => {
    console.log("Iframe DOM changed:", mutations);
  });

  observer.observe(iframeDocument.body, {
    childList: true,
    subtree: true,
  });
}
```


</details>

### **What about cross-origin iframes?**

The same-origin policy prevents direct access to the iframe's document.

For example:

```javascript
const iframe = document.querySelector("iframe");

console.log(iframe?.contentDocument);
// null or inaccessible for cross-origin content
```

If you control both pages, use `postMessage()`.

Iframe page:

```javascript
window.parent.postMessage(
  {
    type: "DOM_UPDATED",
    message: "Notification inserted",
  },
  "https://parent.example.com",
);
```

Parent page:

```javascript
window.addEventListener("message", (event) => {
  if (event.origin !== "https://iframe.example.com") {
    return;
  }

  if (event.data?.type === "DOM_UPDATED") {
    console.log(event.data.message);
  }
});
```

**Security considerations:**

- Validate `event.origin`.
- Validate the message structure.
- Use a specific `targetOrigin`, not `"*"`, when possible.
- Do not trust messages merely because they came from an iframe.

**Interview takeaway:** MutationObserver cannot cross browsing-context boundaries automatically.

## **7. How would you handle mutations generated by your own callback?**

<details><summary>Show Answer</summary>


This is a feedback-loop problem.

Suppose an observer detects an inserted element and adds a class to it.

```javascript
const observer = new MutationObserver(() => {
  element.classList.add("processed");
});
```

If the observer watches attributes, adding the class generates another mutation.


</details>

### **Solution 1: Make the update idempotent**

```javascript
const observer = new MutationObserver(() => {
  if (element.classList.contains("processed")) {
    return;
  }

  element.classList.add("processed");
});
```

### **Solution 2: Use attributeFilter**

```javascript
observer.observe(element, {
  attributes: true,
  attributeFilter: ["class"],
});
```

If your callback changes `data-processed`, that change won't trigger this observer because it is not in the filter.

### **Solution 3: Track processed elements**

```javascript
const processed = new WeakSet();

const observer = new MutationObserver((mutations) => {
  for (const mutation of mutations) {
    for (const node of mutation.addedNodes) {
      if (!(node instanceof Element)) continue;

      if (processed.has(node)) continue;

      processed.add(node);

      node.classList.add("processed");
    }
  }
});
```

**Which solution should you choose?**

| Situation                       | Recommended solution     |
| ------------------------------- | ------------------------ |
| Repeated attribute updates      | Idempotent checks        |
| Ignore unrelated attributes     | `attributeFilter`        |
| Process inserted elements once  | `WeakSet`                |
| Temporarily suspend observation | `disconnect()` carefully |

**Senior-level answer:** I would first make the callback idempotent and narrow the observation scope. I would use tracking or temporary disconnection only when the use case requires it.

## **8. When would you choose MutationObserver over ResizeObserver or IntersectionObserver?**

<details><summary>Show Answer</summary>


These APIs observe different types of browser changes.

[File:DOM-model.svg - Wikimedia Commons](https://images.openai.com/static-rsc-4/4e1x2W0G6itqehUV9Aq_uzdf0iShFRxOM1VjivIH9eyFApDAFVzjTGQoI-Oh9KGSVJTSj9Ir97xS6wLkmo9Kkccou2wdGmu5jHiFV8OTsSusQQ0saNs96NzVB3C7u2vpRZlCQ3EgzGAJ7elqf0l29_vy3bYHx6rrHfOAC6OEW1s?purpose=inline)

**MutationObserver**

Detects DOM structure, attributes, and text changes.

Example: a third-party script inserts a notification.

[10+ Resize Observer API Examples](https://images.openai.com/static-rsc-4/9I_W5IXinrrxn8Iav5ZcSIc-AYIQNPBjUSwRbXzOSMZnNcUKDxKZiood55ncEwqjgJ810q1jiZz1sAAqjpFdkJee-lkmt6gG3Kxp5-5gKjwQgaY5g8gEpOoVL0HkigzaNlMq90dHvkOlftlAaOePk1YvPnlk57Lvq-GmXlmksaM?purpose=inline)

**ResizeObserver**

Detects changes in an element's content or border box dimensions.

Example: a dashboard chart container changes size.

[Medium](https://images.openai.com/static-rsc-4/RkP_taGZczEJzmugxbBvHZIjtnrlFptsQtkOIX1LhVC-XIVaaBEkwDGO1TBpMwXL7s-AcI7EfHZdUI4KgOHPOIhwbC3dQOdKaQyekkKlRqnh22o5hF_D0mCEgJe_6vOG_4wmSNvznAHQ1gFpJ9y6xh-nrdyyh0hkclyaUoBWbC4?purpose=inline)

**IntersectionObserver**

Detects when an element intersects a viewport or another root element.

Example: lazy loading images or implementing infinite scrolling.


</details>

### **Comparison table**

| Feature             | MutationObserver | ResizeObserver        | IntersectionObserver |
| ------------------- | ---------------- | --------------------- | -------------------- |
| DOM changes         | Yes              | No                    | No                   |
| Attribute changes   | Yes              | No                    | No                   |
| Text changes        | Yes              | No                    | No                   |
| Element dimensions  | No               | Yes                   | Not directly         |
| Viewport visibility | No               | No                    | Yes                  |
| Typical use         | DOM monitoring   | Responsive components | Lazy loading         |

### **Real-world scenarios**

| Requirement                       | Best API             |
| --------------------------------- | -------------------- |
| Detect dynamically inserted modal | MutationObserver     |
| Detect CSS class changes          | MutationObserver     |
| Detect chart container resizing   | ResizeObserver       |
| Lazy-load images                  | IntersectionObserver |
| Infinite scrolling                | IntersectionObserver |
| Detect third-party DOM insertion  | MutationObserver     |
| Recalculate canvas dimensions     | ResizeObserver       |

**Important distinction:** Changing an element's class might indirectly change its dimensions, but MutationObserver does not tell you the resulting dimensions. Use ResizeObserver if dimensions are what matter.

# **Senior React interview: quick assessment**

**Test your understanding**

0/5 answered

**1. MutationObserver callbacks are delivered synchronously during appendChild().**

True

False

**2. Which option observes nested child additions?**

attributes: true

subtree: true with childList: true

characterData: true

**3. What should happen when a React component stops observing its target?**

Keep observer running

Disconnect the observer

Clear the entire document

**4. Which API detects an element entering the viewport?**

MutationObserver

ResizeObserver

IntersectionObserver

**5. What is the best first defense against an observer feedback loop?**

Use setInterval

Make DOM updates idempotent

Observe document.body

Check answers

**Key interview takeaway:** MutationObserver is for DOM mutations, ResizeObserver is for element size changes, and IntersectionObserver is for visibility/intersection. Choosing the right observer avoids unnecessary work and makes browser integrations more reliable.
