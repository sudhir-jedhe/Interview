# **Synthetic Events in React**

**Synthetic Events** are React's cross-browser wrapper around native browser events.

React provides a consistent event interface so event handling works similarly across different browsers.

For example, when a user clicks a button, React provides an event object containing information about that click.

## **1. Why does React use Synthetic Events?**

Historically, different browsers implemented events differently.

React introduced Synthetic Events to provide:

1. Cross-browser compatibility.
2. Consistent event properties and methods.
3. A unified event-handling API.
4. Centralized event handling through event delegation.

Example:

```javascript
function App() {
  function handleClick(event) {
    console.log(event);
    console.log(event.type); // click
    console.log(event.target); // Actual clicked element
    console.log(event.currentTarget); // Button
  }

  return <button onClick={handleClick}>Click Me</button>;
}
```

Here, `event` is a React SyntheticEvent.

## **2. Synthetic Event vs Native Event**

| Synthetic Event                           | Native Event                 |
| ----------------------------------------- | ---------------------------- |
| Provided by React                         | Provided by browser          |
| Cross-browser abstraction                 | Browser event implementation |
| React event interface                     | DOM Event interface          |
| Access native event through `nativeEvent` | Direct browser event         |
| Used in React event handlers              | Used with `addEventListener` |

Example:

```javascript
function App() {
  function handleClick(event) {
    console.log("Synthetic:", event);
    console.log("Native:", event.nativeEvent);
  }

  return <button onClick={handleClick}>Click</button>;
}
```

## **3. What is&#x20;**`event.nativeEvent`**?**

It gives access to the underlying browser event.

```javascript
function handleClick(event) {
  console.log(event.type);
  console.log(event.nativeEvent.type);
}
```

Both generally report `click`.

Use `nativeEvent` when you specifically need browser-native event properties or APIs.

## **4. What is Event Pooling in React?**

This is a popular React interview question.

In older React versions, Synthetic Events were pooled and reused for performance.

After an event handler completed, React cleared the event properties.

Example from older React versions:

```javascript
function handleClick(event) {
  setTimeout(() => {
    console.log(event.target);
  }, 1000);
}
```

This could return `null` because the event had been cleared.

The solution was:

```javascript
function handleClick(event) {
  const target = event.target;

  setTimeout(() => {
    console.log(target);
  }, 1000);
}
```

Or call:

```javascript
event.persist();
```

React 17+

**Event pooling was removed in React 17 for the modern web event system.**

You don't need `event.persist()` in modern React DOM applications.

## **5. What is Event Delegation in React?**

Event delegation means React can handle events through shared listeners rather than attaching a separate native listener for every component event.

For example:

```javascript
function App() {
  return (
    <div onClick={(event) => console.log(event.target)}>
      <button>Button 1</button>
      <button>Button 2</button>
      <button>Button 3</button>
    </div>
  );
}
```

Clicking any button triggers the parent handler through event bubbling.

React also uses event delegation internally for many supported events.

**React 17 change:** React moved its delegated event listeners from the `document` level to the React root container. This improved compatibility when multiple React versions or applications coexist.

## **6. What is the difference between&#x20;**`target`**&#x20;and&#x20;**`currentTarget`**?**

Very important interview question.

```javascript
function App() {
  function handleClick(event) {
    console.log("Target:", event.target);
    console.log("Current:", event.currentTarget);
  }

  return (
    <div onClick={handleClick}>
      <button>
        <span>Click Me</span>
      </button>
    </div>
  );
}
```

If the user clicks the span:

- `event.target` → span.
- `event.currentTarget` → div.

| target                         | currentTarget                      |
| ------------------------------ | ---------------------------------- |
| Element where event originated | Element whose handler is executing |
| Can be a nested child          | Depends on current handler         |

## **7. What is&#x20;**`stopPropagation()`**&#x20;vs&#x20;**`preventDefault()`**?**

### **stopPropagation()**

Stops the event from bubbling to parent elements.

```javascript
function Parent() {
  return (
    <div onClick={() => console.log("Parent")}>
      <button
        onClick={(e) => {
          e.stopPropagation();
          console.log("Button");
        }}
      >
        Click
      </button>
    </div>
  );
}
```

Output:

```plaintext
Button
```

### **preventDefault()**

Prevents the browser's default behavior.

```javascript
function App() {
  function handleSubmit(event) {
    event.preventDefault();
    console.log("Form submitted");
  }

  return (
    <form onSubmit={handleSubmit}>
      <button type="submit">Submit</button>
    </form>
  );
}
```

| stopPropagation                | preventDefault                    |
| ------------------------------ | --------------------------------- |
| Stops event propagation        | Prevents default browser behavior |
| Doesn't prevent default action | Doesn't stop bubbling             |
| Controls event flow            | Controls browser behavior         |

## **8. Senior-level interview questions**

1. Why does React use Synthetic Events?
2. What is the difference between Synthetic Events and native events?
3. What happened to event pooling in React 17?
4. What is the purpose of `event.persist()`?
5. What is event delegation?
6. What changed in React 17 event delegation?
7. What is the difference between `target` and `currentTarget`?
8. What is the difference between `stopPropagation()` and `preventDefault()`?
9. What happens when multiple React event handlers are triggered?
10. How do React capture and bubbling phases work?

## **9. Event capturing vs bubbling in React**

React supports both event phases.

```javascript
function App() {
  return (
    <div
      onClickCapture={() => console.log("Parent Capture")}
      onClick={() => console.log("Parent Bubble")}
    >
      <button
        onClickCapture={() => console.log("Button Capture")}
        onClick={() => console.log("Button Bubble")}
      >
        Click
      </button>
    </div>
  );
}
```

Output:

```plaintext
Parent Capture
Button Capture
Button Bubble
Parent Bubble
```

**Event propagation flow**

Parent Capture

Button Capture

Button Bubble

Parent Bubble

**Senior interview takeaway:** React Synthetic Events provide a consistent event API, while React's event system handles event delegation and propagation. Understand event pooling history, native events, bubbling, capturing, and event cancellation.

# **10 Senior React Synthetic Events Interview Questions**

## **1. Why does React use Synthetic Events?**

React uses Synthetic Events to provide a consistent event-handling interface across browsers.

Different browsers historically had differences in event implementations. React abstracts those differences.

Example:

```javascript
function App() {
  const handleClick = (event) => {
    console.log(event.type);
    console.log(event.target);
    console.log(event.currentTarget);
  };

  return <button onClick={handleClick}>Click Me</button>;
}
```

Here, `event` is a React SyntheticEvent.

**Benefits:**

- Consistent event API.
- Cross-browser compatibility.
- Centralized event handling.
- Integration with React's event system.

**Interview takeaway:** Synthetic Events provide a React-managed abstraction over native browser events.

## **2. What is the difference between Synthetic Events and native events?**

| Synthetic Event                           | Native Event                     |
| ----------------------------------------- | -------------------------------- |
| React event wrapper                       | Browser-provided event           |
| Consistent React API                      | Native DOM API                   |
| Access native event through `nativeEvent` | Direct access to browser event   |
| Handled through React event system        | Handled through DOM event system |
| Supports React event propagation          | Follows DOM event propagation    |

Example:

```javascript
function App() {
  function handleClick(event) {
    console.log("React event:", event);
    console.log("Native event:", event.nativeEvent);
  }

  return <button onClick={handleClick}>Click</button>;
}
```

You can also register a native event listener:

```javascript
useEffect(() => {
  const button = document.getElementById("btn");

  const handler = (event) => {
    console.log(event);
  };

  button?.addEventListener("click", handler);

  return () => {
    button?.removeEventListener("click", handler);
  };
}, []);
```

**Senior-level point:** Don't assume every SyntheticEvent property or behavior is identical to the underlying native event. React normalizes the interface.

## **3. What happened to event pooling in React 17?**

In older React versions, Synthetic Events used event pooling.

React reused event objects to reduce object allocation.

After an event handler completed, React cleared the event properties.

Example:

```javascript
function App() {
  function handleClick(event) {
    setTimeout(() => {
      console.log(event.target);
    }, 1000);
  }

  return <button onClick={handleClick}>Click</button>;
}
```

In older React versions, `event.target` could become `null` inside the asynchronous callback.

Solution:

```javascript
function handleClick(event) {
  const target = event.target;

  setTimeout(() => {
    console.log(target);
  }, 1000);
}
```

React 17+

Event pooling was removed for React DOM's modern event system.

Now, Synthetic Event properties remain accessible after the event handler completes.

**Interview takeaway:** Event pooling is historical knowledge. Modern React DOM developers generally don't need to worry about it.

## **4. What is the purpose of&#x20;**`event.persist()`**?**

`event.persist()` was used in older React versions to prevent a SyntheticEvent from being returned to the event pool.

Example:

```javascript
function handleClick(event) {
  event.persist();

  setTimeout(() => {
    console.log(event.target);
  }, 1000);
}
```

In modern React DOM:

```javascript
function handleClick(event) {
  setTimeout(() => {
    console.log(event.target);
  }, 1000);
}
```

No `persist()` is necessary.

**Important:** In React DOM, `persist()` is effectively a no-op in modern React. React Native has different event-system considerations.

## **5. What is event delegation?**

Event delegation means handling events through a shared ancestor listener instead of attaching individual native listeners to every child element.

Example:

```javascript
function App() {
  function handleClick(event) {
    if (event.target.tagName === "BUTTON") {
      console.log(event.target.textContent);
    }
  }

  return (
    <div onClick={handleClick}>
      <button>React</button>
      <button>Angular</button>
      <button>Vue</button>
    </div>
  );
}
```

Clicking any button triggers the parent's handler through bubbling.

**Benefits:**

- Reduces the need for individual native listeners.
- Useful for handling events from many child elements.
- Can handle dynamically added descendants when event bubbling applies.

React uses delegated event handling for many supported events.

**Senior-level point:** React's event delegation is an implementation detail. You should not assume every event type is delegated identically.

## **6. What changed in React 17 event delegation?**

Before React 17, React generally attached delegated event listeners to the `document` level.

Starting with React 17, React moved most delegated event listeners to the React root container.

### **Before React 17**

Document

React event listener

React Root

Components

### **React 17 onwards**

Document

React Root

React event listener

Components

### **Why was this changed?**

- Better support for multiple React versions on the same page.
- Better integration with applications containing multiple React roots.
- More predictable event propagation when embedding React applications.

Example:

```javascript
const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(<App />);
```

React manages delegated events at the root container.

**Interview takeaway:** React 17 changed the delegation target from `document` to the React root container for most events.

## **7. What is the difference between&#x20;**`target`**&#x20;and&#x20;**`currentTarget`**?**

This is a frequently asked JavaScript and React interview question.

```javascript
function App() {
  function handleClick(event) {
    console.log("Target:", event.target);
    console.log("Current:", event.currentTarget);
  }

  return (
    <div onClick={handleClick}>
      <button>
        <span>Click Me</span>
      </button>
    </div>
  );
}
```

If the user clicks the `span`:

- `event.target` → span.
- `event.currentTarget` → div.

| target                              | currentTarget                      |
| ----------------------------------- | ---------------------------------- |
| Original event target               | Element whose handler is executing |
| Usually the deepest clicked element | Changes according to the handler   |
| Can be a nested child               | Can be parent or child             |

### **Important asynchronous behavior**

`currentTarget` is only meaningful while the handler is executing. It may be reset to `null` after the handler returns.

If you need it later, save it:

```javascript
function handleClick(event) {
  const currentElement = event.currentTarget;

  setTimeout(() => {
    console.log(currentElement);
  }, 1000);
}
```

## **8. What is the difference between&#x20;**`stopPropagation()`**&#x20;and&#x20;**`preventDefault()`**?**

### `stopPropagation()`

Stops the event from propagating further through the event path.

```javascript
function App() {
  return (
    <div onClick={() => console.log("Parent")}>
      <button
        onClick={(event) => {
          event.stopPropagation();
          console.log("Button");
        }}
      >
        Click
      </button>
    </div>
  );
}
```

Output:

```plaintext
Button
```

The parent handler doesn't execute during that propagation.

### `preventDefault()`

Prevents the browser's default action.

Example:

```javascript
function App() {
  function handleSubmit(event) {
    event.preventDefault();

    console.log("Custom form submission");
  }

  return (
    <form onSubmit={handleSubmit}>
      <button type="submit">Submit</button>
    </form>
  );
}
```

This prevents the browser's normal form submission behavior.

| stopPropagation()              | preventDefault()                |
| ------------------------------ | ------------------------------- |
| Stops propagation              | Prevents default browser action |
| Doesn't prevent default action | Doesn't stop propagation        |
| Controls event flow            | Controls browser behavior       |

**Senior-level tip:** `stopPropagation()` doesn't necessarily prevent other handlers on the same element. For native DOM listeners, `stopImmediatePropagation()` is used for that purpose. React Synthetic Events expose `stopPropagation()`, but not a React equivalent of `stopImmediatePropagation()`.

## **9. What happens when multiple React event handlers are triggered?**

Consider:

```javascript
function App() {
  return (
    <div onClick={() => console.log("Parent")}>
      <button onClick={() => console.log("Button")}>Click</button>
    </div>
  );
}
```

When clicking the button:

```plaintext
Button
Parent
```

Why?

Because the click event bubbles from the target element to its ancestors.

### **Multiple handlers on different elements**

React executes handlers according to the event propagation path:

1. Capture handlers from outer to inner.
2. Target handler.
3. Bubble handlers from inner to outer.

### **Multiple state updates in one handler**

```javascript
function Counter() {
  const [count, setCount] = useState(0);

  function handleClick() {
    setCount((prev) => prev + 1);
    setCount((prev) => prev + 1);
    setCount((prev) => prev + 1);
  }

  return <button onClick={handleClick}>Count: {count}</button>;
}
```

After one click, count increases by 3.

React batches these state updates.

However, using the current state directly can produce a different result:

```javascript
function handleClick() {
  setCount(count + 1);
  setCount(count + 1);
  setCount(count + 1);
}
```

All three updates use the same render's `count` value, so the count increases only by 1.

**Senior-level takeaway:** Understand event propagation separately from React state batching.

## **10. How do React capture and bubbling phases work?**

DOM events generally have three phases:

1. Capturing phase.
2. Target phase.
3. Bubbling phase.

React supports capture and bubbling handlers.

Example:

```javascript
function App() {
  return (
    <div
      onClickCapture={() => console.log("Parent Capture")}
      onClick={() => console.log("Parent Bubble")}
    >
      <button
        onClickCapture={() => console.log("Button Capture")}
        onClick={() => console.log("Button Bubble")}
      >
        Click Me
      </button>
    </div>
  );
}
```

Output:

```plaintext
Parent Capture
Button Capture
Button Bubble
Parent Bubble
```

### **Event flow**

Capturing phase

Parent `onClickCapture`

Button `onClickCapture`

Target and bubbling phase

Button `onClick`

Parent `onClick`

### **When do we use capturing?**

Capturing is useful when you want to observe an event before it reaches the target.

Example:

```javascript
<div
  onClickCapture={() => {
    console.log("Track interaction");
  }}
>
  <button onClick={() => console.log("Save")}>Save</button>
</div>
```

This can be useful for interaction tracking or centralized event observation.

# **Important senior-level follow-up questions**

Try answering these without looking at the explanations.

**Test your understanding**

0/5 revealed

**1. What happens if a parent uses onClickCapture and a child uses stopPropagation() in onClick?**

Reveal answer

**2. Does stopPropagation() prevent default browser behavior?**

Reveal answer

**3. Can event.currentTarget be null inside setTimeout?**

Reveal answer

**4. Does React 17 remove all event delegation?**

Reveal answer

**5. Why can multiple setState calls result in only one increment?**

Reveal answer

Reset questions

**Senior interview summary:** Focus on event delegation, React 17 root-level listeners, event pooling removal, propagation phases, `target` versus `currentTarget`, and the difference between event propagation and state batching. These demonstrate a deeper understanding of React's event system rather than just knowing event handler syntax.
