***What is forwardRef() in React used for?.md***

### What is `forwardRef()` and What Was It Used For?

Historically in React (React 18 and earlier), **`forwardRef()`** was a higher-order function used to pass a `ref` from a parent component *through* a child function component down to a native DOM element (like an `<input>` or `<div>`).

#### The Problem It Solved

By default, React treated the `ref` attribute as a "magic" reserved keyword. Unlike regular props (`string`, `number`, etc.), if you passed a `ref` directly to a standard function component, React would strip it out and throw it away instead of passing it down in the `props` object.

If a parent wanted to call `.focus()` on an `<input>` hidden inside a child component, it couldn't reach it. `forwardRef()` was introduced as an official workaround to explicitly opt a function component into receiving that `ref` as a second argument.

**Legacy Syntax (React 18 and older):**

```jsx
import { forwardRef } from "react";

// Must wrap component in forwardRef
const MyInput = forwardRef((props, ref) => {
  return <input ref={ref} {...props} />;
});
```

---

### How It Works in React 19 (And Why It’s Now Deprecated)

As of **React 19**, `forwardRef()` is **deprecated** because it is no longer necessary.

React 19 treats `ref` as a **regular, standard prop**. Function components can now accept `ref` directly as part of their props argument without any wrapper functions, eliminating the old boilerplate.

#### The Modern Approach (React 19+)

```jsx
import { useRef } from "react";

// 1. Child component receives 'ref' just like any other normal prop
function MyInput({ ref, label, ...props }) {
  return (
    <label>
      {label}
      <input ref={ref} {...props} />
    </label>
  );
}

// 2. Parent component uses it seamlessly without forwardRef
function Parent() {
  const inputRef = useRef(null);

  return (
    <div>
      <MyInput ref={inputRef} placeholder="Enter your name..." />
      <button onClick={() => inputRef.current.focus()}>Focus Input</button>
    </div>
  );
}
```

### Key Takeaways for React 19

- **No `forwardRef` wrapper needed:** You can delete `forwardRef()` entirely from new codebases.
- **Cleaner TypeScript types:** Defining props becomes much simpler since `ref` is just typed alongside regular props (e.g., `{ ref, label }`).
- **Backward Compatibility:** `forwardRef()` still works for now to prevent breaking older code, but it triggers deprecation warnings and will eventually be removed.

*******************

# **What is&#x20;**`forwardRef()`**&#x20;in React used for?**

Your explanation is correct about the main purpose and the React 19 change. There are a few important details worth adding for a senior React interview.

## **1. What problem does&#x20;**`forwardRef()`**&#x20;solve?**

`forwardRef()` allows a parent component to pass a ref through a child component to an underlying DOM element or another component that supports refs.

**Real-world example:** Imagine a reusable input component. The parent needs to focus the input when the user clicks a button.

Without ref forwarding, the parent cannot directly access the internal input DOM element through the child component.

## **2. React 18 implementation**

Legacy approach

Child component:

```javascript
import { forwardRef } from "react";

const CustomInput = forwardRef((props, ref) => {
  return (
    <input
      ref={ref}
      {...props}
    />
  );
});

export default CustomInput;
```

Parent component:

```javascript
import { useRef } from "react";
import CustomInput from "./CustomInput";

function Parent() {
  const inputRef = useRef(null);

  function handleFocus() {
    inputRef.current.focus();
  }

  return (
    <>
      <CustomInput
        ref={inputRef}
        placeholder="Enter your name"
      />

      <button onClick={handleFocus}>
        Focus Input
      </button>
    </>
  );
}
```

**Execution flow:**

**Parent component**

Creates inputRef using useRef()

**CustomInput**

Receives ref as the second argument

**Native input element**

Receives the actual DOM ref

**Parent can call inputRef.current.focus()**

## **3. React 19 implementation**

Modern approach

React 19 allows function components to receive `ref` as a regular prop.

Child:

```javascript
function CustomInput({ ref, ...props }) {
  return <input ref={ref} {...props} />;
}
```

Parent:

```javascript
function Parent() {
  const inputRef = useRef(null);

  return (
    <>
      <CustomInput
        ref={inputRef}
        placeholder="Enter name"
      />

      <button onClick={() => inputRef.current.focus()}>
        Focus Input
      </button>
    </>
  );
}
```

React 19 no longer requires `forwardRef` for this use case.

**Version clarification:** React 19 marks `forwardRef` as deprecated for future use, but it remains supported for backward compatibility. Existing React 18 applications still need the traditional approach.&#x20;

[image](https://www.google.com/s2/favicons?domain=https://react.dev\&sz=32)

React+1

## **4. What if we don't want to expose the entire DOM element?**

This is an important senior-level use case.

Sometimes a reusable component should expose only specific methods rather than allowing the parent to access the entire DOM element.

For example, a custom input might expose only:

- `focus()`
- `clear()`
- `getValue()`

Use `useImperativeHandle()`.

### **React 18 approach**

```javascript
import {
  forwardRef,
  useImperativeHandle,
  useRef
} from "react";

const CustomInput = forwardRef((props, ref) => {
  const inputRef = useRef(null);

  useImperativeHandle(ref, () => ({
    focus() {
      inputRef.current.focus();
    },

    clear() {
      inputRef.current.value = "";
    }
  }));

  return <input ref={inputRef} />;
});
```

Parent:

```javascript
function Parent() {
  const customRef = useRef(null);

  return (
    <>
      <CustomInput ref={customRef} />

      <button onClick={() => customRef.current.focus()}>
        Focus
      </button>

      <button onClick={() => customRef.current.clear()}>
        Clear
      </button>
    </>
  );
}
```

In React 19, you can receive `ref` directly instead of using `forwardRef`, while continuing to use `useImperativeHandle`.

**Why is this useful?**

It provides controlled access to a component's imperative functionality without exposing its internal DOM implementation.

## **5. Common real-world use cases**

| Use case              | Purpose                            |
| --------------------- | ---------------------------------- |
| Custom input          | Focus or select input              |
| Modal                 | Expose open/close methods          |
| Search component      | Focus search field                 |
| Third-party libraries | Connect a DOM element to a library |
| Scrollable container  | Scroll to a particular position    |
| Reusable UI library   | Expose selected imperative methods |

## **6. Senior React interview questions**

**Test your understanding**

0/6

**Q1. Why can't a React 18 function component receive ref like a normal prop?**

Reveal answer

**Q2. What is the difference between forwardRef and useImperativeHandle?**

Reveal answer

**Q3. Is forwardRef required in React 19?**

Reveal answer

**Q4. Can forwardRef pass a ref to another child component?**

Reveal answer

**Q5. What does inputRef.current contain?**

Reveal answer

**Q6. Should we expose the entire DOM element from every reusable component?**

Reveal answer

Reset answers

## **Interview-ready answer**

"`forwardRef()` is used to pass a ref from a parent component through a function component to an underlying DOM element or another ref-capable component. In React 18, it was necessary because function components did not receive ref as a regular prop. React 19 allows ref to be passed as a regular prop, so forwardRef is no longer necessary for new function components. We can combine refs with useImperativeHandle when we want to expose a controlled set of methods instead of the entire DOM element."

**Remember these three concepts:**

- `useRef` → Creates and stores a ref.
- `forwardRef` → Passes a ref through a component (legacy pattern).
- `useImperativeHandle` → Controls what the parent can access through a ref.
