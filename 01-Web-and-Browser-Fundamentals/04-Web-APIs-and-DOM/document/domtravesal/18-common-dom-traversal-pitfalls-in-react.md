# Common DOM Traversal Pitfalls in React

## ❌ Using querySelector Directly

Bad:

```javascript
document.querySelector(
  ".input"
);
```

Why?

```text
Bypasses React
Harder to Test
Can Break Re-renders
```

Prefer:

```jsx
const inputRef =
  useRef();
```

***

## ❌ Mutating DOM Manually

Bad:

```javascript
element.innerHTML =
  "Updated";
```

React may overwrite it during the next render.

Prefer:

```jsx
setState(...)
```

***

## ❌ Accessing Ref Before Mount

Bad:

```javascript
console.log(
  inputRef.current
);
```

during initial render.

Output:

```javascript
null
```

Use:

```jsx
useEffect(() => {
  console.log(
    inputRef.current
  );
}, []);
```

***

## ❌ Too Much Parent Traversal

Bad:

```javascript
element.parentElement
  .parentElement
  .parentElement;
```

Hard to maintain.

Use:

```javascript
closest(".card");
```

instead.

***

## ❌ Mixing React State with Direct DOM Updates

Bad:

```jsx
inputRef.current.value =
  "Sudhir";
```

and

```jsx
setValue("Sudhir");
```

simultaneously.

Results:

```text
Two Sources of Truth
```

Prefer controlled components.

***

## ❌ Ref for Everything

Bad:

```jsx
useRef()
```

for state management.

Use:

```jsx
useState()
```

for UI state.

Use:

```jsx
useRef()
```

only for DOM access.

***

