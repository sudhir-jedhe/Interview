# 2. React.memo Example

This is one of the most common interview questions.

## Child Component

```jsx
const Child = React.memo(
  ({ onClick }) => {

    console.log(
      "Child Rendered"
    );

    return (
      <button onClick={onClick}>
        Click
      </button>
    );
  }
);
```

***

## Parent Component

### Without useCallback

```jsx
function Parent() {

  const [count,
         setCount] =
    useState(0);

  const handleClick =
    () => {};

  return (
    <>
      <button
        onClick={() =>
          setCount(
            count + 1
          )
        }
      >
        Counter
      </button>

      <Child
        onClick={handleClick}
      />
    </>
  );
}
```

Every click:

```text
Parent Render
↓
New handleClick
↓
Child Render
```

***

### Optimized

```jsx
function Parent() {

  const [count,
         setCount] =
    useState(0);

  const handleClick =
    useCallback(() => {

    }, []);

  return (
    <>
      <button
        onClick={() =>
          setCount(
            count + 1
          )
        }
      >
        Counter
      </button>

      <Child
        onClick={handleClick}
      />
    </>
  );
}
```

Now:

```text
Parent Render
↓
Same Function Reference
↓
React.memo Skip Render
```

Result:

```text
Better Performance ✅
```

This optimisation approach is consistent with the React performance practices described in the interview evaluation material. [\[ManviShahResume 6 \| PDF\]](https://persistentsystems.sharepoint.com/sites/allcompany/Shared%20Documents/Apps/Yammer/ManviShahResume%206.pdf?web=1), [\[ManviShahResume \| PDF\]](https://persistentsystems.sharepoint.com/sites/MyLifeAtPersistent731/Shared%20Documents/General/ManviShahResume.pdf?web=1)

***

