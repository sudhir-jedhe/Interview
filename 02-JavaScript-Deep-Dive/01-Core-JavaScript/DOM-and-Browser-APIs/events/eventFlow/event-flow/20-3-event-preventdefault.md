# 3. `event.preventDefault()`

Prevents the browser's default behaviour.

---

## Link Example

### Without preventDefault

```js
<a href="https://google.com">Open Google</a>
```

Browser:

```text
Navigates to Google
```

---

### With preventDefault

```js
<a
  href="https://google.com"
  onClick={(e) => {
    e.preventDefault();

    console.log("Custom Logic");
  }}
>
  Open Google
</a>
```

> **Output:**

```text
Custom Logic
```

Browser does NOT navigate.

---
