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

<details><summary>Show Solution</summary>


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


</details>

