# 2. `event.stopImmediatePropagation()`

Stops:

✅ Event bubbling

✅ Other handlers on the SAME element

This is a native DOM API.

***

## Example

```javascript
const button =
  document.getElementById(
    "btn"
  );

button.addEventListener(
  "click",
  () => {
    console.log("Handler 1");
  }
);

button.addEventListener(
  "click",
  (event) => {

    event.stopImmediatePropagation();

    console.log("Handler 2");
  }
);

button.addEventListener(
  "click",
  () => {
    console.log("Handler 3");
  }
);
```

<details><summary>Show Output</summary>


```text
Handler 1
Handler 2
```


</details>

### Why?

```text
Handler 3 never executes
```

because:

```javascript
stopImmediatePropagation()
```

blocks remaining handlers on the same element.

***

## Difference

### stopPropagation()

```text
Stops Parent Handlers

BUT

Same Element Handlers Continue
```

### stopImmediatePropagation()

```text
Stops Parent Handlers

AND

Stops Remaining Handlers
on Current Element
```

***

