# 2. Event Listener Leaks

Event listeners create hidden references.

Example:

```javascript
button.addEventListener("click", handler);
```

The listener holds references to:

```text
Element
Handler
Closure Variables
```

---

## Leaking Example

```javascript
const button = document.getElementById("btn");

button.addEventListener("click", handleClick);

button.remove();
```

Problem:

```text
Button Removed
Listener Still Exists
```

Memory remains allocated.

Forgotten event listeners are one of the most common memory leak sources. [2](https://frontendchecklist.io/rules/javascript/memory-leaks)[6](https://dev.to/muhammadaqib86/javascript-memory-leaks-the-silent-killers-and-how-to-fix-them-ik2)[7](https://rune.codes/hub/javascript/how-to-prevent-memory-leaks-in-javascript-closures)

---

## Fix

```javascript
button.removeEventListener("click", handleClick);

button.remove();
```

---

## React Example

Bad:

```jsx
useEffect(() => {
  window.addEventListener("resize", onResize);
}, []);
```

Leaks after unmount.

---

Good:

```jsx
useEffect(() => {
  window.addEventListener("resize", onResize);

  return () => {
    window.removeEventListener("resize", onResize);
  };
}, []);
```

Proper cleanup of event listeners is a common solution to memory leaks in React applications. [8](https://persistentsystems.sharepoint.com/sites/PersistentLearningandDevelopment/ResponsiveAssets/SLF/SLF%20AI-interview%20reports/HLS-SLF%20AI-interview%20reports/Myriad/AI_Inteview_Evaluation_Ankita%20Malviya_00003253.pdf?web=1)[2](https://frontendchecklist.io/rules/javascript/memory-leaks)

---

