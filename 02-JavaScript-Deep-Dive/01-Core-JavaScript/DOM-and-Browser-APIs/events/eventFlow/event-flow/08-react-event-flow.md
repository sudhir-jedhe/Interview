# React Event Flow

React uses:

```text
Synthetic Events
```

and event delegation internally. React DOM contains an event registry and delegated event handling infrastructure. [\[persistent...epoint.com\]](https://persistentsystems.sharepoint.com/sites/PersistentLearningandDevelopment/Propeller%20Program/Batch%2024/Propeller%20Group%201/codebase/corporate-learning-system-main/frontend/node_modules/react-dom/umd/react-dom.development.js?web=1)

***

## Example

```jsx
function App() {

  return (

    <div
      onClick={() =>
        console.log(
          "Parent"
        )
      }
    >

      <button
        onClick={() =>
          console.log(
            "Button"
          )
        }
      >
        Click
      </button>

    </div>

  );
}
```

Output:

```text
Button
Parent
```

React follows bubbling by default.

***

