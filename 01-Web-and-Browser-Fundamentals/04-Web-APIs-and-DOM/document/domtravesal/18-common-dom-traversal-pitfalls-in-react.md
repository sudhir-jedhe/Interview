# Common DOM Traversal Pitfalls in React

## ❌ Using querySelector Directly

Bad:

```javascript
document.querySelector(".input");
```

Why?

```text
Bypasses React
Harder to Test
Can Break Re-renders
```

Prefer:

```js
const inputRef = useRef();
```

---

## ❌ Mutating DOM Manually

Bad:

```javascript
element.innerHTML = "Updated";
```

React may overwrite it during the next render.

Prefer:

```js
setState(...)
```

---

## ❌ Accessing Ref Before Mount

Bad:

```javascript
console.log(inputRef.current);
```

during initial render.

Output:

```javascript
null;
```

Use:

```js
useEffect(() => {
  console.log(inputRef.current);
}, []);
```

---

## ❌ Too Much Parent Traversal

Bad:

```javascript
element.parentElement.parentElement.parentElement;
```

Hard to maintain.

Use:

```javascript
closest(".card");
```

instead.

---

## ❌ Mixing React State with Direct DOM Updates

Bad:

```js
inputRef.current.value = "Sudhir";
```

and

```js
setValue("Sudhir");
```

simultaneously.

Results:

```text
Two Sources of Truth
```

Prefer controlled components.

---

## ❌ Ref for Everything

Bad:

```js
useRef();
```

for state management.

Use:

```js
useState();
```

for UI state.

Use:

```js
useRef();
```

only for DOM access.

---
