# Traversing Children

```jsx
function App() {

  const listRef =
    useRef(null);

  const showChildren =
    () => {

      const children =
        listRef.current
          .children;

      [...children].forEach(
        child => {

          console.log(
            child.textContent
          );

        }
      );
    };

  return (
    <>
      <ul ref={listRef}>
        <li>React</li>
        <li>Angular</li>
        <li>Vue</li>
      </ul>

      <button
        onClick={
          showChildren
        }
      >
        Show Children
      </button>
    </>
  );
}
```

***

