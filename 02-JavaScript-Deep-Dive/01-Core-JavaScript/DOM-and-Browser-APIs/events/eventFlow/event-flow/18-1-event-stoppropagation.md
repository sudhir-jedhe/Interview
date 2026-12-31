# 1. `event.stopPropagation()`

Stops the event from moving to parent elements.

## Example

```jsx
function App() {

  return (
    <div
      onClick={() =>
        console.log("Parent")
      }
    >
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

> **Output:**

```text
Button
```

Without:

```javascript
e.stopPropagation();
```

Output:

```text
Button
Parent
```

### What it Stops

```text
Child
  ↑
Parent
  ↑
GrandParent

❌ Stops bubbling further
```

***

