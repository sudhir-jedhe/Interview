# Example: useCallback

## Problem

```jsx
function Parent() {

  const handleClick =
    () => {

      console.log("Clicked");

    };

  return (
    <Child
      onClick={handleClick}
    />
  );
}
```

Every render:

```text
New Function Created
```

Therefore:

```text
Child Re-renders
```

***

> **Solution:**

```jsx
const handleClick =
  useCallback(() => {

    console.log("Clicked");

  }, []);
```

Now:

```text
Function Reference Stays Same
```

***

